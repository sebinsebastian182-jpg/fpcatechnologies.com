// Shared site metadata, structured data and FAQ content.
// Used by the React pages (visible FAQ) and by scripts/build.mjs (pre-rendered <head>).

import { blogPath, blogPosts } from './blog/posts.js';

export const siteUrl = 'https://www.fpcatechnologies.com';
export const companyName = 'FPCA Technologies Private Limited';
export const contactEmail = 'admin@fpcatechnologies.com';
export const contactPhone = '+91 80864 30571';
export const linkedInUrl = 'https://www.linkedin.com/company/flying-power-cables-applications/';
export const logoUrl = `${siteUrl}/fpca-logo.png`;

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park',
  addressLocality: 'Kalamassery, Kochi',
  addressRegion: 'Kerala',
  postalCode: '683503',
  addressCountry: 'IN',
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: companyName,
  alternateName: 'FPCA Technologies',
  url: `${siteUrl}/`,
  logo: logoUrl,
  description:
    'FPCA Technologies is an Indian deep-technology company developing autonomous connector delivery for grid-powered heavy machinery and custom drone docking systems for UAV operators.',
  email: contactEmail,
  telephone: contactPhone,
  sameAs: [linkedInUrl],
  address: postalAddress,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Sales and partnerships',
    email: contactEmail,
    telephone: contactPhone,
    availableLanguage: ['en'],
  },
  image: logoUrl,
  knowsAbout: [
    'Autonomous grid-power connector delivery for heavy machinery',
    'Tethered drone power delivery for electric off-highway machinery',
    'Drone docking station design and integration',
    'UAV autonomy, robotics software and flight-control integration',
    'Electrification of agricultural, construction and mining equipment',
  ],
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: { '@id': `${siteUrl}/#autonomous-connector-delivery` },
      availability: 'https://schema.org/PreOrder',
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'Offer',
      itemOffered: { '@id': `${siteUrl}/drone-docking-systems#service` },
      availability: 'https://schema.org/InStock',
      areaServed: { '@type': 'Country', name: 'India' },
    },
  ],
};

export const connectorDeliverySchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/#autonomous-connector-delivery`,
  name: 'Autonomous Connector Delivery System',
  serviceType: 'Autonomous grid-power connector delivery for heavy machinery',
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: { '@type': 'Country', name: 'India' },
  url: `${siteUrl}/#solution`,
  image: `${siteUrl}/application-agriculture.webp`,
  description:
    'A tethered, drone-based power delivery system for heavy electric machinery. A drone carries an electrical connector from a machine-mounted cable reel to an elevated, grid-connected docking port, then powers down while grid electricity flows through the tether to the machine. The drone relocates the connector to the next port as the machine moves across the site. Stage: prototype development and validation. Primary market: agriculture; future markets: construction and mining.',
  category: 'Industrial power delivery for electric off-highway machinery',
  audience: {
    '@type': 'Audience',
    audienceType: 'Agricultural, construction and mining equipment operators and OEMs',
  },
};

export const dockingServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/drone-docking-systems#service`,
  name: 'Custom Drone Docking System Engineering',
  alternateName: 'Custom Drone Docking System Development',
  serviceType: 'Drone docking station design, development and integration',
  description:
    'Requirement-led engineering of drone docking stations and related docking systems for UAV operators: docking-station design, power or charging integration, alignment and sensing, station controls, drone and autopilot integration, prototyping and testing. Scope is confirmed after a requirement review.',
  url: `${siteUrl}/drone-docking-systems`,
  areaServed: { '@type': 'Country', name: 'India' },
  provider: { '@id': `${siteUrl}/#organization` },
  audience: {
    '@type': 'Audience',
    audienceType: 'UAV manufacturers, drone operators, researchers and industrial teams',
  },
};

