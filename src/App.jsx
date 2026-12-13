import { useCallback, useEffect, useRef, useState } from 'react';
import CareerApplicationPage from './CareerApplicationPage.jsx';
import { trackEvent } from './analytics.js';
import { blogAuthor, blogPath, blogPosts, getBlogPost } from './blog/posts.js';
import { blogIndexDescription, blogIndexTitle, faqItems, spectacleFaqItems } from './seo.js';

const openings = [
  {
    title: 'UAV Robotics Software Intern',
    type: 'Internship',
    duration: '3 months',
    mode: 'On-site',
    location: 'Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503',
    focus: 'UAV autonomy, robotics software, flight control integration, simulation, and field testing.',
  },
];

const companyName = 'FPCA TECHNOLOGIES Private Limited';
const contactEmail = 'admin@fpcatechnologies.com';
const contactPhone = '+918086430571';
const contactPhoneDisplay = '+91 80864 30571';
const careersEmail = contactEmail;
const logoSrc = '/fpca-logo.png';
const applicationFormUrl = '/career/apply';
const linkedInUrl = 'https://www.linkedin.com/company/flying-power-cables-applications/';
const dockingServicePath = '/drone-docking-systems';
const spectaclesPath = '/party-spectacles';
const whatsappNumber = '918086430571';
const whatsappOrderUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi FPCA, I would like custom party glasses. Text on top: ')}`;
const dockingVideoSrc = '/drone-docking-port.mp4';
// Same animation at 720p (about 0.7 MB instead of 6.5 MB) so it starts quickly on phones.
const dockingVideoSrcSmall = '/drone-docking-port-720p.mp4';
const dockingVideoPoster = '/drone-docking-port-poster.jpg';
// Home-page hero: the 60-second concept animation of the full system (grid supply, drone docking,
// cable connection, machine operation, port switching). Silent web copy; phones get a 640x360 file.
const heroVideoSrc = '/fpca-concept-animation.mp4';
const heroVideoSrcSmall = '/fpca-concept-animation-360p.mp4';
const heroVideoPoster = '/fpca-concept-animation-poster.jpg';
// "Contact Us" and the blog's buttons lead to the enquiry form on the home page. They used to open
// the visitor's email app, which does nothing on computers without one set up (seen in Clarity as
// repeated dead clicks on Contact Us). The drone-docking page has its own copy of the form, and its
// buttons jump to that.
const enquiryFormPath = '/#docking-enquiry';
const enquiryFormAnchor = '#docking-enquiry';

const responsibilities = [
  'Develop software for autonomous UAV operations.',
  'Work with ROS 2, Python, and C++ for robotics software development.',
  'Integrate GPS, LiDAR, cameras, UWB, telemetry, and other sensing systems.',
  'Support Pixhawk flight controller integration using MAVLink, ArduPilot or PX4, and companion computers such as Raspberry Pi.',
  'Develop and test control algorithms for autonomous flight and tether management.',
  'Debug software through laboratory checks and outdoor flight testing.',
  'Document experiments and collaborate with hardware and mechanical teams to improve system performance.',
];

const qualifications = [
  "Pursuing or recently completed a Diploma or Bachelor's degree in Robotics, Mechatronics, Electronics, Electrical Engineering, Mechanical Engineering, Computer Science, or a related field.",
  'Basic knowledge of robotics and autonomous systems.',
  'Familiarity with Linux, especially Ubuntu, is preferred.',
  'Exposure to ROS or ROS 2, Raspberry Pi, Pixhawk, MAVLink, ArduPilot, or PX4 is a plus.',
  'Strong interest in UAVs, drones, robotics, and autonomous navigation.',
  'Problem-solving mindset, willingness to learn, and comfort working hands-on.',
  'Ability to work on-site in Kochi and participate in laboratory and field testing.',
];

const gains = [
  'Hands-on experience building a real autonomous UAV product.',
  'Exposure to robotics, embedded systems, autonomous navigation, and drone technologies.',
  'Experience taking a product from prototype toward real-world deployment.',
  'Practice with engineering documentation, experiments, debugging, and cross-disciplinary collaboration.',
];

const navLinks = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'Solution', href: '/#solution', key: 'solution' },
  { label: 'Docking Systems', href: dockingServicePath, key: 'docking' },
  { label: 'Applications', href: '/#applications', key: 'applications' },
  { label: 'Shop', href: spectaclesPath, key: 'shop' },
  { label: 'Blog', href: blogPath, key: 'blog' },
  { label: 'Careers', href: '/career', key: 'careers' },
];

/* ---------- Icons (inline SVG, stroke-based) ---------- */

function Icon({ children, size = 20, className = '', stroke = 'currentColor' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width={size}
    >
      {children}
    </svg>
  );
}

const ArrowRight = (props) => <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
const ArrowDown = (props) => <Icon {...props}><path d="M12 5v14M6 13l6 6 6-6" /></Icon>;
const MailIcon = (props) => <Icon {...props}><rect height="14" rx="2" width="18" x="3" y="5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></Icon>;
const PhoneIcon = (props) => <Icon {...props}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Icon>;
const PauseIcon = (props) => <Icon {...props}><path d="M9 6v12M15 6v12" /></Icon>;
const PlayIcon = (props) => <Icon {...props}><path d="M8 5.5v13l10-6.5z" /></Icon>;
const BoltIcon = (props) => <Icon {...props}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" /></Icon>;
const DockIcon = (props) => <Icon {...props}><path d="M12 3v8M9 8l3 3 3-3" /><path d="M4 14h16v6H4z" /><path d="M8 14v-2h8v2" /></Icon>;
const SyncIcon = (props) => <Icon {...props}><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></Icon>;
const BatteryIcon = (props) => <Icon {...props}><rect height="18" rx="2" width="12" x="6" y="3" /><path d="M10 1h4M12 9v4M12 16h.01" /></Icon>;
const TrendIcon = (props) => <Icon {...props}><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></Icon>;
const CheckIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>;
const DotIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" fill="currentColor" r="3" /></Icon>;
const ClockIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
const BuildingIcon = (props) => <Icon {...props}><path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M8 8h2M8 12h2M8 16h2" /></Icon>;
const PinIcon = (props) => <Icon {...props}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>;
const BriefcaseIcon = (props) => <Icon {...props}><rect height="13" rx="2" width="18" x="3" y="7" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></Icon>;
const SensorIcon = (props) => <Icon {...props}><circle cx="12" cy="12" r="2" /><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" /></Icon>;
const IntegrationIcon = (props) => <Icon {...props}><path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" /></Icon>;
const MenuIcon = (props) => <Icon {...props}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
const CloseIcon = (props) => <Icon {...props}><path d="M6 6l12 12M18 6 6 18" /></Icon>;

/* ---------- Shared pieces ---------- */

function BrandLogo({ className = 'h-9' }) {
  return (
    <img
      alt={`${companyName} logo`}
      className={`${className} w-auto rounded-sm object-contain`}
      src={logoSrc}
    />
  );
}

