// What the website assistant knows. Files in /api whose names start with "_" are not served as endpoints.
// Keep this in step with the website: prices here must match the party spectacles page, and anything
// added to the site that visitors may ask about should be added here too. Blog articles and the homepage
// FAQ are read straight from the site's own data, so they stay up to date by themselves.

import { blogPath, blogPosts } from '../src/blog/posts.js';
import { faqItems } from '../src/seo.js';

const siteFacts = `
COMPANY
- FPCA Technologies Private Limited is an Indian deep-technology company in Kochi, Kerala.
- Address shown on the website: Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi, Kerala 683503, India.
- Email: admin@fpcatechnologies.com. Phone: +91 80864 30571. LinkedIn: https://www.linkedin.com/company/flying-power-cables-applications/
- Website pages: home (/), drone docking systems (/drone-docking-systems), party spectacles shop (/party-spectacles), blog (/blog), careers (/career).

MAIN SYSTEM: AUTONOMOUS CONNECTOR DELIVERY (under prototype development)
- A drone carries an electrical connector from a cable reel mounted on a heavy electric machine to an elevated, grid-connected docking port. After docking, the drone powers down while grid electricity flows through the tether to the machine. As the machine works across the site, the drone moves the connector to the next port. The drone does not hover while power is supplied.
- Purpose: let heavy electric machines run directly on grid electricity instead of batteries or diesel.
- Agriculture is the primary target market (compact farm machines such as tractors, tilling and harvesting equipment). Construction and mining are further applications (electric excavators and loaders).
- The technology is under prototype development and validation. Performance figures on the website (for example 95% carbon reduction, 70% fuel cost savings, 40% operating cost cut, 90%+ total efficiency) are design targets and comparative estimates, not independently verified field results.
- To request a pilot, demo or quote: email admin@fpcatechnologies.com, call +91 80864 30571, or use the enquiry form on the homepage (/#docking-enquiry).

DRONE DOCKING SYSTEMS (custom engineering service)
- FPCA designs, builds, tests and deploys custom drone docking ports for customer aircraft and sites. Depending on the agreed scope: docking-station engineering, power or charging integration, alignment and sensing, station controls, drone and autopilot integration, prototyping and testing.
- Projects start from the customer's aircraft, mission, operating environment and required docking functions. Capabilities and deliverables are confirmed after a requirement review; not every feature is available off the shelf.
- Enquiry form: /drone-docking-systems#docking-enquiry

CUSTOM PARTY SPECTACLES, also called custom name party glasses (shop, page /party-spectacles)
- Party spectacles (party glasses) with the customer's names or message standing on top of the frame, for weddings, engagements, birthdays, anniversaries, Christmas, New Year, parties, corporate events and festivals. Example designs: ANU ♥ DEV (names with a heart), TEAM BRIDE, MERRY XMAS with a Christmas tree, HAPPY 2027, HAPPY BDAY, I ♥ KOCHI.
- Prices, before shipping: 1 pair ₹300. Pack of 5 pairs of the same design ₹1,000 (₹200 a pair). Pack of 10 pairs of the same design ₹1,700 (₹170 a pair). Larger orders: several packs or pairs; the order form multiplies (for example 2 pairs = ₹600, 2 packs of 10 = ₹3,400). Up to 20 pairs or packs per order request.
- Shipping is added to every order. FPCA confirms the shipping cost with the customer before payment. Do not quote a shipping cost.
- Dispatch: FPCA dispatches within 2 days of confirming the order. Delivery after that depends on the courier and the customer's location; do not quote a delivery time. For large orders FPCA confirms the date with the customer.
- A pack is one design printed 5 or 10 times. For a bridal party: a pack of TEAM BRIDE plus one pair of BRIDE TO BE. A different name on every pair is ₹300 a pair.
- How to order: send an order request with the form at /party-spectacles#order (text on top, pair or pack, quantity, optional occasion, colour and needed-by date, name, phone, email, delivery address). FPCA then calls or emails to confirm the design, the colour and the total with shipping. Payment is by UPI or bank transfer after that confirmation. Nothing is paid on the website. Customers can also order on WhatsApp: +91 80864 30571 (send the text, number of pairs and delivery address).
- Colours: customers can say which colour they want; FPCA confirms the colours in stock. Examples on the site are shown in gold, red and silver.
- Text: about 10 letters fit across the top at full size (17 mm tall), counting a heart as one. Longer text works with smaller letters. Letter heights: MR & MRS, BDAY GIRL, BDAY BOY, HAPPY 18, ARUN 30, NYE 2027, XMAS 2026 17 mm; HELLO 2027 17 mm; HAPPY 2027, TEAM BRIDE, BRIDE TO BE, HAPPY 50TH, PARTY TIME, TEAM KOCHI 16 mm; HAPPY BDAY, BRIDE SQUAD 15 mm; TEAM GROOM 14 mm; JUST MARRIED, SECRET SANTA, MERRY XMAS with a tree 13 mm. Short words and capital letters read best. Letters, numbers and a heart work best; ask FPCA about other symbols.
- Product: adult size, frame 140 mm wide. 3D printed in PETG, a tough, light plastic, in FPCA's Kochi workshop. The arms fold on printed bolt hinges that screw straight into the arm, with no metal parts; the hinge can be tightened with a coin.
- They are party props with no lenses: no eye or sun protection, not for driving.
- Guide articles: /blog/custom-party-spectacles, /blog/team-bride-glasses-with-names, /blog/birthday-glasses-with-name, /blog/christmas-new-year-party-glasses, /blog/party-glasses-price-guide-india

CAREERS (page /career)
- Current opening: UAV Robotics Software Intern. Internship, 3 months, on-site at Technology Innovation Zone (KTIZ), KINFRA Hi-Tech Park, Kalamassery, Kochi. Focus: UAV autonomy, robotics software, flight control integration, simulation and field testing.
- Apply with the form at /career/apply. Questions: admin@fpcatechnologies.com.
`.trim();

const stripMarks = (text) => text.replace(/\[\^[^\]]+\]/g, '').replace(/\*\*/g, '');

export function siteKnowledge() {
  const blog = blogPosts
    .map((post) => [
      `- "${post.title}" (${blogPath}/${post.slug}): ${post.description}`,
      ...post.summary.map((line) => `  * ${stripMarks(line)}`),
    ].join('\n'))
    .join('\n');
  const faq = faqItems.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join('\n\n');
  return `${siteFacts}\n\nBLOG ARTICLES (summaries)\n${blog}\n\nHOMEPAGE FAQ\n${faq}`;
}