export const partySpectaclesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': `${siteUrl}/party-spectacles#product`,
  name: 'Custom name party glasses (party spectacles)',
  description:
    'Party glasses with the customer\'s names or message standing on top of the frame, for Team Bride and weddings, birthdays, Christmas, New Year and office parties. 3D printed in PETG by FPCA Technologies in Kochi and dispatched within 2 days of confirming the order. Adult size, 140 mm wide frame, folding arms on printed bolt hinges. A party prop with no lenses.',
  category: 'Party supplies > Party favours',
  image: [
    `${siteUrl}/shop/party-spectacles-names.webp`,
    `${siteUrl}/shop/party-spectacles-teambride.webp`,
    `${siteUrl}/shop/party-spectacles-xmas.webp`,
    `${siteUrl}/shop/party-spectacles-newyear.webp`,
    `${siteUrl}/shop/party-spectacles-kochi.webp`,
  ],
  brand: { '@type': 'Brand', name: 'FPCA Technologies' },
  manufacturer: { '@id': `${siteUrl}/#organization` },
  material: 'PETG',
  offers: [
    { name: '1 pair', price: 300 },
    { name: 'Pack of 5 pairs, same design', price: 1000 },
    { name: 'Pack of 10 pairs, same design', price: 1700 },
  ].map((offer) => ({
    '@type': 'Offer',
    name: offer.name,
    price: offer.price,
    priceCurrency: 'INR',
    availability: 'https://schema.org/MadeToOrder',
    url: `${siteUrl}/party-spectacles#order`,
    seller: { '@id': `${siteUrl}/#organization` },
  })),
};

// Questions and answers on the party spectacles page (shown on the page and given to search engines).
export const spectacleFaqItems = [
  {
    question: 'How much text fits on top?',
    answer:
      'About 10 letters at full size, with letters 17 mm tall; a heart counts as one letter. Longer text still fits with smaller letters: TEAM BRIDE uses 16 mm letters and MERRY XMAS with a tree uses 13 mm.',
  },
  {
    question: 'How fast do you send them?',
    answer:
      'We dispatch within 2 days of confirming your order. Delivery after that depends on the courier and your location. For large orders we confirm the date with you, so tell us when you need them.',
  },
  {
    question: 'Can a pack have different names?',
    answer:
      'A pack is one design printed 5 or 10 times. For a bridal party, order a pack of TEAM BRIDE and one pair of BRIDE TO BE. A different name on every pair is ₹300 a pair.',
  },
  {
    question: 'What colours can I choose?',
    answer: 'Tell us the colour you would like in the order form. We confirm the colours we have in stock before we print.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Nothing is paid on this website. We call or message you to confirm the design and the total with shipping, then you pay by UPI or bank transfer.',
  },
  {
    question: 'Can I order on WhatsApp?',
    answer: 'Yes. Message us on WhatsApp at +91 80864 30571 with your text, the number of pairs and your delivery address.',
  },
  {
    question: 'Are they real glasses?',
    answer: 'No. They are party props with no lenses and give no eye or sun protection, so do not wear them for driving.',
  },
];

export const spectacleFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${siteUrl}/party-spectacles#faq`,
  mainEntity: spectacleFaqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export const jobPostingSchema = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'UAV Robotics Software Intern',
  description:
    'A three-month, full-time, on-site internship working on UAV autonomy, robotics software, flight-control integration, simulation, sensor integration, laboratory checks, and field testing.',
  datePosted: '2026-07-28',
  employmentType: 'INTERN',
  hiringOrganization: {
    '@type': 'Organization',
    name: companyName,
    sameAs: [siteUrl, linkedInUrl],
    logo: `${siteUrl}/fpca-mark.png`,
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park',
      addressLocality: 'Kalamassery',
      addressRegion: 'Kerala',
      postalCode: '683503',
      addressCountry: 'IN',
    },
  },
  directApply: true,
  url: `${siteUrl}/career`,
  applicationContact: {
    '@type': 'ContactPoint',
    email: contactEmail,
    contactType: 'Recruitment',
  },
};