function LinkedInLink({ className = '' }) {
  return (
    <a
      aria-label="FPCA Technologies on LinkedIn"
      className={`inline-flex items-center gap-2 transition-colors hover:text-[#8FA8FF] ${className}`}
      href={linkedInUrl}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-[#0A66C2] text-[11px] font-bold leading-none text-white">in</span>
      <span>LinkedIn</span>
    </a>
  );
}

function Eyebrow({ children, tone = 'primary', className = '' }) {
  const color = tone === 'tertiary' ? 'text-tertiary' : tone === 'muted' ? 'text-[#6B7485]' : 'text-primary';
  return <p className={`eyebrow ${color} ${className}`}>{children}</p>;
}

function usePageMetadata({ title, description, canonical }) {
  useEffect(() => {
    document.title = title;

    const upsertMeta = (selector, identityAttribute, identityValue, content) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(identityAttribute, identityValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);
  }, [canonical, description, title]);
}

function TopNav({ activePage = 'home', ctaHref, ctaLabel, ctaExternal = false, secondaryHref, secondaryLabel }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ctaProps = ctaExternal ? { rel: 'noreferrer', target: '_blank' } : {};

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <a aria-label={`${companyName} home`} className="inline-flex shrink-0 items-center" href="/">
            <BrandLogo className="h-8 sm:h-9" />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                className={`${activePage === link.key ? 'text-white' : 'text-[#B8C0CF] hover:text-white'} text-sm font-medium transition-colors`}
                href={link.href}
                key={link.key}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            {secondaryHref && secondaryLabel ? (
              <a className="hidden text-sm font-medium text-[#B8C0CF] transition-colors hover:text-white md:block" href={secondaryHref}>
                {secondaryLabel}
              </a>
            ) : null}
            <a
              className="btn btn-primary min-h-[44px] whitespace-nowrap px-4 text-sm sm:px-5"
              href={ctaHref}
              {...ctaProps}
            >
              {ctaLabel}
            </a>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/15 text-white transition-transform active:scale-95 md:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              type="button"
            >
              {isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
        <nav
          aria-label="Mobile"
          className={`${isMenuOpen ? 'grid' : 'hidden'} gap-1 border-t border-white/[0.06] py-3 md:hidden`}
          id="mobile-navigation"
        >
          {navLinks.map((link) => (
            <a
              className={`${activePage === link.key ? 'bg-surface-container-high text-white' : 'text-[#B8C0CF] hover:bg-surface-container-low hover:text-white'} rounded px-3 py-3 text-base transition-colors`}
              href={link.href}
              key={link.key}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {secondaryHref && secondaryLabel ? (
            <a
              className="rounded px-3 py-3 text-base text-[#B8C0CF] transition-colors hover:bg-surface-container-low hover:text-white"
              href={secondaryHref}
              onClick={() => setIsMenuOpen(false)}
            >
              {secondaryLabel}
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter({ tagline = 'Developing autonomous connector delivery for grid-powered heavy machinery.', showContact = true, links }) {
  const footerLinks = links || [
    { label: 'Solution', href: '/#solution' },
    { label: 'Benefits', href: '/#benefits' },
    { label: 'Applications', href: '/#applications' },
    { label: 'Drone Docking Systems', href: dockingServicePath },
    { label: 'Party Spectacles', href: spectaclesPath },
    { label: 'Blog', href: blogPath },
    { label: 'Careers', href: '/career' },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-surface-container-lowest px-5 pb-10 pt-14 text-sm sm:px-8">
      <div className="mx-auto flex max-w-content flex-wrap items-start justify-between gap-12">
        <div className="flex min-w-0 max-w-md flex-1 basis-[320px] flex-col gap-4">
          <BrandLogo className="h-9 self-start" />
          <p className="font-semibold text-on-surface">{companyName}</p>
          <p className="leading-relaxed text-muted">{tagline}</p>
          {showContact && (
            <div className="flex flex-col gap-2.5 leading-relaxed text-muted">
              <span>Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503</span>
              <a className="transition-colors hover:text-[#8FA8FF]" href="tel:+918086430571">+918086430571</a>
              <a className="transition-colors hover:text-[#8FA8FF]" href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <LinkedInLink />
            </div>
          )}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-12 gap-y-8">
          <div className="flex flex-col gap-3">
            <p className="mb-1 font-semibold text-on-surface">Navigation</p>
            {footerLinks.map((link) => (
              <a className="text-muted transition-colors hover:text-[#8FA8FF]" href={link.href} key={link.label}>{link.label}</a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="mb-1 font-semibold text-on-surface">Company</p>
            <a className="text-muted transition-colors hover:text-[#8FA8FF]" href="/career">Careers</a>
            <LinkedInLink className="text-muted" />
            <a className="text-muted transition-colors hover:text-[#8FA8FF]" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </nav>
      </div>
      <div className="mx-auto mt-12 max-w-content border-t border-white/[0.06] pt-5 text-center text-[13px] text-[#6B7485]">
        © {new Date().getFullYear()} {companyName}. Engineered for the Kinetic Blueprint.
      </div>
    </footer>
  );
}

// A looping concept animation (the docking-port animation unless other files are passed in). It
// starts loading and playing as soon as the page opens (muted, looping); phones get the lighter
// file. The hero version has no player bar, just a small pause/play button in the top-right corner,
// where it covers nothing in the animation. Clicking the hero animation opens it full screen, with
// the player bar shown only while it fills the screen (visitors clicked it expecting something to
// happen: seen in Clarity as dead clicks). Visitors who ask their device for reduced motion see a
// still frame instead.
function DockingVideo({
  caption = 'Concept animation · custom docking port with autonomous approach and grid connection',
  className = '',
  poster = dockingVideoPoster,
  src = dockingVideoSrc,
  srcSmall = dockingVideoSrcSmall,
  variant = 'section',
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [fullScreen, setFullScreen] = useState(false);
  const isHero = variant === 'hero';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const sync = () => setPlaying(!video.paused);
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
    sync();
    return () => {
      video.removeEventListener('play', sync);
      video.removeEventListener('pause', sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!isHero || !video) return undefined;
    const onFullScreenChange = () => {
      setFullScreen((document.fullscreenElement || document.webkitFullscreenElement) === video);
    };
    document.addEventListener('fullscreenchange', onFullScreenChange);
    document.addEventListener('webkitfullscreenchange', onFullScreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullScreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullScreenChange);
    };
  }, [isHero]);

  const openFullScreen = () => {
    const video = videoRef.current;
    if (!video) return;
    trackEvent('video_fullscreen');
    const request = video.requestFullscreen || video.webkitRequestFullscreen;
    if (request && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
      const result = request.call(video);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } else if (typeof video.webkitEnterFullscreen === 'function') {
      // iPhones have no full-screen mode for page elements, only their own video player.
      video.webkitEnterFullscreen();
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  };

  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div className={`relative aspect-video max-w-full overflow-hidden rounded-xl border border-white/10 bg-[#E9EBEF] ${isHero ? 'shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]' : ''}`}>
        <video
          autoPlay
          className="block h-full w-full object-cover"
          controls={!isHero || fullScreen}
          loop
          muted
          playsInline
          poster={poster}
          preload="auto"
          ref={videoRef}
        >
          <source media="(max-width: 767px)" src={srcSmall} type="video/mp4" />
          <source src={src} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        {isHero ? (
          <button
            aria-label="View the animation full screen"
            className="absolute inset-0 h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
            onClick={openFullScreen}
            title="View full screen"
            type="button"
          />
        ) : null}
        {isHero ? (
          <button
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0C10]/60 text-white transition-colors hover:bg-[#0A0C10]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-3 sm:top-3 sm:h-9 sm:w-9"
            onClick={togglePlayback}
            title={playing ? 'Pause animation' : 'Play animation'}
            type="button"
          >
            {playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
          </button>
        ) : null}
      </div>
      <figcaption className={`eyebrow ${isHero ? 'text-muted' : 'text-[#6B7485]'}`}>{caption}</figcaption>
    </figure>
  );
}

/* ---------- Direct contact (email and phone with Copy buttons) ---------- */

// Copies text to the clipboard. Uses the older copy command where the Clipboard API isn't available.
async function copyToClipboard(text) {
  try {
    if (window.isSecureContext && window.navigator.clipboard) {
      await window.navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the older method below.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  } catch {
    return false;
  }
}

function CopyButton({ eventName, label, value }) {
  const [state, setState] = useState('idle');
  const resetTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    const copied = await copyToClipboard(value);
    setState(copied ? 'copied' : 'failed');
    if (copied && eventName) trackEvent(eventName);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setState('idle'), 2500);
  };

  return (
    <>
      <button
        aria-label={`Copy ${label}`}
        className={`inline-flex min-h-[32px] items-center rounded border px-3 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${state === 'copied' ? 'border-tertiary/50 text-tertiary' : 'border-white/15 text-[#C9D0DC] hover:border-white/30 hover:text-white'}`}
        onClick={handleCopy}
        type="button"
      >
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy'}
      </button>
      <span aria-live="polite" className="sr-only">{state === 'copied' ? `${label} copied` : ''}</span>
    </>
  );
}

// Shown beside the enquiry form for visitors who would rather write or call. The Copy buttons help
// people whose computer has no email app set up, where clicking an email link does nothing.
function DirectContact() {
  const rowClass = 'flex flex-wrap items-center gap-x-3 gap-y-2';
  const linkClass = 'text-[15px] text-on-surface transition-colors hover:text-[#8FA8FF]';
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold text-[#C9D0DC]">Prefer email or phone?</p>
      <div className={rowClass}>
        <MailIcon className="shrink-0 text-primary" size={18} />
        <a className={linkClass} href={`mailto:${contactEmail}`}>{contactEmail}</a>
        <CopyButton eventName="email_copy" label="email address" value={contactEmail} />
      </div>
      <div className={rowClass}>
        <PhoneIcon className="shrink-0 text-primary" size={18} />
        <a className={linkClass} href={`tel:${contactPhone}`}>{contactPhoneDisplay}</a>
        <CopyButton eventName="phone_copy" label="phone number" value={contactPhone} />
      </div>
    </div>
  );
}

/* ---------- Docking enquiry form (logic unchanged) ---------- */

const initialDockingInquiry = {
  name: '',
  phone: '',
  email: '',
  address: '',
  website: '',
};

function DockingInquiryForm() {
  const [form, setForm] = useState(initialDockingInquiry);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [submissionStartedAt, setSubmissionStartedAt] = useState(() => Date.now());

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/docking-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submissionStartedAt }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || 'Your enquiry could not be sent. Please try again.');
      }

      setForm(initialDockingInquiry);
      setSubmissionStartedAt(Date.now());
      setStatus('success');
      setMessage(`Thank you. Your enquiry has been sent. Reference: ${payload.reference}`);
      trackEvent('docking_enquiry_sent');
    } catch (error) {
      trackEvent('docking_enquiry_failed');
      setStatus('error');
      setMessage(error.message || 'Your enquiry could not be sent. Please try again.');
    }
  };

  // method="post" keeps a visitor's details out of the web address if the form is ever submitted
  // before the page's scripts have loaded. data-clarity-mask keeps everything inside the form,
  // including what visitors type, out of Clarity session recordings.
  return (
    <form className="card flex w-full flex-col gap-5 p-6 md:p-9" data-clarity-mask="True" data-form="docking_enquiry" method="post" onSubmit={handleSubmit}>
      <h3 className="text-2xl font-bold">Send your requirement</h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#C9D0DC]" htmlFor="docking-name">
          Name
          <input className="field-input" id="docking-name" maxLength="120" name="name" onChange={updateField('name')} required type="text" value={form.name} />
        </label>
        <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#C9D0DC]" htmlFor="docking-phone">
          Phone number
          <input className="field-input" id="docking-phone" inputMode="tel" maxLength="25" name="phone" onChange={updateField('phone')} required type="tel" value={form.phone} />
        </label>
        <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#C9D0DC] sm:col-span-2" htmlFor="docking-email">
          Email
          <input className="field-input" id="docking-email" maxLength="254" name="email" onChange={updateField('email')} required type="email" value={form.email} />
        </label>
        <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#C9D0DC] sm:col-span-2" htmlFor="docking-address">
          Address
          <textarea className="field-input min-h-24 resize-y" id="docking-address" maxLength="1000" name="address" onChange={updateField('address')} required rows="3" value={form.address} />
        </label>
      </div>
      <label className="absolute -left-[10000px]" aria-hidden="true">
        Website
        <input autoComplete="off" name="website" onChange={updateField('website')} tabIndex="-1" type="text" value={form.website} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-70" disabled={status === 'submitting'} type="submit">
          {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
          {status !== 'submitting' && <ArrowRight size={16} />}
        </button>
      </div>
      {message && (
        <p className={`text-sm leading-relaxed ${status === 'success' ? 'text-tertiary' : 'text-error'}`} role={status === 'error' ? 'alert' : 'status'}>
          {message}
        </p>
      )}
    </form>
  );
}

/* ---------- Drone docking systems page ---------- */

function DroneDockingSystemsPage() {
  const pageTitle = 'Custom Drone Docking Systems | FPCA Technologies';
  const pageDescription = 'FPCA Technologies designs and develops custom drone docking stations and docking-system integrations for customer aircraft, missions and operating environments.';
  const canonicalUrl = `https://www.fpcatechnologies.com${dockingServicePath}`;

  usePageMetadata({ title: pageTitle, description: pageDescription, canonical: canonicalUrl });

  const capabilities = [
    {
      Icon: DockIcon,
      title: 'Docking station engineering',
      copy: 'Mechanical docking concepts and station architecture developed around your drone geometry, payload and deployment constraints.',
    },
    {
      Icon: BoltIcon,
      title: 'Power and charging integration',
      copy: 'Electrical interfaces and charging or power-transfer functions can be evaluated and integrated when required by the project.',
    },
    {
      Icon: SensorIcon,
      title: 'Guidance and station controls',
      copy: 'Support for alignment, landing, sensing, telemetry and station-control requirements as part of the complete docking workflow.',
    },
    {
      Icon: IntegrationIcon,
      title: 'Drone and system integration',
      copy: 'Integration with the customer drone, autopilot and operating workflow, followed by prototype checks and field-oriented testing.',
    },
  ];

  const useCases = [
    'Inspection and monitoring operations',
    'Security and surveillance missions',
    'Industrial and infrastructure sites',
    'Agriculture and remote field operations',
    'Research, OEM and custom UAV programmes',
  ];

  return (
    <>
      <TopNav activePage="docking" ctaHref={enquiryFormAnchor} ctaLabel="Discuss a Project" />

      <main className="pt-[72px]">
        <section className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 md:pt-28" style={{ background: 'radial-gradient(1000px 480px at 80% -10%, rgba(53,208,127,.12), transparent 60%), radial-gradient(900px 500px at 10% 20%, rgba(59,108,255,.16), transparent 60%)' }}>
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-1 basis-[460px] flex-col gap-6">
              <Eyebrow tone="tertiary">Custom Drone Docking Systems</Eyebrow>
              <h1 className="font-headline text-5xl leading-[1.04] sm:text-6xl md:text-7xl">Have a drone docking requirement?</h1>
              <p className="max-w-[52ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">
                We design, build, test and deploy custom drone docking ports tailored to your operating environment and project requirements.
              </p>
              <div className="pt-2">
                <a className="btn btn-primary" href={enquiryFormAnchor}>
                  Share Your Requirement
                  <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <DockingVideo className="min-w-0 flex-1 basis-[480px]" />
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28" id="capabilities">
          <div className="mx-auto max-w-content">
            <div className="mb-12 flex max-w-3xl flex-col gap-4">
              <Eyebrow>What We Can Develop</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">A docking solution shaped around your operation</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Every drone, site and mission has different constraints. FPCA begins with the requirement and defines the appropriate docking architecture with the customer.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {capabilities.map(({ Icon: CapabilityIcon, title, copy }) => (
                <article className="card flex flex-col gap-4 p-7 md:p-8" key={title}>
                  <CapabilityIcon className="text-primary" size={36} />
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-4xl">
            <Eyebrow className="mb-4" tone="tertiary">Where It Fits</Eyebrow>
            <h2 className="mb-5 font-headline text-4xl leading-[1.08] md:text-5xl">Built for repeatable drone operations</h2>
            <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">Docking infrastructure can support operations where drones need a reliable home point, automated turnaround or integration with a larger site system.</p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <li className="flex items-start gap-3 text-base leading-relaxed text-[#C9D0DC]" key={useCase}>
                  <CheckIcon className="mt-0.5 shrink-0 text-tertiary" size={20} />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The enquiry form, on this page too, so visitors don't have to go to the home page for it. */}
        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28" id="docking-enquiry">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5">
              <Eyebrow tone="tertiary">Custom Drone Docking Systems</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[52px]">Discuss a Project</h2>
              <DirectContact />
            </div>
            <div className="min-w-0 flex-1 basis-[520px]">
              <DockingInquiryForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        links={[
          { label: 'Home', href: '/' },
          { label: 'Docking Systems', href: dockingServicePath },
          { label: 'Careers', href: '/career' },
        ]}
        showContact={false}
        tagline="Custom drone docking system development and autonomous connector delivery engineering from Kochi, Kerala."
      />
    </>
  );
}

/* ---------- Party spectacles shop page ---------- */

// Keep in step with SPECTACLE_OPTIONS in api/spectacles-order.js. Prices in rupees, before shipping.
const spectacleOptions = [
  { value: 'single', title: '1 pair', pairs: 1, price: 300, note: 'Your own text' },
  { value: 'pack5', title: 'Pack of 5', pairs: 5, price: 1000, note: '₹200 a pair · same design' },
  { value: 'pack10', title: 'Pack of 10', pairs: 10, price: 1700, note: '₹170 a pair · same design' },
];

const spectacleDesigns = [
  { src: '/shop/party-spectacles-teambride.webp', title: 'Team Bride', caption: 'For the bride’s squad. Shown in gold.', alt: 'Gold party glasses reading TEAM BRIDE on top of the frame' },
  { src: '/shop/party-spectacles-xmas.webp', title: 'Merry Xmas', caption: 'With a Christmas tree on top. Shown in red.', alt: 'Red party spectacles reading MERRY XMAS with a small Christmas tree on top of the frame' },
  { src: '/shop/party-spectacles-newyear.webp', title: 'Happy 2027', caption: 'For the New Year party. Shown in silver.', alt: 'Silver party spectacles reading HAPPY 2027 on top of the frame' },
  { src: '/shop/party-spectacles-bday.webp', title: 'Happy Bday', caption: 'Or the birthday person’s name. Shown in gold.', alt: 'Gold party spectacles reading HAPPY BDAY on top of the frame' },
];

const spectacleIdeas = [
  { title: 'Team Bride and weddings', copy: 'TEAM BRIDE, BRIDE TO BE or the couple’s names with a heart, for bachelorette parties, haldi, engagements and receptions.', href: '/blog/team-bride-glasses-with-names', link: 'Wedding ideas' },
  { title: 'Birthdays', copy: 'HAPPY BDAY, BDAY GIRL, or the name and age, like ARUN 30, with letters that fit.', href: '/blog/birthday-glasses-with-name', link: 'Birthday ideas' },
  { title: 'Christmas and New Year', copy: 'MERRY XMAS with a tree, HAPPY 2027 or your team name, in packs for the office party.', href: '/blog/christmas-new-year-party-glasses', link: 'Office party ideas' },
  { title: 'Compare party glasses', copy: 'Paper, LED or custom name glasses: what each costs in India and which suits your party.', href: '/blog/party-glasses-price-guide-india', link: 'Price guide' },
];

function WhatsAppOrderButton({ label = 'Order on WhatsApp' }) {
  return (
    <a
      className="btn inline-flex items-center gap-2 bg-[#1F9D55] text-white hover:bg-[#188247]"
      href={whatsappOrderUrl}
      onClick={() => trackEvent('whatsapp_click')}
      rel="noopener noreferrer"
      target="_blank"
    >
      <ChatIcon size={18} />
      {label}
    </a>
  );
}

const spectacleOccasions = ['Wedding', 'Engagement', 'Birthday', 'Anniversary', 'Party or event', 'Corporate event', 'Festival', 'Other'];

const formatRupees = (amount) => `₹${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

const initialSpectaclesOrder = {
  text: '',
  occasion: '',
  colour: '',
  option: 'single',
  sets: '1',
  neededBy: '',
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
  website: '',
};

const orderLabelClass = 'flex flex-col gap-2 text-[13px] font-semibold text-[#C9D0DC]';
const orderHintClass = 'text-[13px] font-normal leading-relaxed text-muted';

function SpectaclesOrderForm() {
  const [form, setForm] = useState(initialSpectaclesOrder);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [submissionStartedAt, setSubmissionStartedAt] = useState(() => Date.now());

  const selected = spectacleOptions.find((option) => option.value === form.option) || spectacleOptions[0];
  const sets = Math.min(20, Math.max(1, Number.parseInt(form.sets, 10) || 1));
  const pairs = selected.pairs * sets;
  const subtotal = selected.price * sets;

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('');
    }
  };
  const updateField = (field) => (event) => setField(field, event.target.value);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/spectacles-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sets, submissionStartedAt }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || 'Your order could not be sent. Please try again.');
      }

      setForm(initialSpectaclesOrder);
      setSubmissionStartedAt(Date.now());
      setStatus('success');
      setMessage(`Thank you. Your order request has been sent (reference ${payload.reference}). We will contact you to confirm the design, the total with shipping, and payment by UPI or bank transfer.`);
      trackEvent('spectacles_order_sent');
    } catch (error) {
      trackEvent('spectacles_order_failed');
      setStatus('error');
      setMessage(error.message || 'Your order could not be sent. Please try again.');
    }
  };

  // Same protections as the docking enquiry form: method="post" keeps details out of the web address
  // if scripts have not loaded, and data-clarity-mask keeps what visitors type out of session recordings.
  return (
    <form className="card flex w-full flex-col gap-6 p-6 md:p-9" data-clarity-mask="True" data-form="spectacles_order" method="post" onSubmit={handleSubmit}>
      <h3 className="text-2xl font-bold">Order your spectacles</h3>

      <label className={orderLabelClass} htmlFor="spectacles-text">
        What should we write on top?
        <textarea className="field-input min-h-20 resize-y" id="spectacles-text" maxLength="300" name="text" onChange={updateField('text')} placeholder="ANU ♥ DEV" required rows="2" value={form.text} />
        <span className={orderHintClass}>Names, a short message, a city: anything you like. Write “heart” where you want a ♥. For single pairs with different text, put each on its own line.</span>
      </label>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-[13px] font-semibold text-[#C9D0DC]">How many?</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {spectacleOptions.map((option) => (
            <label
              className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-4 transition-colors ${form.option === option.value ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'}`}
              key={option.value}
            >
              <span className="flex items-center gap-2 text-[15px] font-semibold text-on-surface">
                <input checked={form.option === option.value} className="accent-[#3B6CFF]" name="option" onChange={() => setField('option', option.value)} type="radio" value={option.value} />
                {option.title}
              </span>
              <span className="font-headline text-2xl text-white">{formatRupees(option.price)}</span>
              <span className="text-[13px] text-muted">{option.note}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={orderLabelClass} htmlFor="spectacles-sets">
          {selected.pairs === 1 ? 'Number of pairs' : 'Number of packs'}
          <input className="field-input" id="spectacles-sets" inputMode="numeric" max="20" min="1" name="sets" onChange={updateField('sets')} required type="number" value={form.sets} />
        </label>
        <label className={orderLabelClass} htmlFor="spectacles-occasion">
          Occasion (optional)
          <select className="field-input" id="spectacles-occasion" name="occasion" onChange={updateField('occasion')} value={form.occasion}>
            <option value="">Choose…</option>
            {spectacleOccasions.map((occasion) => <option key={occasion} value={occasion}>{occasion}</option>)}
          </select>
        </label>
        <label className={orderLabelClass} htmlFor="spectacles-colour">
          Colour you would like (optional)
          <input className="field-input" id="spectacles-colour" maxLength="120" name="colour" onChange={updateField('colour')} placeholder="Gold, white, red…" type="text" value={form.colour} />
          <span className={orderHintClass}>We will confirm the colours we have.</span>
        </label>
        <label className={orderLabelClass} htmlFor="spectacles-needed-by">
          Needed by (optional)
          <input className="field-input" id="spectacles-needed-by" name="neededBy" onChange={updateField('neededBy')} type="date" value={form.neededBy} />
        </label>
      </div>

      <div className="rounded-lg border border-white/10 bg-background/60 p-4" aria-live="polite">
        <p className="text-[15px] text-on-surface">
          {pairs} {pairs === 1 ? 'pair' : 'pairs'}: <span className="font-semibold text-white">{formatRupees(subtotal)}</span> + shipping
        </p>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">Nothing is paid on this website. We confirm the design and the shipping cost with you first; then you pay by UPI or bank transfer.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={orderLabelClass} htmlFor="spectacles-name">
          Name
          <input autoComplete="name" className="field-input" id="spectacles-name" maxLength="120" name="name" onChange={updateField('name')} required type="text" value={form.name} />
        </label>
        <label className={orderLabelClass} htmlFor="spectacles-phone">
          Phone number
          <input autoComplete="tel" className="field-input" id="spectacles-phone" inputMode="tel" maxLength="25" name="phone" onChange={updateField('phone')} required type="tel" value={form.phone} />
        </label>
        <label className={`${orderLabelClass} sm:col-span-2`} htmlFor="spectacles-email">
          Email
          <input autoComplete="email" className="field-input" id="spectacles-email" maxLength="254" name="email" onChange={updateField('email')} required type="email" value={form.email} />
        </label>
        <label className={`${orderLabelClass} sm:col-span-2`} htmlFor="spectacles-address">
          Delivery address with PIN code
          <textarea autoComplete="street-address" className="field-input min-h-24 resize-y" id="spectacles-address" maxLength="1000" name="address" onChange={updateField('address')} required rows="3" value={form.address} />
        </label>
        <label className={`${orderLabelClass} sm:col-span-2`} htmlFor="spectacles-notes">
          Anything else? (optional)
          <textarea className="field-input min-h-20 resize-y" id="spectacles-notes" maxLength="1500" name="notes" onChange={updateField('notes')} rows="2" value={form.notes} />
        </label>
      </div>

      <label className="absolute -left-[10000px]" aria-hidden="true">
        Website
        <input autoComplete="off" name="website" onChange={updateField('website')} tabIndex="-1" type="text" value={form.website} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-70" disabled={status === 'submitting'} type="submit">
          {status === 'submitting' ? 'Sending…' : 'Send Order Request'}
          {status !== 'submitting' && <ArrowRight size={16} />}
        </button>
      </div>
      {message && (
        <p className={`text-sm leading-relaxed ${status === 'success' ? 'text-tertiary' : 'text-error'}`} role={status === 'error' ? 'alert' : 'status'}>
          {message}
        </p>
      )}
    </form>
  );
}

function PartySpectaclesPage() {
  const pageTitle = 'Custom Name Party Glasses, 3D Printed in Kochi | FPCA Technologies';
  const pageDescription = 'Party glasses with your names or message on top, for Team Bride, birthdays, Christmas and office parties. 3D printed in Kochi, from ₹170 a pair.';
  const canonicalUrl = `https://www.fpcatechnologies.com${spectaclesPath}`;

  usePageMetadata({ title: pageTitle, description: pageDescription, canonical: canonicalUrl });

  const steps = [
    { title: 'Tell us the text', copy: 'Fill in the order form with the names or message you want on top, how many you need and where to send them.' },
    { title: 'We confirm with you', copy: 'We call or email to confirm the design, the colour and the total with shipping. You pay by UPI or bank transfer.' },
    { title: 'We print and ship', copy: 'Your glasses are 3D printed in our Kochi workshop and dispatched within 2 days of confirming. For large orders we confirm the date with you.' },
  ];

  const details = [
    'Adult size: the frame is 140 mm wide',
    '3D printed in PETG, a tough, light plastic',
    'The arms fold on printed bolt hinges you can tighten with a coin',
    'Names, messages, a heart: you choose the text on top',
    'A party prop with no lenses: not for eye or sun protection',
  ];

  const occasions = ['Team Bride and weddings', 'birthdays and anniversaries', 'Christmas and New Year', 'office parties and festivals'];

  return (
    <>
      <TopNav activePage="shop" ctaHref="#order" ctaLabel="Order Now" />

      <main className="pt-[72px]">
        <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 md:pt-24" style={{ background: 'radial-gradient(1000px 480px at 80% -10%, rgba(217,168,56,.12), transparent 60%), radial-gradient(900px 500px at 10% 20%, rgba(59,108,255,.14), transparent 60%)' }}>
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-12">
            <div className="flex min-w-0 flex-1 basis-[440px] flex-col gap-6">
              <Eyebrow tone="tertiary">Custom name party glasses · 3D printed in Kochi</Eyebrow>
              <h1 className="font-headline text-5xl leading-[1.04] sm:text-6xl md:text-7xl">Party glasses with your names on top</h1>
              <p className="max-w-[50ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">
                Tell us what to write and we make it: party glasses with your names or message standing on the frame. For Team Bride, birthdays, Christmas, New Year and office parties.
              </p>
              <div className="flex flex-col gap-1">
                <p className="text-lg text-on-surface">
                  <span className="font-headline text-3xl text-white">{formatRupees(300)}</span> a pair + shipping
                </p>
                <p className="text-[15px] text-on-surface-variant">From {formatRupees(170)} a pair in a pack of 10 · dispatched within 2 days of confirming</p>
              </div>
              <div className="flex flex-wrap gap-3.5">
                <a className="btn btn-primary" href="#order">
                  Order Now
                  <ArrowDown size={16} />
                </a>
                <WhatsAppOrderButton />
              </div>
            </div>
            <figure className="min-w-0 flex-1 basis-[480px]">
              <img
                alt="Gold party spectacles with the names ANU and DEV and a heart standing on top of the frame"
                className="block h-auto w-full rounded-xl border border-white/10"
                fetchpriority="high"
                height="768"
                src="/shop/party-spectacles-names.webp"
                width="1200"
              />
              <figcaption className="mt-3 text-[13px] text-muted">Sample design. Picture shows the 3D model; your text and colour will differ.</figcaption>
            </figure>
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-24" id="pricing">
          <div className="mx-auto max-w-content">
            <div className="mb-10 flex max-w-3xl flex-col gap-4">
              <Eyebrow>Prices</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">One pair or a whole party</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Shipping is added to every order and confirmed with you before you pay. A pack is one design printed 5 or 10 times. Colours depend on what we have in stock.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {spectacleOptions.map((option) => (
                <article className={`card flex flex-col gap-3 p-7 md:p-8 ${option.value === 'pack10' ? 'border-accent/50' : ''}`} key={option.value}>
                  <h3 className="text-xl font-bold">{option.title}</h3>
                  <p className="font-headline text-5xl leading-none text-white">{formatRupees(option.price)}</p>
                  <p className="text-[15px] text-on-surface-variant">{option.note}</p>
                  <p className="text-[13px] text-muted">+ shipping</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-24" id="designs">
          <div className="mx-auto flex max-w-content flex-col gap-10">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow tone="tertiary">Designs</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">For every celebration</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Christmas, New Year, birthdays, weddings or your own idea. These are a few examples; write any text you like in the order form.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {spectacleDesigns.map((design) => (
                <figure className="card overflow-hidden" key={design.src}>
                  <img alt={design.alt} className="block h-auto w-full" height="576" loading="lazy" src={design.src} width="900" />
                  <figcaption className="flex flex-col gap-1 p-5">
                    <span className="text-lg font-bold text-white">{design.title}</span>
                    <span className="text-[14px] text-muted">{design.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 md:pb-24" id="ideas">
          <div className="mx-auto flex max-w-content flex-col gap-8">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow>Ideas</Eyebrow>
              <h2 className="font-headline text-3xl leading-[1.1] md:text-4xl">Ideas for your occasion</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {spectacleIdeas.map((idea) => (
                <a className="card group flex flex-col gap-3 p-6 transition-colors hover:border-accent/50" href={idea.href} key={idea.href}>
                  <h3 className="text-lg font-bold text-white">{idea.title}</h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-on-surface-variant">{idea.copy}</p>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#8FA8FF] group-hover:text-white">{idea.link} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-24">
          <div className="mx-auto flex max-w-content flex-col gap-12">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow tone="tertiary">How it works</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">From your text to your door</h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {steps.map(({ title, copy }, index) => (
                <div className="card relative flex flex-col gap-4 p-8" key={title}>
                  <span className="absolute right-6 top-4 font-headline text-6xl text-white/[0.06]">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-[22px] font-bold">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-24">
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-12">
            <figure className="min-w-0 flex-1 basis-[460px]">
              <img
                alt="Gold party spectacles reading I, a heart and KOCHI on top of the frame"
                className="block h-auto w-full rounded-xl border border-white/10"
                height="768"
                loading="lazy"
                src="/shop/party-spectacles-kochi.webp"
                width="1200"
              />
            </figure>
            <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5">
              <Eyebrow>Details</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">Made to be worn all night</h2>
              <ul className="flex flex-col gap-3.5">
                {details.map((item) => (
                  <li className="flex items-start gap-3 text-base leading-relaxed text-[#C9D0DC]" key={item}>
                    <CheckIcon className="mt-0.5 shrink-0 text-tertiary" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-[15px] leading-relaxed text-on-surface-variant">Popular for: {occasions.join(' · ')}.</p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-24" id="faq">
          <div className="mx-auto flex max-w-content flex-col gap-10">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">Before you order</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {spectacleFaqItems.map((item) => (
                <div className="card flex flex-col gap-2 p-6" key={item.question}>
                  <h3 className="text-lg font-bold text-white">{item.question}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28" id="order">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[360px] flex-col gap-5">
              <Eyebrow tone="tertiary">Order</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[52px]">Tell us what to make</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Send your order request and we will get back to you to confirm everything before we print. We dispatch within 2 days of confirming.</p>
              <div className="flex flex-col gap-3">
                <p className="text-sm font-semibold text-[#C9D0DC]">Quicker on WhatsApp?</p>
                <div><WhatsAppOrderButton label="Message us on WhatsApp" /></div>
              </div>
              <DirectContact />
            </div>
            <div className="min-w-0 flex-1 basis-[560px]">
              <SpectaclesOrderForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        links={[
          { label: 'Home', href: '/' },
          { label: 'Party Spectacles', href: spectaclesPath },
          { label: 'Docking Systems', href: dockingServicePath },
          { label: 'Careers', href: '/career' },
        ]}
        tagline="Custom 3D-printed party spectacles and engineering from Kochi, Kerala."
      />
    </>
  );
}

/* ---------- Careers page ---------- */

function MetaChip({ Icon: ChipIcon, children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm text-[#B8C0CF] ${className}`}>
      <ChipIcon className="shrink-0 text-primary" size={16} />
      {children}
    </span>
  );
}

function CareersPage() {
  return (
    <>
      <TopNav activePage="careers" ctaHref={applicationFormUrl} ctaLabel="Apply Now" />

      <main className="pt-[72px]">
        <section className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 md:pt-28" style={{ background: 'radial-gradient(1000px 480px at 80% -10%, rgba(53,208,127,.12), transparent 60%), radial-gradient(900px 500px at 10% 20%, rgba(59,108,255,.16), transparent 60%)' }}>
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-1 basis-[520px] flex-col gap-6">
              <p className="eyebrow flex items-center gap-3 text-primary">
                <span className="inline-block h-2 w-2 rounded-full bg-tertiary"></span>
                Careers at FPCA
              </p>
              <h1 className="font-headline text-5xl leading-[1.02] sm:text-6xl md:text-7xl">
                Build the future of <em className="not-italic text-primary">industrial electrification</em>
              </h1>
              <p className="max-w-[54ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">
                Join our engineering team building autonomous tethered drone systems that deliver grid power to heavy electric machines.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <a className="btn btn-primary" href="#openings">
                  View Open Roles
                  <ArrowDown size={16} />
                </a>
                <a className="btn btn-ghost" href={`mailto:${careersEmail}`}>Send Your Profile</a>
              </div>
            </div>
            <div className="card flex min-w-0 flex-1 basis-[360px] flex-col gap-5 p-8">
              <Eyebrow>Hiring Focus</Eyebrow>
              <p className="text-xl font-medium leading-snug">UAV robotics software, autonomous navigation, flight control integration, and field testing.</p>
              <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-5">
                <Eyebrow tone="muted">Open now</Eyebrow>
                {/* A link because visitors click the role name (seen in Clarity as dead clicks). */}
                <a className="inline-flex items-center gap-2 self-start text-lg font-bold transition-colors hover:text-[#8FA8FF]" href="#openings">
                  UAV Robotics Software Intern
                  <ArrowDown className="shrink-0 text-primary" size={16} />
                </a>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <MetaChip Icon={ClockIcon}>3 months</MetaChip>
                  <MetaChip Icon={BuildingIcon}>On-site</MetaChip>
                  <MetaChip Icon={PinIcon}>KTIZ, Kochi</MetaChip>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5">
              <Eyebrow>About FPCA</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">Powering heavy EVs without the battery bottleneck</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                FPCA is developing an autonomous system in which a drone transports an electrical connector to an elevated grid-connected docking port. After docking, the drone powers down while the machine receives electricity through the tether.
              </p>
            </div>
            <div className="grid min-w-0 flex-1 basis-[520px] grid-cols-1 gap-4 md:grid-cols-2">
              <div className="card flex flex-col gap-4 p-8">
                <BoltIcon className="text-primary" size={36} />
                <h3 className="text-xl font-bold">Grid power in motion</h3>
                <p className="text-[15px] leading-relaxed text-on-surface-variant">Our autonomous tethered drone enables heavy machines to draw power directly from the electrical grid, reducing battery dependence and downtime.</p>
              </div>
              <div className="card flex flex-col gap-4 p-8">
                <DockIcon className="text-tertiary" size={36} />
                <h3 className="text-xl font-bold">Real product engineering</h3>
                <p className="text-[15px] leading-relaxed text-on-surface-variant">Incubated at Maker Village and based at the Technology Innovation Zone, KINFRA Hi-Tech Park, Kochi, we work across UAVs, robotics, embedded systems, and autonomous navigation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-28" id="openings">
          <div className="mx-auto flex max-w-content flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex min-w-0 flex-1 basis-[480px] flex-col gap-4">
                <Eyebrow>Current opening</Eyebrow>
                <h2 className="font-headline text-4xl leading-[1.06] md:text-5xl">UAV Robotics Software Intern</h2>
              </div>
              <p className="max-w-[44ch] flex-1 basis-[360px] leading-relaxed text-on-surface-variant">A hands-on internship for makers who want to build autonomous drone systems for real-world industrial electrification.</p>
            </div>

            <div className="space-y-4">
              {openings.map((opening) => (
                <article className="card flex flex-col gap-10 p-6 md:p-10" key={opening.title}>
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="flex min-w-0 flex-1 basis-[520px] flex-col gap-4">
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        <MetaChip Icon={BriefcaseIcon}>{opening.type}</MetaChip>
                        <MetaChip Icon={ClockIcon}>{opening.duration}</MetaChip>
                        <MetaChip Icon={BuildingIcon}>{opening.mode}</MetaChip>
                        <MetaChip Icon={PinIcon}>{opening.location}</MetaChip>
                      </div>
                      <p className="leading-relaxed text-on-surface-variant">{opening.focus}</p>
                    </div>
                    <a className="btn btn-primary w-full sm:w-auto" href={applicationFormUrl}>
                      Apply
                      <ArrowRight size={16} />
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-10 border-t border-white/[0.07] pt-10">
                    <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-5">
                      <h3 className="text-xl font-bold md:text-2xl">What you will work on</h3>
                      <ul className="flex flex-col gap-3">
                        {responsibilities.map((item) => (
                          <li className="flex gap-3.5 text-[15px] leading-relaxed text-[#B8C0CF]" key={item}>
                            <CheckIcon className="mt-1 shrink-0 text-tertiary" size={18} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <aside className="flex min-w-0 flex-1 basis-[280px] flex-col gap-7">
                      <div className="flex flex-col gap-3.5">
                        <h4 className="text-[17px] font-bold">Core tools</h4>
                        <div className="flex flex-wrap gap-2">
                          {['ROS 2', 'Python', 'C++', 'Linux', 'Pixhawk', 'MAVLink', 'ArduPilot/PX4', 'Raspberry Pi'].map((tool) => (
                            <span className="rounded border border-white/10 bg-background px-3 py-2 text-[13px] text-[#C9D0DC]" key={tool}>{tool}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-3.5">
                        <h4 className="text-[17px] font-bold">Systems exposure</h4>
                        <div className="flex flex-wrap gap-2">
                          {['GPS', 'LiDAR', 'Cameras', 'UWB', 'Telemetry', 'Tether control'].map((system) => (
                            <span className="rounded border border-white/10 bg-background px-3 py-2 text-[13px] text-[#C9D0DC]" key={system}>{system}</span>
                          ))}
                        </div>
                      </div>
                    </aside>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-4 rounded-lg border border-white/[0.07] bg-background p-6 md:p-7">
                      <h3 className="text-xl font-bold md:text-2xl">Who should apply</h3>
                      <ul className="flex flex-col gap-3">
                        {qualifications.map((item) => (
                          <li className="flex gap-3.5 text-[15px] leading-relaxed text-[#B8C0CF]" key={item}>
                            <DotIcon className="mt-1 shrink-0 text-primary" size={18} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4 rounded-lg border border-white/[0.07] bg-background p-6 md:p-7">
                      <h3 className="text-xl font-bold md:text-2xl">What you will gain</h3>
                      <ul className="flex flex-col gap-3">
                        {gains.map((item) => (
                          <li className="flex gap-3.5 text-[15px] leading-relaxed text-[#B8C0CF]" key={item}>
                            <TrendIcon className="mt-1 shrink-0 text-tertiary" size={18} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5">
              <Eyebrow>Hiring process</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-[44px]">Practical, engineering-led interviews</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">We focus on how you reason, build, test, and communicate tradeoffs. Expect direct conversations with the people building the system.</p>
            </div>
            <div className="grid min-w-0 flex-1 basis-[520px] grid-cols-1 gap-4 sm:grid-cols-2">
              {['Profile review', 'Technical conversation', 'Work sample discussion', 'Offer and onboarding'].map((step, index) => (
                <div className="card flex flex-col gap-5 p-7" key={step}>
                  <span className="font-headline text-4xl leading-none text-primary/50">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-bold">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-5 py-24 sm:px-8 md:py-32" style={{ background: 'radial-gradient(900px 400px at 50% 100%, rgba(59,108,255,.18), transparent 60%)' }}>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <h2 className="font-headline text-5xl leading-[1.04] md:text-6xl">Ready to work on real UAV systems?</h2>
            <p className="max-w-[50ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">Apply for the 3-month on-site internship at Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503.</p>
            <div className="pt-3">
              <a className="btn btn-primary min-h-[56px] px-8 text-base" href={applicationFormUrl}>
                Apply Now
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        links={[
          { label: 'Home', href: '/' },
          { label: 'Solution', href: '/#solution' },
          { label: 'Careers', href: '/career' },
          { label: 'Apply', href: applicationFormUrl },
        ]}
        showContact={false}
      />
    </>
  );
}

/* ---------- Blog ---------- */

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Fixed format (not toLocaleDateString) so the pre-rendered HTML and the browser always agree.
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${monthNames[month - 1]} ${year}`;
}

// Numbers each source in the order it is first cited anywhere in the article.
function citationNumbers(post) {
  const texts = [...post.summary];
  post.body.forEach((block) => {
    ['text', 'title', 'caption', 'note'].forEach((key) => {
      if (typeof block[key] === 'string') texts.push(block[key]);
    });
    ['items', 'paragraphs', 'head'].forEach((key) => {
      if (Array.isArray(block[key])) texts.push(...block[key]);
    });
    if (Array.isArray(block.rows)) block.rows.forEach((row) => texts.push(...row));
  });
  const numbers = new Map();
  texts.forEach((text) => {
    for (const match of text.matchAll(/\[\^([a-z0-9]+)\]/g)) {
      if (!numbers.has(match[1])) numbers.set(match[1], numbers.size + 1);
    }
  });
  return numbers;
}

// Renders the article text marks: **bold**, [link](url) and [^source] citations.
function RichText({ text, citations }) {
  const parts = [];
  const pattern = /\[\^([a-z0-9]+)\]|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      const number = citations.get(match[1]);
      parts.push(
        <sup className="ml-px" key={`c${match.index}`}>
          <a aria-label={`Source ${number}`} className="text-primary no-underline hover:underline" href={`#source-${number}`}>[{number}]</a>
        </sup>,
      );
    } else if (match[2]) {
      parts.push(<strong className="font-semibold text-on-surface" key={`b${match.index}`}><RichText citations={citations} text={match[2]} /></strong>);
    } else {
      const external = /^https?:/.test(match[4]);
      parts.push(
        <a
          className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          href={match[4]}
          key={`l${match.index}`}
          {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
        >
          {match[3]}
        </a>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function BlogFigure({ alt, caption, eager = false, height, src, width }) {
  return (
    <figure className="my-10 flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#E9EBEF]">
        <img
          alt={alt}
          className="block h-auto w-full"
          decoding="async"
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          src={src}
          width={width}
          {...(eager ? { fetchpriority: 'high' } : {})}
        />
      </div>
      {caption ? <figcaption className="text-sm leading-relaxed text-muted">{caption}</figcaption> : null}
    </figure>
  );
}

function BlogBlock({ block, citations }) {
  const paragraphClass = 'text-[17px] leading-[1.75] text-[#C9D0DC]';
  switch (block.type) {
    case 'h2':
      return <h2 className="mb-4 mt-14 scroll-mt-28 font-headline text-[32px] leading-[1.1] text-on-surface md:text-[40px]" id={block.id}>{block.text}</h2>;
    case 'h3':
      return <h3 className="mb-3 mt-8 text-xl font-bold text-on-surface">{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const ListTag = block.type;
      return (
        <ListTag className={`my-5 flex flex-col gap-3 pl-6 ${block.type === 'ol' ? 'list-decimal' : 'list-disc'} ${paragraphClass} marker:text-primary`}>
          {block.items.map((item) => <li className="pl-1" key={item}><RichText citations={citations} text={item} /></li>)}
        </ListTag>
      );
    }
    case 'table': {
      // Wide tables scroll sideways on phones; narrower ones wrap to fit.
      const wide = block.head.length >= 5;
      const cellClass = 'px-3 py-2.5 sm:px-4 sm:py-3';
      return (
        <figure className="my-8">
          {block.caption ? (
            <figcaption className="mb-3 text-[15px] font-semibold leading-snug text-on-surface">
              <RichText citations={citations} text={block.caption} />
            </figcaption>
          ) : null}
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className={`w-full border-collapse text-left text-[14px] leading-snug sm:text-[15px] ${wide ? 'min-w-[640px]' : ''}`}>
              <thead className="bg-surface-container-high text-[12px] uppercase tracking-[0.06em] text-muted sm:text-[13px]">
                <tr>{block.head.map((cell, index) => <th className={`${cellClass} font-semibold`} key={`${cell}-${index}`} scope="col">{cell}</th>)}</tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr className="border-t border-white/[0.08]" key={row.join('|')}>
                    {row.map((cell, index) => (
                      <td className={`${cellClass} align-top ${index === 0 ? 'text-on-surface' : 'text-[#C9D0DC]'}`} key={`${cell}-${index}`}>
                        <RichText citations={citations} text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? (
            <p className="mt-3 text-sm leading-relaxed text-muted"><RichText citations={citations} text={block.note} /></p>
          ) : null}
        </figure>
      );
    }
    case 'figure':
      return <BlogFigure {...block} />;
    case 'callout': {
      const tones = {
        fpca: 'border-accent/60 bg-accent/[0.08]',
        note: 'border-white/15 bg-surface-container-high',
        formula: 'border-tertiary/40 bg-tertiary/[0.06]',
      };
      return (
        <aside className={`my-8 rounded-xl border p-6 md:p-7 ${tones[block.tone] || tones.note}`}>
          {block.title ? <p className="mb-3 text-base font-bold text-on-surface">{block.title}</p> : null}
          {block.paragraphs?.map((text) => <p className={`${paragraphClass} mb-3 last:mb-0`} key={text}><RichText citations={citations} text={text} /></p>)}
          {block.items ? (
            <ul className={`flex flex-col gap-2.5 pl-5 ${block.tone === 'formula' ? 'list-none pl-0 font-label text-[14px] leading-relaxed text-[#C9D0DC]' : `list-disc ${paragraphClass} marker:text-muted`}`}>
              {block.items.map((item) => <li key={item}><RichText citations={citations} text={item} /></li>)}
            </ul>
          ) : null}
        </aside>
      );
    }
    default:
      return <p className={`${paragraphClass} my-5`}><RichText citations={citations} text={block.text} /></p>;
  }
}

function BlogPostCard({ post }) {
  return (
    <article className="card group flex flex-col overflow-hidden">
      <a className="flex h-full flex-col" href={`${blogPath}/${post.slug}`}>
        <div className="aspect-video overflow-hidden bg-[#E9EBEF]">
          <img alt="" className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" decoding="async" height={post.hero.height} loading="lazy" src={post.hero.src} width={post.hero.width} />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <Eyebrow tone="tertiary">{post.topic}</Eyebrow>
          <h3 className="font-headline text-[26px] leading-[1.12] text-on-surface">{post.title}</h3>
          <p className="text-[15px] leading-relaxed text-on-surface-variant">{post.description}</p>
          <p className="mt-auto pt-2 text-sm text-muted">{formatDate(post.datePublished)} · {post.readingMinutes} min read</p>
        </div>
      </a>
    </article>
  );
}

function BlogIndexPage() {
  usePageMetadata({
    title: blogIndexTitle,
    description: blogIndexDescription,
    canonical: `https://www.fpcatechnologies.com${blogPath}`,
  });

  return (
    <>
      <TopNav activePage="blog" ctaHref={enquiryFormPath} ctaLabel="Contact Us" />
      <main className="pt-[72px]">
        <section className="relative overflow-hidden px-5 pb-12 pt-16 sm:px-8 md:pt-24" style={{ background: 'radial-gradient(1000px 480px at 80% -10%, rgba(59,108,255,.14), transparent 60%)' }}>
          <div className="mx-auto flex max-w-content flex-col gap-5">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="max-w-3xl font-headline text-[44px] leading-[1.04] sm:text-6xl">Powering open-pit mining machines</h1>
            <p className="max-w-[62ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">
              Practical, sourced articles for mine owners, engineers and contractors on diesel costs, electric machines, the cables that feed them and the drones that survey them. Plus guides to the custom name party glasses we 3D print in Kochi: Team Bride, birthday and Christmas ideas, and what party glasses cost in India.
            </p>
          </div>
        </section>
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto grid max-w-content grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => <BlogPostCard key={post.slug} post={post} />)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function BlogPostPage({ post }) {
  const citations = citationNumbers(post);
  const sources = [...citations.keys()].map((key) => ({ key, number: citations.get(key), ...post.sources[key] }));
  // Party glasses articles lead to the shop; list the other shop articles first, and mining articles first for mining readers.
  const isShopPost = (item) => Boolean(item.cta?.href?.startsWith(spectaclesPath));
  const otherPosts = blogPosts
    .filter((other) => other.slug !== post.slug)
    .sort((a, b) => Number(isShopPost(b) === isShopPost(post)) - Number(isShopPost(a) === isShopPost(post)))
    .slice(0, 4);
  // Articles can bring their own call to action (the drone article leads to the drone docking form).
  const cta = {
    question: 'Planning to electrify an open pit?',
    text: 'Tell us about your machines, your site and your timeline, and we will reply with next steps.',
    href: enquiryFormPath,
    button: 'Share Your Requirement',
    ...post.cta,
  };

  usePageMetadata({
    title: `${post.seoTitle} | FPCA Technologies`,
    description: post.description,
    canonical: `https://www.fpcatechnologies.com${blogPath}/${post.slug}`,
  });

  return (
    <>
      <TopNav activePage="blog" ctaHref={isShopPost(post) ? cta.href : enquiryFormPath} ctaLabel={isShopPost(post) ? 'Order Now' : 'Contact Us'} />
      <main className="pt-[72px]">
        <article className="px-5 pb-20 pt-12 sm:px-8 md:pt-16">
          <div className="mx-auto max-w-[760px]">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
              <a className="hover:text-white" href="/">Home</a>
              <span aria-hidden="true" className="px-2">/</span>
              <a className="hover:text-white" href={blogPath}>Blog</a>
            </nav>
            <header className="flex flex-col gap-5">
              <Eyebrow tone="tertiary">{post.topic}</Eyebrow>
              <h1 className="font-headline text-[40px] leading-[1.05] text-on-surface sm:text-5xl md:text-[56px]">{post.title}</h1>
              <p className="text-lg leading-relaxed text-on-surface-variant md:text-xl">{post.description}</p>
              <p className="text-sm text-muted">
                By {blogAuthor} · <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time> · {post.readingMinutes} min read
              </p>
            </header>

            <BlogFigure {...post.hero} eager />

            <aside className="card my-10 p-6 md:p-7">
              <p className="mb-4 text-base font-bold text-on-surface">In short</p>
              <ul className="flex list-disc flex-col gap-3 pl-5 text-[16px] leading-relaxed text-[#C9D0DC] marker:text-tertiary">
                {post.summary.map((item) => <li key={item}><RichText citations={citations} text={item} /></li>)}
              </ul>
              {/* Most readers stop around this summary, long before the contact box at the end. */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/[0.07] pt-5">
                <p className="text-[15px] font-semibold text-on-surface">{cta.question}</p>
                <a className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary transition-colors hover:text-[#8FA8FF]" href={cta.href}>
                  {cta.button}
                  <ArrowRight size={16} />
                </a>
              </div>
            </aside>

            {post.body.map((block, index) => <BlogBlock block={block} citations={citations} key={`${block.type}-${index}`} />)}

            <aside className="card mt-14 flex flex-col gap-5 p-6 md:p-8">
              <h2 className="font-headline text-[30px] leading-[1.1] text-on-surface">{cta.question}</h2>
              <p className="text-[16px] leading-relaxed text-on-surface-variant">{cta.text}</p>
              <div>
                <a className="btn btn-primary" href={cta.href}>
                  {cta.button}
                  <ArrowRight size={16} />
                </a>
              </div>
              <DirectContact />
            </aside>

            {sources.length ? (
            <section aria-labelledby="sources-heading" className="mt-14">
              <h2 className="mb-4 font-headline text-[28px] text-on-surface" id="sources-heading">Sources</h2>
              <ol className="flex list-decimal flex-col gap-2.5 pl-6 text-[14px] leading-relaxed text-muted marker:text-muted">
                {sources.map((source) => (
                  <li className="scroll-mt-28 pl-1" id={`source-${source.number}`} key={source.key}>
                    <a className="text-[#C9D0DC] underline decoration-white/20 underline-offset-4 hover:text-white" href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
                    {`${/[.?!]$/.test(source.title) ? '' : '.'} ${source.publisher}, ${source.date}.`}
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[14px] leading-relaxed text-muted">
                Figures were checked against these sources in {formatDate(post.dateModified).replace(/^\d+ /, '')}. Prices and rules change, so use your own numbers. This article is general information, not engineering, legal or financial advice.
              </p>
            </section>
            ) : null}

            {otherPosts.length ? (
              <section aria-labelledby="read-next" className="mt-16">
                <h2 className="mb-6 font-headline text-[28px] text-on-surface" id="read-next">Read next</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {otherPosts.map((other) => <BlogPostCard key={other.slug} post={other} />)}
                </div>
              </section>
            ) : null}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

/* ---------- Homepage ---------- */

/* ---------- Website assistant (chat button on every page) ---------- */

const BotIcon = (props) => <Icon {...props}><rect height="11" rx="3" width="16" x="4" y="8" /><path d="M12 8V4.5" /><circle cx="12" cy="3.5" r="1.2" /><circle cx="9" cy="13.5" fill="currentColor" r="1.1" stroke="none" /><circle cx="15" cy="13.5" fill="currentColor" r="1.1" stroke="none" /><path d="M2 12.5v3M22 12.5v3" /></Icon>;
const ChatIcon = (props) => <Icon {...props}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></Icon>;
const SendIcon = (props) => <Icon {...props}><path d="M4 12 20 4l-6 16-2.5-6.5z" /><path d="m11.5 13.5 4-4" /></Icon>;

const assistantSuggestions = [
  'How much are the party spectacles?',
  'What can I write on the spectacles?',
  'Do you build drone docking stations?',
  'Are you hiring?',
];

// Answers may contain [text](link) and **bold**. Only site paths, https, mailto and tel links become links.
function AssistantText({ text }) {
  const lines = text.split('\n');
  const inline = (line, lineIndex) =>
    line.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g).map((part, index) => {
      const key = `${lineIndex}-${index}`;
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const [, label, href] = link;
        if (/^(\/|https:\/\/|mailto:|tel:)/.test(href)) {
          const external = href.startsWith('https://') && !href.startsWith('https://www.fpcatechnologies.com');
          return (
            <a className="font-semibold text-[#8FA8FF] underline decoration-[#8FA8FF]/40 underline-offset-2 hover:text-white" href={href} key={key} {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}>
              {label}
            </a>
          );
        }
        return label;
      }
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong className="font-semibold text-white" key={key}>{part.slice(2, -2)}</strong>;
      return part;
    });
  return (
    <>
      {lines.map((line, index) => {
        const bullet = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
        if (!line.trim()) return <span aria-hidden="true" className="block h-2" key={index} />;
        return bullet ? (
          <span className="block pl-4 -indent-3" key={index}>• {inline(bullet[1], index)}</span>
        ) : (
          <span className="block" key={index}>{inline(line, index)}</span>
        );
      })}
    </>
  );
}

function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [teaser, setTeaser] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const chatIdRef = useRef('');
  const messagesRef = useRef(messages);
  const savedCountRef = useRef(0);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Send FPCA a copy of the chat when the visitor closes the chat or leaves the page, so the team can see
  // what people ask. Only messages not sent before trigger a new copy.
  const saveChat = useCallback(() => {
    const current = messagesRef.current;
    if (!current.some((message) => message.role === 'user') || current.length <= savedCountRef.current) return;
    savedCountRef.current = current.length;
    const body = JSON.stringify({ chatId: chatIdRef.current, page: window.location.pathname, messages: current });
    try {
      const queued = window.navigator.sendBeacon?.('/api/assistant-log', new window.Blob([body], { type: 'application/json' }));
      if (!queued) fetch('/api/assistant-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
    } catch {
      // Saving a copy must never get in the visitor's way.
    }
  }, []);

  useEffect(() => {
    const onHidden = () => {
      if (document.visibilityState === 'hidden') saveChat();
    };
    document.addEventListener('visibilitychange', onHidden);
    window.addEventListener('pagehide', saveChat);
    return () => {
      document.removeEventListener('visibilitychange', onHidden);
      window.removeEventListener('pagehide', saveChat);
    };
  }, [saveChat]);

  const closeAssistant = useCallback(() => {
    setOpen(false);
    saveChat();
  }, [saveChat]);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') closeAssistant();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeAssistant]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, status, open]);

  // A small "Need help?" bubble beside the button, once per visit, for a few seconds.
  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem('fpca-assistant-teaser') === '1';
      window.sessionStorage.setItem('fpca-assistant-teaser', '1');
    } catch {
      // Storage can be blocked; the bubble then shows on each page, which is harmless.
    }
    if (seen) return undefined;
    const show = window.setTimeout(() => setTeaser(true), 2500);
    const hide = window.setTimeout(() => setTeaser(false), 10_000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const openAssistant = () => {
    setTeaser(false);
    setOpen(true);
    trackEvent('assistant_opened');
  };

  const send = async (text) => {
    const question = text.trim();
    if (!question || status === 'sending') return;
    if (!chatIdRef.current) chatIdRef.current = Math.random().toString(36).slice(2, 10).padEnd(8, '0');
    const next = [...messages, { role: 'user', content: question }];
    setMessages(next);
    setDraft('');
    setError('');
    setStatus('sending');
    trackEvent('assistant_message_sent');
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.reply) throw new Error(payload.error || 'The assistant could not answer just now. Please try again.');
      setMessages((current) => [...current, { role: 'assistant', content: payload.reply }]);
      setStatus('idle');
    } catch (sendError) {
      setError(sendError.message || 'The assistant could not answer just now. Please try again.');
      setStatus('idle');
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    send(draft);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(draft);
    }
  };

  return (
    <>
      {!open && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-3">
          {teaser && (
            <button
              className="relative rounded-2xl rounded-br-sm border border-white/10 bg-surface-container-high px-4 py-2.5 text-left text-[14px] text-on-surface shadow-[0_10px_30px_rgba(0,0,0,.45)]"
              onClick={openAssistant}
              type="button"
            >
              Hi! Need help? <span className="font-semibold text-white">Ask us</span>
            </button>
          )}
          <button
            aria-label="Chat with the FPCA assistant"
            className="relative grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-[0_10px_30px_rgba(0,0,0,.5)] transition-[transform,background-color] duration-150 hover:scale-105 hover:bg-accent-hover"
            onClick={openAssistant}
            title="Chat with us"
            type="button"
          >
            <BotIcon size={28} />
            <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-background bg-tertiary" />
          </button>
        </div>
      )}

      {open && (
        <section
          aria-label="Website assistant"
          className="fixed inset-x-3 bottom-3 z-[60] flex max-h-[min(640px,calc(100dvh-24px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-container-high shadow-[0_20px_60px_rgba(0,0,0,.6)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[400px]"
          data-clarity-mask="True"
          role="dialog"
        >
          <header className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white"><BotIcon size={22} /></span>
              <div>
              <p className="text-[16px] font-bold text-white">Ask FPCA</p>
              <p className="text-[12px] text-muted">AI assistant · answers about this website</p>
              </div>
            </div>
            <button aria-label="Close the assistant" className="rounded p-2 text-on-surface-variant transition-colors hover:bg-white/5 hover:text-white" onClick={closeAssistant} type="button">
              <CloseIcon size={18} />
            </button>
          </header>

          <div aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4" ref={listRef}>
            <div className="max-w-[88%] self-start rounded-2xl rounded-bl-sm bg-background/70 px-4 py-3 text-[14.5px] leading-relaxed text-on-surface">
              Hi! Ask me about our custom party spectacles, drone docking systems, careers or anything else on this website.
            </div>
            {!messages.length && (
              <div className="flex flex-wrap gap-2">
                {assistantSuggestions.map((suggestion) => (
                  <button className="rounded-full border border-white/15 px-3 py-1.5 text-left text-[13px] text-on-surface-variant transition-colors hover:border-accent hover:text-white" key={suggestion} onClick={() => send(suggestion)} type="button">
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            {messages.map((message, index) => (
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed ${message.role === 'user' ? 'self-end rounded-br-sm bg-accent text-white' : 'self-start rounded-bl-sm bg-background/70 text-on-surface'}`}
                key={`${message.role}-${index}`}
              >
                {message.role === 'assistant' ? <AssistantText text={message.content} /> : message.content}
              </div>
            ))}
            {status === 'sending' && (
              <div className="self-start rounded-2xl rounded-bl-sm bg-background/70 px-4 py-3 text-[14px] text-muted">Thinking…</div>
            )}
            {error && <p className="text-[13.5px] leading-relaxed text-error" role="alert">{error}</p>}
          </div>

          <form className="border-t border-white/[0.07] px-4 pb-3 pt-3" onSubmit={onSubmit}>
            <div className="flex items-end gap-2">
              <label className="sr-only" htmlFor="assistant-input">Your question</label>
              <textarea
                className="field-input max-h-32 min-h-[44px] flex-1 resize-none py-2.5 text-[15px]"
                id="assistant-input"
                maxLength="1500"
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your question…"
                ref={inputRef}
                rows="1"
                value={draft}
              />
              <button aria-label="Send" className="btn btn-primary min-h-[44px] px-3.5 disabled:opacity-60" disabled={!draft.trim() || status === 'sending'} type="submit">
                <SendIcon size={18} />
              </button>
            </div>
            <p className="mt-2 text-[11.5px] leading-snug text-muted">Answers are written by AI and can be wrong. FPCA reads these chats to improve its answers, so please don’t share personal details here. To order, use the order form.</p>
          </form>
        </section>
      )}
    </>
  );
}

function SitePage({ path }) {
  const currentPath = (path ?? window.location.pathname).replace(/\/$/, '');
  const isCareersPage = currentPath === '/career' || currentPath === '/careers';
  const isApplicationPage = currentPath === '/career/apply' || currentPath === '/careers/apply';
  const isDockingServicePage = currentPath === dockingServicePath || currentPath === '/drone-docking-stations';

  if (isApplicationPage) {
    return <CareerApplicationPage />;
  }

  if (isCareersPage) {
    return <CareersPage />;
  }

  if (isDockingServicePage) {
    return <DroneDockingSystemsPage />;
  }

  if (currentPath === spectaclesPath) {
    return <PartySpectaclesPage />;
  }

  if (currentPath === blogPath) {
    return <BlogIndexPage />;
  }

  if (currentPath.startsWith(`${blogPath}/`)) {
    const post = getBlogPost(currentPath.slice(blogPath.length + 1));
    return post ? <BlogPostPage post={post} /> : <BlogIndexPage />;
  }

  const solutionSteps = [
    { Icon: DockIcon, title: 'Autonomous Flight', copy: 'Precision flight control transports and docks the electrical connector at the elevated grid-connected port.' },
    { Icon: BoltIcon, title: 'High-Tension Link', copy: "Optimized power cables deliver grid-level voltage directly to the machine's motor, bypassing the need for storage." },
    { Icon: SyncIcon, title: 'Seamless Integration', copy: 'Compatible with existing electric excavator and tractor architectures, making the transition to FPCA effortless.' },
  ];

  const comparisonRows = [
    { name: 'FPCA Grid Link', highlight: true, efficiency: 95, bar: 'bg-accent', emissions: 'Zero Local', emissionsTone: 'text-tertiary', reliability: 'Max (Continuous)' },
    { name: 'Battery Electric', highlight: false, efficiency: 80, bar: 'bg-muted', emissions: 'Zero Local', emissionsTone: 'text-on-surface-variant', reliability: 'Variable (Charging)' },
    { name: 'Fossil Fuel (Diesel)', highlight: false, efficiency: 35, bar: 'bg-error', emissions: 'High Impact', emissionsTone: 'text-error', reliability: 'High (Refueling)' },
  ];

  const applications = [
    { eyebrow: 'Infrastructure', title: 'Construction', copy: 'Eliminate diesel fumes in urban centers and power high-torque heavy excavators 24/7 without refueling stops.', featured: false },
    { eyebrow: 'Extraction', title: 'Mining', copy: 'Deep-pit operations benefit from reduced ventilation costs as electric machines generate zero heat and exhaust.', featured: false },
    { eyebrow: 'Cultivation', title: 'Agriculture', copy: 'Power heavy tilling and harvesting equipment directly from renewable farm grids, slashing fuel dependency.', featured: true },
  ];

  return (
    <>
      <TopNav activePage="home" ctaHref="#docking-enquiry" ctaLabel="Contact Us" secondaryHref="#solution" secondaryLabel="Learn More" />

      <main className="pt-[72px]">
        {/* Hero */}
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-8 md:pb-20 md:pt-24" id="top" style={{ background: 'radial-gradient(1200px 520px at 70% -10%, rgba(59,108,255,.16), transparent 60%)' }}>
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-1 basis-[520px] flex-col gap-7">
              <p className="eyebrow flex items-center gap-3 text-primary">
                <span className="inline-block h-2 w-2 rounded-full bg-tertiary"></span>
                The Kinetic Blueprint
              </p>
              <h1 className="break-words font-headline text-[44px] leading-none tracking-[-0.02em] sm:text-7xl md:text-[84px]">
                FPCA <em className="not-italic text-primary">TECHNOLOGIES</em>
              </h1>
              <p className="max-w-[54ch] text-xl leading-relaxed text-on-surface-variant md:text-[21px]">
                If there is power nearby, why do you need batteries? Making heavy electric machinery run on electricity 24/7.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <a className="btn btn-primary" href="#solution">
                  Explore Technology
                  <ArrowRight size={16} />
                </a>
                <a className="btn btn-ghost" href="#applications">See Applications</a>
                {/* On phones and computers: most visitors leave before scrolling down to the enquiry form. */}
                <a className="btn btn-ghost" href="#docking-enquiry">
                  Share Your Requirement
                  <ArrowDown size={16} />
                </a>
              </div>
            </div>
            {/* The concept animation plays straight away. Same caption words as before, now shown as
                plain text so it no longer looks like a button. */}
            <DockingVideo
              caption="Autonomous Connector Docking"
              className="min-w-0 flex-1 basis-[480px]"
              poster={heroVideoPoster}
              src={heroVideoSrc}
              srcSmall={heroVideoSrcSmall}
              variant="hero"
            />
          </div>
        </section>

        {/* Problem */}
        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto flex max-w-content flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-1 basis-[460px] flex-col gap-5">
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[52px]">The Battery Bottleneck</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Current industrial electrification faces a critical paradox: Heavy machinery requires immense power, yet massive batteries introduce "Charge Anxiety" and crippling weight.</p>
              <p className="text-lg leading-relaxed text-on-surface-variant">Relying on static charging stations leads to 30% downtime for industrial fleets, stalling productivity and inflating operational overhead.</p>
            </div>
            <div className="grid min-w-0 flex-1 basis-[420px] grid-cols-2 gap-4">
              <div className="card flex min-h-[220px] flex-col justify-between gap-8 p-6 md:min-h-[240px] md:p-8">
                <BatteryIcon className="text-error" size={28} />
                <div className="flex flex-col gap-2">
                  <span className="font-headline text-5xl leading-none md:text-6xl">30%</span>
                  <span className="eyebrow text-muted">Fleet Downtime</span>
                </div>
              </div>
              <div className="card flex min-h-[220px] translate-y-6 flex-col justify-between gap-8 p-6 md:min-h-[240px] md:p-8">
                <TrendIcon className="text-error" size={28} />
                <div className="flex flex-col gap-2">
                  <span className="font-headline text-5xl leading-none md:text-6xl">2x</span>
                  <span className="eyebrow text-muted">Maintenance Cost</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-28" id="solution">
          <div className="mx-auto flex max-w-content flex-col gap-14">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[56px]">Grid Energy. <em className="not-italic text-primary">Autonomous Connector Delivery.</em></h2>
              <p className="text-lg leading-relaxed text-on-surface-variant md:text-xl">The drone transports the electrical connector to an elevated grid-connected docking port and powers down after docking.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {solutionSteps.map(({ Icon: StepIcon, title, copy }, index) => (
                <div className="card relative flex flex-col gap-4 p-8 md:p-9" key={title}>
                  <span className="absolute right-6 top-4 font-headline text-6xl text-white/[0.06]">{String(index + 1).padStart(2, '0')}</span>
                  <StepIcon className="text-primary" size={40} />
                  <h3 className="text-[22px] font-bold">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works in the field */}
        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28" id="how-it-works">
          <div className="mx-auto flex max-w-content flex-col gap-12">
            <div className="flex max-w-3xl flex-col gap-4">
              <Eyebrow>How it works in the field</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.08] md:text-5xl">Grid power that follows the machine</h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">Power comes from an underground grid supply to elevated docking ports. The drone carries the connector to the nearest port.</p>
            </div>
            <figure className="flex flex-col gap-3.5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                <img
                  alt="Concept illustration: a compact farm machine powered from the grid through a raised tether, with a drone switching the connector from Port 1 to Port 2 as the machine moves along the field"
                  className="block h-auto w-full"
                  height="812"
                  loading="lazy"
                  src="/application-agriculture.webp"
                  width="1938"
                />
              </div>
              <figcaption className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="eyebrow shrink-0 text-primary">Agriculture</span>
                <span className="text-[15px] text-on-surface-variant">Compact farm machines run on grid electricity 24/7, with the drone switching ports autonomously as the machine works down the field.</span>
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-3.5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                <img
                  alt="Concept illustration: an electric excavator in a mining pit drawing grid power through a 2 m mast and tether, with the drone moving the connector between three docking ports as the machine advances"
                  className="block h-auto w-full"
                  height="812"
                  loading="lazy"
                  src="/application-construction.webp"
                  width="1938"
                />
              </div>
              <figcaption className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="eyebrow shrink-0 text-primary">Mining</span>
                <span className="text-[15px] text-on-surface-variant">Power that moves with the pit: the same drone relocates the connector from port to port as the electric excavator advances, with no exhaust at the working face.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Drone docking enquiry */}
        <section className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-28" id="docking-enquiry">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-5">
              <Eyebrow tone="tertiary">Custom Drone Docking Systems</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[52px]">Have a drone docking requirement?</h2>
              <p className="max-w-[50ch] text-lg leading-relaxed text-on-surface-variant">We design, build, test and deploy custom drone docking ports tailored to your operating environment and project requirements.</p>
              <DirectContact />
              <DockingVideo className="pt-2" />
            </div>
            <div className="min-w-0 flex-1 basis-[520px]">
              <DockingInquiryForm />
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-y border-white/[0.06] bg-surface-container-low px-5 py-16 sm:px-8 md:py-24" id="benefits">
          <div className="mx-auto grid max-w-content grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div className="flex flex-col gap-3.5"><span className="font-headline text-5xl leading-none text-tertiary md:text-6xl">95%</span><span className="eyebrow leading-relaxed text-muted">Carbon<br />Reduction</span></div>
            <div className="flex flex-col gap-3.5"><span className="font-headline text-5xl leading-none text-primary md:text-6xl">70%</span><span className="eyebrow leading-relaxed text-muted">Fuel Cost<br />Savings</span></div>
            <div className="flex flex-col gap-3.5"><span className="font-headline text-5xl leading-none text-primary md:text-6xl">40%</span><span className="eyebrow leading-relaxed text-muted">Operating<br />Cost Cut</span></div>
            <div className="flex flex-col gap-3.5"><span className="font-headline text-5xl leading-none text-on-surface md:text-6xl">90%+</span><span className="eyebrow leading-relaxed text-muted">Total<br />Efficiency</span></div>
          </div>
        </section>

        {/* Comparison */}
        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <h2 className="text-center font-headline text-4xl leading-[1.08] md:text-5xl">Efficiency Engineering</h2>
            <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
              <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-surface-container-high">
                    <th className="eyebrow px-5 py-4 font-medium text-muted md:px-6">Energy Technology</th>
                    <th className="eyebrow px-5 py-4 font-medium text-muted md:px-6">Efficiency %</th>
                    <th className="eyebrow px-5 py-4 font-medium text-muted md:px-6">Emissions</th>
                    <th className="eyebrow px-5 py-4 font-medium text-muted md:px-6">Reliability</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr className="border-t border-white/[0.07]" key={row.name}>
                      <td className={`px-5 py-5 md:px-6 ${row.highlight ? 'font-bold text-primary' : 'text-on-surface-variant'}`}>{row.name}</td>
                      <td className="px-5 py-5 md:px-6">
                        <div className="flex items-center gap-3">
                          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-bright">
                            <div className={`h-full ${row.bar}`} style={{ width: `${row.efficiency}%` }}></div>
                          </div>
                          <span>{row.efficiency}%</span>
                        </div>
                      </td>
                      <td className={`px-5 py-5 md:px-6 ${row.emissionsTone}`}>{row.emissions}</td>
                      <td className={`px-5 py-5 md:px-6 ${row.highlight ? '' : 'text-on-surface-variant'}`}>{row.reliability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="border-t border-white/[0.06] bg-surface-container-low px-5 py-20 sm:px-8 md:py-28" id="applications">
          <div className="mx-auto flex max-w-content flex-col gap-12">
            <h2 className="font-headline text-4xl leading-[1.06] md:text-[56px]">Universal <em className="not-italic text-primary">Utility</em></h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {applications.map((item) => (
                <article
                  className={`card flex min-h-[300px] flex-col justify-end gap-4 p-8 md:p-9 ${item.featured ? 'border-accent/35 bg-[linear-gradient(180deg,rgba(59,108,255,0.10),rgba(17,20,27,0)_60%),#11141B]' : ''}`}
                  key={item.title}
                >
                  <Eyebrow>{item.eyebrow}</Eyebrow>
                  <h3 className="font-headline text-[34px] leading-[1.1]">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="border-t border-white/[0.06] px-5 py-20 sm:px-8 md:py-28" id="faq">
          <div className="mx-auto flex max-w-content flex-wrap items-start gap-14">
            <div className="flex min-w-0 flex-1 basis-[380px] flex-col gap-5">
              <Eyebrow>Frequently asked questions</Eyebrow>
              <h2 className="font-headline text-4xl leading-[1.06] md:text-[52px]" id="faq-heading">Questions we are asked most</h2>
              <p className="max-w-[46ch] text-lg leading-relaxed text-on-surface-variant">Short, factual answers about the technology, who it is for, and how to work with us.</p>
            </div>
            <div className="card min-w-0 flex-1 basis-[560px] divide-y divide-white/[0.07]">
              {faqItems.map((item) => (
                <details className="group px-6 py-5 md:px-8" key={item.question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-primary transition-transform group-open:rotate-45">
                      <Icon size={16}><path d="M12 5v14M5 12h14" /></Icon>
                    </span>
                  </summary>
                  <p className="pt-4 text-[15px] leading-relaxed text-on-surface-variant">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="border-t border-white/[0.06] px-5 py-24 sm:px-8 md:py-32" id="careers" style={{ background: 'radial-gradient(900px 400px at 50% 100%, rgba(59,108,255,.18), transparent 60%)' }}>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <h2 className="font-headline text-5xl leading-[1.04] md:text-[64px]">Join the Sustainable Revolution</h2>
            <p className="max-w-[48ch] text-lg leading-relaxed text-on-surface-variant md:text-xl">Be at the forefront of the kinetic blueprint for a fossil-free industrial future.</p>
            <div className="pt-3">
              <a className="btn btn-primary min-h-[56px] px-8 text-base" href="/career">Join Our Team</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

// Every page, plus the assistant's chat button.
function App({ path }) {
  return (
    <>
      <SitePage path={path} />
      <AssistantWidget />
    </>
  );
}

export default App;
