import { ALLOWED_ORIGINS } from './assistant.js';

// Emails FPCA a copy of each website assistant chat, so the team can see what visitors ask.
// The browser sends the chat when the visitor closes the chat window or leaves the page. If they carry on
// chatting afterwards, a fuller copy follows with the same subject, so mail apps group them as one thread.
// Set ASSISTANT_LOG_EMAIL=off in Vercel to stop these emails.

const MAX_REQUEST_BYTES = 40_000;
const MAX_TURNS = 40;
const MAX_MESSAGE_CHARS = 2_000;
const RATE_LIMIT = { windowMs: 60 * 60 * 1_000, max: 20 }; // per visitor address, per running instance

const hits = new Map();

function rateLimited(key) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function parseBody(req) {
  if (typeof req.body === 'string') return JSON.parse(req.body);
  if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8'));
  if (req.body && typeof req.body === 'object') return req.body;
  throw new Error('Missing request body');
}

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function cleanChat(input) {
  if (!input || !Array.isArray(input.messages)) return null;
  const messages = input.messages
    .filter((turn) => turn && (turn.role === 'user' || turn.role === 'assistant') && typeof turn.content === 'string')
    .map((turn) => ({ role: turn.role, content: turn.content.trim().slice(0, MAX_MESSAGE_CHARS) }))
    .filter((turn) => turn.content)
    .slice(0, MAX_TURNS);
  if (!messages.some((turn) => turn.role === 'user')) return null;
  const chatId = typeof input.chatId === 'string' && /^[a-z0-9]{6,16}$/.test(input.chatId) ? input.chatId : Math.random().toString(36).slice(2, 10);
  const page = typeof input.page === 'string' && /^\/[\w\-/.#?=&%]{0,200}$/.test(input.page) ? input.page : '/';
  return { chatId, page, messages };
}

export function buildChatEmail({ chatId, page, messages }, now = new Date()) {
  const firstQuestion = messages.find((turn) => turn.role === 'user').content.replace(/\s+/g, ' ');
  const shortQuestion = firstQuestion.length > 70 ? `${firstQuestion.slice(0, 67)}…` : firstQuestion;
  const questions = messages.filter((turn) => turn.role === 'user').length;
  const when = now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  const who = (turn) => (turn.role === 'user' ? 'Visitor' : 'FPCA bot');

  const rows = messages
    .map(
      (turn) => `<tr><td style="padding:8px 12px 8px 0;vertical-align:top;white-space:nowrap;font-weight:bold;color:${turn.role === 'user' ? '#1d4ed8' : '#555'}">${who(turn)}</td><td style="padding:8px 0;white-space:pre-wrap;line-height:1.5">${escapeHtml(turn.content)}</td></tr>`,
    )
    .join('');

  return {
    subject: `Website chat ${chatId}: "${shortQuestion}"`,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<p style="margin:0 0 12px">A visitor chatted with the assistant on fpcatechnologies.com.</p>
<p style="margin:0 0 16px;color:#555">Page: ${escapeHtml(page)}<br>Time: ${escapeHtml(when)} (India time)<br>Questions: ${questions}</p>
<table style="border-collapse:collapse;max-width:680px">${rows}</table>
<p style="margin:20px 0 0;color:#777;font-size:12px">Chat ${chatId}. If the visitor carries on chatting, a fuller copy is sent with the same subject.</p>
</div>`,
    text: [
      'A visitor chatted with the assistant on fpcatechnologies.com.',
      `Page: ${page}`,
      `Time: ${when} (India time)`,
      `Questions: ${questions}`,
      '',
      ...messages.map((turn) => `${who(turn)}: ${turn.content}\n`),
      `Chat ${chatId}.`,
    ].join('\n'),
    headers: { References: `<website-chat-${chatId}@fpcatechnologies.com>` },
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.some((pattern) => pattern.test(origin))) return res.status(403).json({ error: 'Not allowed.' });
  if (Number(req.headers['content-length'] || 0) > MAX_REQUEST_BYTES) return res.status(413).json({ error: 'Too large.' });

  const visitor = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(visitor)) return res.status(429).json({ error: 'Too many chats.' });

  let chat;
  try {
    chat = cleanChat(parseBody(req));
  } catch {
    return res.status(400).json({ error: 'Could not read the chat.' });
  }
  if (!chat) return res.status(422).json({ error: 'Nothing to save.' });

  const fromEmail = process.env.ASSISTANT_LOG_FROM_EMAIL || process.env.ORDER_FROM_EMAIL || process.env.DOCKING_INQUIRY_FROM_EMAIL || process.env.APPLICATION_FROM_EMAIL;
  const toEmail = process.env.ASSISTANT_LOG_TO_EMAIL || process.env.ORDER_TO_EMAIL || process.env.DOCKING_INQUIRY_TO_EMAIL || process.env.APPLICATION_TO_EMAIL;
  if (process.env.ASSISTANT_LOG_EMAIL === 'off' || !process.env.RESEND_API_KEY || !fromEmail || !toEmail) {
    return res.status(202).json({ saved: false });
  }

  const email = buildChatEmail(chat);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: fromEmail, to: [toEmail], ...email }),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      console.error('Assistant chat email failed.', { status: response.status, message: payload.message || payload.name });
      return res.status(502).json({ saved: false });
    }
    return res.status(200).json({ saved: true });
  } catch (error) {
    console.error('Assistant chat email failed.', { name: error.name, message: error.message });
    return res.status(504).json({ saved: false });
  } finally {
    clearTimeout(timer);
  }
}