export const faqItems = [
  {
    question: 'What does FPCA Technologies do?',
    answer:
      'FPCA Technologies Private Limited is a deep-technology company in Kochi, India. We are developing an autonomous connector delivery system that lets heavy electric machinery run directly on grid electricity instead of batteries, and we provide custom engineering of drone docking systems for UAV operators.',
  },
  {
    question: 'How does autonomous connector delivery work?',
    answer:
      'An underground grid supply feeds elevated docking ports placed along the work area. A drone carries the electrical connector from a cable reel mounted on the machine to the nearest port, docks, and powers down. Grid electricity then flows through the tether to the machine. As the machine works across the site, the drone relocates the connector to the next port. The drone does not hover while power is supplied.',
  },
  {
    question: 'Who is it for?',
    answer:
      'Agriculture is our primary market: compact farm machines such as tractors and tilling or harvesting equipment working bounded fields. Construction and mining are the next applications, including electric excavators and loaders on urban sites and in open pits.',
  },
  {
    question: 'Why is it better than diesel power or manual cable handling?',
    answer:
      'Compared with diesel, an electric machine on grid power produces no exhaust at the point of work and avoids refuelling stops and fuel logistics. Compared with a battery, there is no large pack to carry, charge or replace, and the machine is not limited by pack capacity. Compared with a manually handled cable, the connector is delivered and switched between ports autonomously, so an operator does not have to drag, route or reconnect a live cable as the machine moves.',
  },
  {
    question: 'What stage is the technology at?',
    answer:
      'The autonomous connector delivery system is under prototype development and validation. Published performance figures on this site are design targets, not independently verified field results. Measured figures will be published as validation progresses.',
  },
  {
    question: 'Do you build custom drone docking stations for other companies?',
    answer:
      'Yes. We design, build, test and deploy custom drone docking ports for customer aircraft and sites. Depending on the agreed scope this can cover docking-station engineering, power or charging integration, alignment, sensing and telemetry, station controls, drone and autopilot integration, prototyping and testing. Deliverables are confirmed after a requirement review.',
  },
  {
    question: 'How do I request a pilot, demo or quote?',
    answer:
      'Email admin@fpcatechnologies.com or call +91 80864 30571. For drone docking projects you can also use the enquiry form on this page. Tell us your machine or drone type, the site, and your timeline, and we will reply with next steps.',
  },
  {
    question: 'Where are you based?',
    answer:
      'Our office is at the Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503, India. We are incubated at Maker Village, in Kerala Startup Mission\'s integrated startup complex at KINFRA Hi-Tech Park.',
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${siteUrl}/#faq`,
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

// ---------- Blog ----------

export const blogIndexTitle = 'Blog: Open-Pit Mining Power and Electrification | FPCA Technologies';
export const blogIndexDescription =
  'Practical, sourced articles for mine owners and engineers on powering open-pit (opencast) mining machines: diesel costs, electric shovels and excavators, trolley assist, batteries, trailing cables and drones. Plus guides to FPCA’s custom 3D-printed name party glasses.';

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })),
});

// The blog index keeps a mining article's picture as its share image, whichever article is newest.
const blogIndexImagePost = blogPosts.find((post) => post.slug === 'drones-in-mining') || blogPosts[0];
const blogPostUrl = (post) => `${siteUrl}${blogPath}/${post.slug}`;

const blogPostingSchema = (post) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${blogPostUrl(post)}#article`,
  headline: post.title,
  description: post.description,
  image: [`${siteUrl}${post.hero.og}`, `${siteUrl}${post.hero.src}`],
  datePublished: post.datePublished,
  dateModified: post.dateModified,
  author: { '@type': 'Organization', name: companyName, url: `${siteUrl}/` },
  publisher: { '@id': `${siteUrl}/#organization` },
  mainEntityOfPage: blogPostUrl(post),
  isPartOf: { '@id': `${siteUrl}${blogPath}#blog` },
  inLanguage: 'en',
  about: post.topic,
});

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${siteUrl}${blogPath}#blog`,
  name: 'FPCA Technologies Blog',
  description: blogIndexDescription,
  url: `${siteUrl}${blogPath}`,
  publisher: { '@id': `${siteUrl}/#organization` },
  inLanguage: 'en',
  blogPost: blogPosts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: blogPostUrl(post),
    datePublished: post.datePublished,
  })),
};

