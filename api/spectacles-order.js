import { randomBytes } from 'node:crypto';

// Order requests for custom party spectacles. Nothing is charged here: the request is emailed to FPCA,
// who confirm the design, the total with shipping and payment (UPI or bank transfer) with the customer.

const MAX_REQUEST_BYTES = 20_000;
const MIN_COMPLETION_TIME_MS = 1_000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1_000;
const MAX_SETS = 20;

// Keep in step with spectacleOptions in src/App.jsx. Prices in rupees, before shipping.
export const SPECTACLE_OPTIONS = {
  single: { label: '1 pair', pairs: 1, price: 300 },
  pack5: { label: 'Pack of 5 pairs (same design)', pairs: 5, price: 1000 },
  pack10: { label: 'Pack of 10 pairs (same design)', pairs: 10, price: 1700 },
};

const OCCASIONS = ['', 'Wedding', 'Engagement', 'Birthday', 'Anniversary', 'Party or event', 'Corporate event', 'Festival', 'Other'];

function cleanString(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function formatRupees(amount) {
  return `₹${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

function parseBody(req) {
  if (typeof req.body === 'string') return JSON.parse(req.body);
  if (req.body && typeof req.body === 'object') return req.body;
  throw new Error('Missing request body');
}

export function validateOrder(input) {
  const order = {
    text: cleanString(input.text, 300),
    occasion: cleanString(input.occasion, 40),
    colour: cleanString(input.colour, 120),
    option: cleanString(input.option, 20),
    sets: Number.parseInt(input.sets, 10),
    neededBy: cleanString(input.neededBy, 10),
    name: cleanString(input.name, 120),
    phone: cleanString(input.phone, 25),
    email: cleanString(input.email, 254),
    address: cleanString(input.address, 1_000),
    notes: cleanString(input.notes, 1_500),
  };

  if (!order.text) return { error: 'Please tell us what to write on the spectacles.' };
  if (!SPECTACLE_OPTIONS[order.option]) return { error: 'Please choose 1 pair, a pack of 5 or a pack of 10.' };
  if (!Number.isInteger(order.sets) || order.sets < 1 || order.sets > MAX_SETS) {
    return { error: `Please choose a quantity from 1 to ${MAX_SETS}.` };
  }
  if (!OCCASIONS.includes(order.occasion)) return { error: 'Please choose an occasion from the list.' };
  if (order.neededBy && !/^\d{4}-\d{2}-\d{2}$/.test(order.neededBy)) return { error: 'Please enter a valid date.' };
  if (!order.name || !order.phone || !order.email || !order.address) {
    return { error: 'Please complete your name, phone number, email and delivery address.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!/^\+?[0-9\s().-]{7,25}$/.test(order.phone)) {
    return { error: 'Please enter a valid phone number.' };
  }

  const option = SPECTACLE_OPTIONS[order.option];
  order.pairs = option.pairs * order.sets;
  order.subtotal = option.price * order.sets;
  return { order };
}

async function sendResendEmail(message) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error('Email delivery failed');
    error.status = response.status;
    error.providerMessage = payload.message || payload.name || 'Unknown Resend error';
    throw error;
  }
  return payload.id;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return res.status(413).json({ error: 'The order is too large.' });
  }

  let input;
  try {
    input = parseBody(req);
  } catch {
    return res.status(400).json({ error: 'The order request is not valid JSON.' });
  }
  if (Buffer.byteLength(JSON.stringify(input), 'utf8') > MAX_REQUEST_BYTES) {
    return res.status(413).json({ error: 'The order is too large.' });
  }
  if (cleanString(input.website, 200)) {
    return res.status(422).json({ error: 'The order could not be submitted.' });
  }

  const startedAt = Number(input.submissionStartedAt);
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < MIN_COMPLETION_TIME_MS || elapsed > MAX_FORM_AGE_MS) {
    return res.status(422).json({ error: 'Please review the form and submit it again.' });
  }

  const validated = validateOrder(input);
  if (validated.error) return res.status(422).json({ error: validated.error });

  // Uses the same sending set-up as the other forms unless order-specific addresses are configured.
  const fromEmail = process.env.ORDER_FROM_EMAIL || process.env.DOCKING_INQUIRY_FROM_EMAIL || process.env.APPLICATION_FROM_EMAIL;
  const toEmail = process.env.ORDER_TO_EMAIL || process.env.DOCKING_INQUIRY_TO_EMAIL || process.env.APPLICATION_TO_EMAIL;
  if (!process.env.RESEND_API_KEY || !fromEmail || !toEmail) {
    console.error('Party spectacles order email configuration is incomplete.');
    return res.status(503).json({ error: 'Orders are temporarily unavailable. Please email or call us instead.' });
  }

  const reference = `FPCA-SPEC-${new Date().getUTCFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`;
  const { order } = validated;
  const option = SPECTACLE_OPTIONS[order.option];
  const rows = [
    ['Text on top', order.text],
    ['Option', `${option.label} × ${order.sets}`],
    ['Pairs in total', String(order.pairs)],
    ['Price before shipping', formatRupees(order.subtotal)],
    ['Occasion', order.occasion || '—'],
    ['Colour preference', order.colour || '—'],
    ['Needed by', order.neededBy || '—'],
    ['Name', order.name],
    ['Phone number', order.phone],
    ['Email', order.email],
    ['Delivery address', order.address],
    ['Notes', order.notes || '—'],
  ].map(([label, value]) => `<tr><th style="padding:10px;text-align:left;vertical-align:top;border-bottom:1px solid #e5e7eb">${escapeHtml(label)}</th><td style="padding:10px;border-bottom:1px solid #e5e7eb">${escapeHtml(value).replaceAll('\n', '<br>')}</td></tr>`).join('');

  try {
    const emailId = await sendResendEmail({
      from: fromEmail,
      to: [toEmail],
      reply_to: order.email,
      subject: `Party spectacles order — ${order.pairs} ${order.pairs === 1 ? 'pair' : 'pairs'} — ${order.name}`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#111827">
          <h1>New party spectacles order request</h1>
          <p><strong>Reference:</strong> ${escapeHtml(reference)}</p>
          <p>Nothing has been paid. Confirm the design, shipping and payment with the customer.</p>
          <table style="width:100%;border-collapse:collapse">${rows}</table>
        </div>
      `,
    });
    console.info('FPCA party spectacles order delivered.', { emailId, reference });
    return res.status(200).json({ reference });
  } catch (error) {
    console.error('FPCA party spectacles order delivery failed.', {
      providerMessage: error.providerMessage,
      reference,
      status: error.status,
    });
    return res.status(502).json({ error: 'Your order could not be sent. Please try again, or email or call us.' });
  }
}