const blogPages = [
  {
    path: blogPath,
    title: blogIndexTitle,
    description: blogIndexDescription,
    image: `${siteUrl}${blogIndexImagePost.hero.og}`,
    schemas: [
      organizationSchema,
      blogSchema,
      breadcrumbSchema([
        { name: 'Home', url: `${siteUrl}/` },
        { name: 'Blog', url: `${siteUrl}${blogPath}` },
      ]),
    ],
  },
  ...blogPosts.map((post) => ({
    path: `${blogPath}/${post.slug}`,
    title: `${post.seoTitle} | FPCA Technologies`,
    description: post.description,
    image: `${siteUrl}${post.hero.og}`,
    ogType: 'article',
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
    schemas: [
      organizationSchema,
      blogPostingSchema(post),
      breadcrumbSchema([
        { name: 'Home', url: `${siteUrl}/` },
        { name: 'Blog', url: `${siteUrl}${blogPath}` },
        { name: post.title, url: blogPostUrl(post) },
      ]),
    ],
  })),
];

// One entry per pre-rendered route. `path` is the URL path; `alias` routes reuse another page's content.
export const pages = [
  {
    path: '/',
    title: 'FPCA Technologies — Grid power for heavy electric machinery by autonomous connector delivery',
    description:
      'FPCA Technologies develops autonomous connector delivery for grid-powered heavy machinery and custom drone docking systems for customer UAV operations. Based in Kochi, India.',
    schemas: [organizationSchema, connectorDeliverySchema, dockingServiceSchema, faqSchema],
  },
  {
    path: '/drone-docking-systems',
    title: 'Custom Drone Docking Systems | FPCA Technologies',
    description:
      'FPCA Technologies designs and develops custom drone docking stations and docking-system integrations for customer aircraft, missions and operating environments.',
    schemas: [organizationSchema, dockingServiceSchema],
  },
  {
    path: '/drone-docking-stations',
    canonical: '/drone-docking-systems',
    title: 'Custom Drone Docking Systems | FPCA Technologies',
    description:
      'FPCA Technologies designs and develops custom drone docking stations and docking-system integrations for customer aircraft, missions and operating environments.',
    schemas: [organizationSchema, dockingServiceSchema],
  },
  {
    path: '/party-spectacles',
    title: 'Custom Name Party Glasses, 3D Printed in Kochi | FPCA Technologies',
    description:
      'Party glasses with your names or message on top, for Team Bride, birthdays, Christmas and office parties. 3D printed in Kochi, from ₹170 a pair.',
    image: `${siteUrl}/shop/og.jpg`,
    schemas: [organizationSchema, partySpectaclesSchema, spectacleFaqSchema],
  },
  {
    path: '/career',
    title: 'Careers at FPCA Technologies — UAV Robotics Software Intern (Kochi)',
    description:
      'Join FPCA Technologies in Kochi. Current opening: UAV Robotics Software Intern, a 3-month on-site internship in UAV autonomy, robotics software and field testing.',
    schemas: [organizationSchema, jobPostingSchema],
  },
  {
    path: '/careers',
    canonical: '/career',
    title: 'Careers at FPCA Technologies — UAV Robotics Software Intern (Kochi)',
    description:
      'Join FPCA Technologies in Kochi. Current opening: UAV Robotics Software Intern, a 3-month on-site internship in UAV autonomy, robotics software and field testing.',
    schemas: [organizationSchema, jobPostingSchema],
  },
  {
    path: '/career/apply',
    title: 'Apply — UAV Robotics Software Intern | FPCA Technologies',
    description:
      'Application form for the UAV Robotics Software Intern position at FPCA Technologies, Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503.',
    schemas: [organizationSchema, jobPostingSchema],
  },
  {
    path: '/careers/apply',
    canonical: '/career/apply',
    title: 'Apply — UAV Robotics Software Intern | FPCA Technologies',
    description:
      'Application form for the UAV Robotics Software Intern position at FPCA Technologies, Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503.',
    schemas: [organizationSchema, jobPostingSchema],
  },
  ...blogPages,
];
