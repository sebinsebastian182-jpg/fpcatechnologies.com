// Blog articles. Plain data so both the React pages (src/App.jsx) and the build-time pre-render
// (scripts/build.mjs via src/seo.js) can read them.
//
// Text supports three inline marks:
//   **bold**            [link text](/path or https://...)            [^sourceKey]  (citation)
// Citations are numbered in order of first use, and the matching source is listed at the end of
// the article. Every factual figure should carry a citation.

export const blogPath = '/blog';
export const blogAuthor = 'FPCA Technologies';

export const blogPosts = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'team-bride-glasses-with-names',
    title: 'Team Bride and Bride to Be glasses with your names: ideas for Kerala weddings and bachelorette parties',
    seoTitle: 'Team Bride Glasses with Names: Ideas, Sizes and Prices',
    description:
      'TEAM BRIDE, BRIDE TO BE and couple-name party glasses for bachelorette parties, haldi and receptions: text ideas that fit, bride squad sets and prices.',
    topic: 'Party glasses',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    readingMinutes: 5,
    cta: {
      question: 'Planning the bride squad’s glasses?',
      text: 'Tell us the text, how many pairs and your date. We confirm the design and the shipping with you before we print, and dispatch within 2 days of confirming.',
      href: '/party-spectacles#order',
      button: 'Order Now',
    },
    hero: {
      src: '/blog/team-bride-glasses-with-names/hero.webp',
      og: '/blog/team-bride-glasses-with-names/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Gold party glasses with the words TEAM BRIDE standing on top of the frame.',
      caption: 'TEAM BRIDE, shown in gold. Picture of the 3D model by FPCA Technologies.',
    },
    summary: [
      'Name glasses make the bride squad’s group photo your own: TEAM BRIDE for the friends, BRIDE TO BE for the bride, or the couple’s names with a heart.',
      'On our frame, TEAM BRIDE and BRIDE TO BE fit with 16 mm letters, MR & MRS and two short names with 17 mm letters, and JUST MARRIED with 13 mm letters.',
      'A pack is one design: 10 pairs of TEAM BRIDE cost ₹1,700 and one BRIDE TO BE pair ₹300, so 11 pairs come to ₹2,000 plus shipping.',
      'We dispatch within 2 days of confirming your order. For large orders we confirm the date with you.',
    ],
    body: [
      { type: 'p', text: 'Bride-to-be parties, haldi and mehendi nights, engagements and receptions all end in the same place: the group photo. A pair of glasses with TEAM BRIDE standing on top of the frame says whose squad it is in every picture, and it goes home as a keepsake.' },
      { type: 'p', text: 'These parties keep growing in Kerala. Event sites now list Kochi hotels and resorts as venues for bachelorette and bride-to-be parties,[^redcarpet] and wedding-themed "fake wedding" parties, already a hit in north India, have arrived in Kerala too.[^manorama] This guide gives text ideas that fit our frame, shows how to plan the bride squad’s set, and covers prices and timing.' },

      { type: 'h2', id: 'ideas', text: 'Text ideas that fit' },
      { type: 'p', text: 'Our frame is 140 mm wide, sized for adults. At full size the letters are 17 mm tall and about 10 letters fit, counting a heart as one. Longer text still works with smaller letters. We measured these on our own design:' },
      {
        type: 'table',
        caption: 'Wedding texts and the letter height they get',
        head: ['Text on top', 'Letter height', 'Good for'],
        rows: [
          ['MR & MRS', '17 mm', 'The couple, at the reception'],
          ['ANU ♥ DEV (two short names)', '17 mm', 'The couple, or every guest at their table'],
          ['BRIDE TO BE', '16 mm', 'The bride, at the bachelorette party'],
          ['TEAM BRIDE', '16 mm', 'The bride’s friends and sisters'],
          ['BRIDE SQUAD', '15 mm', 'The bride’s friends'],
          ['TEAM GROOM', '14 mm', 'The groom’s side'],
          ['JUST MARRIED', '13 mm', 'The couple, after the wedding'],
        ],
        note: 'Letter heights from our design software, rounded to the nearest millimetre. With two names and a heart, each name sits over one lens, so names of three or four letters get the biggest letters.',
      },
      {
        type: 'ul',
        items: [
          '**Give the bride her own pair.** BRIDE TO BE for her and TEAM BRIDE for everyone else, so she stands out in the photo.',
          '**Use the couple’s names.** ANU ♥ DEV reads clearly in photos, and no other wedding will have the same glasses.',
          '**Keep it short.** Two or three words read best; long phrases need small letters.',
          '**Capital letters read best.** All our examples are in capitals.',
        ],
      },
      {
        type: 'figure',
        src: '/shop/party-spectacles-names.webp',
        width: 1200,
        height: 768,
        alt: 'Gold party glasses with the names ANU and DEV and a heart standing on top of the frame.',
        caption: 'Two short names with a heart, ANU ♥ DEV, shown in gold.',
      },

      { type: 'h2', id: 'plan', text: 'Planning the bride squad’s set' },
      { type: 'p', text: 'A pack is one design printed 5 or 10 times, and that is where the savings are. Mix packs and single pairs to build the set:' },
      {
        type: 'table',
        caption: 'Example sets',
        head: ['Group', 'What to order', 'Price'],
        rows: [
          ['Bride and 5 friends', 'Pack of 5 TEAM BRIDE + 1 pair BRIDE TO BE', '₹1,300 for 6 pairs'],
          ['Bride and 10 friends', 'Pack of 10 TEAM BRIDE + 1 pair BRIDE TO BE', '₹2,000 for 11 pairs'],
          ['Both sides', 'Pack of 10 TEAM BRIDE + pack of 10 TEAM GROOM + 1 pair BRIDE TO BE', '₹3,700 for 21 pairs'],
          ['Every guest at the couple’s table', 'Pack of 10 with the couple’s names', '₹1,700 for 10 pairs'],
        ],
        note: 'Prices before shipping. Shipping is confirmed with you before you pay.',
      },
      { type: 'p', text: 'A different name on every pair, like each bridesmaid’s own name, costs ₹300 a pair, the same as a single pair.' },

      { type: 'h2', id: 'events', text: 'Where they work best' },
      {
        type: 'ul',
        items: [
          '**Bride-to-be or bachelorette party.** The classic set: TEAM BRIDE for the friends, BRIDE TO BE for the bride.',
          '**Haldi and mehendi.** A fun prop for the photos between the rituals.',
          '**Engagement.** The couple’s names with a heart, for the two of them or the whole family.',
          '**Reception photo booth.** A basket of MR & MRS or couple-name glasses next to the backdrop.',
          '**Wedding-themed parties.** Split the friends into TEAM BRIDE and TEAM GROOM.',
        ],
      },

      { type: 'h2', id: 'timing', text: 'When to order' },
      { type: 'p', text: 'We dispatch within 2 days of confirming your order. Delivery after that depends on the courier and where you are, so order once your numbers are fixed and leave a few days of margin. For large orders we confirm the date with you: put your date in the "needed by" box of the [order form](/party-spectacles#order), or send it on WhatsApp to +91 80864 30571.' },

      { type: 'h2', id: 'how', text: 'How they are made' },
      { type: 'p', text: 'We design the front around your text in CAD, so the letters and the frame are one solid piece, and 3D print it in PETG, a tough, light plastic, in our Kochi workshop. The arms fold on printed bolt hinges with no metal parts. They are party props with no lenses, not sunglasses. More on sizes and the making in our [custom party spectacles guide](/blog/custom-party-spectacles).' },

      { type: 'h2', id: 'faq', text: 'Questions' },
      { type: 'h3', text: 'Can every bridesmaid have her own name?' },
      { type: 'p', text: 'Yes. Each different name is ₹300 a pair. Packs (5 for ₹1,000, 10 for ₹1,700) are one design printed 5 or 10 times.' },
      { type: 'h3', text: 'What colours can we have?' },
      { type: 'p', text: 'Tell us the colour you would like, such as gold, white or red. We confirm what we have in stock before we print.' },
      { type: 'h3', text: 'Can we order on WhatsApp?' },
      { type: 'p', text: 'Yes. Message +91 80864 30571 with your text, the number of pairs and your delivery address.' },

      {
        type: 'callout',
        tone: 'fpca',
        title: 'Made in our Kochi workshop',
        paragraphs: [
          'FPCA Technologies is an engineering company in Kochi. We model every front around the customer’s text and print it on our own printer.',
          'See all designs and prices on our [party glasses page](/party-spectacles), or compare other kinds in our [party glasses price guide](/blog/party-glasses-price-guide-india).',
        ],
      },
    ],
    sources: {
      redcarpet: { title: 'Bachelorette party (hen party) venues in Kochi', publisher: 'Red Carpet Events', date: 'accessed December 2026', url: 'https://redcarpetevents.in/kochi/kadavanthra/bachelorette-party/cochin-palace' },
      manorama: { title: 'Dancing without vows: Kerala joins the fake wedding craze', publisher: 'Onmanorama', date: '6 October 2025', url: 'https://www.onmanorama.com/travel/travel-news/2025/10/06/dancing-without-vows-kerala-joins-fake-wedding-craze.html' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'birthday-glasses-with-name',
    title: 'Birthday glasses with your name: text ideas that fit, sizes and prices',
    seoTitle: 'Birthday Glasses with Name: Text Ideas, Sizes and Prices',
    description:
      'Birthday party glasses with the name, age or HAPPY BDAY on top: text ideas that fit, real letter sizes, packs for guests and prices. Made in Kochi.',
    topic: 'Party glasses',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    readingMinutes: 4,
    cta: {
      question: 'Planning a birthday surprise?',
      text: 'Tell us the name or message, how many pairs and the party date. We dispatch within 2 days of confirming your order.',
      href: '/party-spectacles#order',
      button: 'Order Now',
    },
    hero: {
      src: '/blog/birthday-glasses-with-name/hero.webp',
      og: '/blog/birthday-glasses-with-name/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Gold party glasses with the words HAPPY BDAY standing on top of the frame.',
      caption: 'HAPPY BDAY, shown in gold. Picture of the 3D model by FPCA Technologies.',
    },
    summary: [
      'Birthday glasses with the name, the age or HAPPY BDAY standing on top put the birthday person at the centre of every photo.',
      'Short texts get the biggest letters: BDAY GIRL, BDAY BOY, HAPPY 18 and a short name with an age, like ARUN 30, all fit at 17 mm; HAPPY BDAY uses 15 mm.',
      'A popular set: one pair with the name for the birthday person (₹300) and a pack of HAPPY BDAY for the guests (5 for ₹1,000 or 10 for ₹1,700).',
      'We dispatch within 2 days of confirming. For a surprise party, order as soon as the date is set.',
    ],
    body: [
      { type: 'p', text: 'Party hats get forgotten. Glasses with the birthday person’s name on top get worn all evening, end up in every photo and go home as a souvenir. This guide gives text ideas that fit our frame, with real letter sizes, and shows how to plan pairs for the birthday person and the guests.' },

      { type: 'h2', id: 'ideas', text: 'Text ideas, with letter sizes' },
      { type: 'p', text: 'Our frame is 140 mm wide, sized for adults. About 10 letters fit at the full 17 mm height, and longer text gets smaller letters so it still fits. We measured these on our own design:' },
      {
        type: 'table',
        caption: 'Birthday texts and the letter height they get',
        head: ['Text on top', 'Letter height', 'Idea'],
        rows: [
          ['BDAY GIRL', '17 mm', 'For her'],
          ['BDAY BOY', '17 mm', 'For him'],
          ['ARUN 30 (a name and the age)', '17 mm', 'The birthday person’s own pair'],
          ['HAPPY 18', '17 mm', 'Milestone birthdays'],
          ['HAPPY 50TH', '16 mm', 'Milestone birthdays'],
          ['PARTY TIME', '16 mm', 'The guests'],
          ['HAPPY BDAY', '15 mm', 'The guests'],
        ],
        note: 'Letter heights from our design software, rounded to the nearest millimetre. Longer names with an age use smaller letters.',
      },
      {
        type: 'ul',
        items: [
          '**Give the birthday person a different pair.** Their name and age on one pair, HAPPY BDAY on the guests’ pairs.',
          '**Milestones read well as numbers.** HAPPY 18, HAPPY 50TH or a name with the age.',
          '**Keep it short.** Two words, or a name and a number, read best in photos.',
          '**Ask about symbols.** A heart works well; ask us about others.',
        ],
      },

      { type: 'h2', id: 'plan', text: 'Planning pairs for the party' },
      {
        type: 'table',
        caption: 'Example sets',
        head: ['Party', 'What to order', 'Price'],
        rows: [
          ['Small family party', '1 pair with the name + pack of 5 HAPPY BDAY', '₹1,300 for 6 pairs'],
          ['Friends’ party', '1 pair with the name + pack of 10 HAPPY BDAY', '₹2,000 for 11 pairs'],
          ['Big party', '1 pair with the name + 2 packs of 10 HAPPY BDAY', '₹3,700 for 21 pairs'],
        ],
        note: 'Prices before shipping. Shipping is confirmed with you before you pay.',
      },
      { type: 'p', text: 'Want every guest’s own name? That works too, at ₹300 a pair.' },
      {
        type: 'figure',
        src: '/shop/party-spectacles-names.webp',
        width: 1200,
        height: 768,
        alt: 'Gold party glasses with the names ANU and DEV and a heart standing on top of the frame.',
        caption: 'Two names with a heart also work for birthdays of twins or best friends.',
      },

      { type: 'h2', id: 'when', text: 'When to order' },
      { type: 'p', text: 'We dispatch within 2 days of confirming your order; delivery then depends on the courier and your location. For a surprise, order as soon as the date is set, and put the party date in the "needed by" box of the [order form](/party-spectacles#order), or send it on WhatsApp to +91 80864 30571.' },

      { type: 'h2', id: 'details', text: 'Good to know' },
      {
        type: 'ul',
        items: [
          'They are party props with no lenses and give no eye or sun protection.',
          'Adult size: the frame is 140 mm wide.',
          '3D printed in PETG, a tough, light plastic. The arms fold on printed bolt hinges with no metal parts.',
        ],
      },

      {
        type: 'callout',
        tone: 'fpca',
        title: 'Made in our Kochi workshop',
        paragraphs: [
          'Every pair is designed around your text and printed in our Kochi workshop.',
          'See all designs and prices on our [party glasses page](/party-spectacles). Planning a wedding too? See our [Team Bride glasses ideas](/blog/team-bride-glasses-with-names).',
        ],
      },
    ],
    sources: {},
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'christmas-new-year-party-glasses',
    title: 'Christmas and New Year 2027 party glasses for office parties in Kochi',
    seoTitle: 'Christmas and New Year 2027 Party Glasses for Office Teams',
    description:
      'Christmas and New Year 2027 party glasses for office parties: MERRY XMAS, HAPPY 2027 or your team name, team pack prices and when to order.',
    topic: 'Party glasses',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    readingMinutes: 4,
    cta: {
      question: 'Ordering for the team?',
      text: 'Tell us the text, how many pairs and your party date. We dispatch within 2 days of confirming, and confirm the date with you for large orders.',
      href: '/party-spectacles#order',
      button: 'Order Now',
    },
    hero: {
      src: '/blog/christmas-new-year-party-glasses/hero.webp',
      og: '/blog/christmas-new-year-party-glasses/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Two party glasses: a red pair reading MERRY XMAS with a small Christmas tree, and a silver pair reading HAPPY 2027.',
      caption: 'MERRY XMAS with a tree in red, and HAPPY 2027 in silver. Pictures of the 3D models by FPCA Technologies.',
    },
    summary: [
      'Matching glasses with MERRY XMAS, HAPPY 2027 or your team’s name give an office party one shared photo moment.',
      'On our frame, XMAS 2026, NYE 2027 and HELLO 2027 fit with 17 mm letters, HAPPY 2027 with 16 mm, and MERRY XMAS with a Christmas tree with 13 mm.',
      'Team prices, before shipping: ₹1,700 for 10 pairs, ₹4,400 for 25 and ₹8,500 for 50. Each pack is one design.',
      'We dispatch within 2 days of confirming. For big teams we confirm the date with you, so send your party date early.',
    ],
    body: [
      { type: 'p', text: 'Office Christmas and New Year parties are where the team photos happen, and HR guides suggest adding a photo booth to make the celebration memorable.[^keka] Matching glasses with the season’s message, or your team’s name, give everyone something to wear in those photos and take home.' },

      { type: 'h2', id: 'ideas', text: 'Text ideas for the season' },
      {
        type: 'table',
        caption: 'Season texts and the letter height they get',
        head: ['Text on top', 'Letter height', 'When'],
        rows: [
          ['XMAS 2026', '17 mm', 'Christmas party'],
          ['MERRY XMAS with a tree', '13 mm', 'Christmas party'],
          ['SECRET SANTA', '13 mm', 'The gift exchange'],
          ['NYE 2027', '17 mm', 'New Year’s Eve'],
          ['HELLO 2027', '17 mm', 'New Year party'],
          ['HAPPY 2027', '16 mm', 'New Year party'],
          ['TEAM KOCHI (your team or company name)', '16 mm', 'Any team event, all year'],
        ],
        note: 'Letter heights from our design software, rounded to the nearest millimetre. A long team name uses smaller letters.',
      },
      {
        type: 'figure',
        src: '/shop/party-spectacles-kochi.webp',
        width: 1200,
        height: 768,
        alt: 'Gold party glasses reading I, a heart and KOCHI on top of the frame.',
        caption: 'A city or team name works all year. I ♥ KOCHI, shown in gold.',
      },

      { type: 'h2', id: 'prices', text: 'Prices for teams' },
      { type: 'p', text: 'A pack is one design printed 5 or 10 times. Combine packs for your headcount:' },
      {
        type: 'table',
        caption: 'Team prices',
        head: ['Team size', 'What to order', 'Price', 'Per pair'],
        rows: [
          ['10', '1 pack of 10', '₹1,700', '₹170'],
          ['15', '1 pack of 10 + 1 pack of 5', '₹2,700', '₹180'],
          ['25', '2 packs of 10 + 1 pack of 5', '₹4,400', '₹176'],
          ['50', '5 packs of 10', '₹8,500', '₹170'],
          ['100', '10 packs of 10', '₹17,000', '₹170'],
        ],
        note: 'Prices before shipping. Shipping is confirmed with you before you pay.',
      },
      { type: 'p', text: 'Want two designs, like MERRY XMAS for Christmas and HAPPY 2027 for New Year? Order a pack of each.' },

      { type: 'h2', id: 'use', text: 'Ways to use them at the party' },
      {
        type: 'ul',
        items: [
          '**At the welcome desk.** Hand each person a pair as they arrive, so they are in every photo from the start.',
          '**At the photo booth.** Keep a basket of spare pairs next to the backdrop.',
          '**Team colours.** One colour per team or department, if we have the colours in stock; ask us.',
          '**Prizes and Secret Santa.** A pair with a colleague’s name makes a small, personal gift.',
        ],
      },

      { type: 'h2', id: 'when', text: 'When to order' },
      { type: 'p', text: 'We dispatch within 2 days of confirming your order, and delivery then depends on the courier and your location. For big teams we confirm the date with you before you pay, so send your party date early in the "needed by" box of the [order form](/party-spectacles#order), or on WhatsApp to +91 80864 30571.' },

      {
        type: 'callout',
        tone: 'fpca',
        title: 'From an engineering company in Kochi',
        paragraphs: [
          'FPCA Technologies designs and 3D prints parts in Kochi. Each front is modelled around your text, so your team name stands on the frame as one solid piece.',
          'See all designs on our [party glasses page](/party-spectacles), or see [what other party glasses cost](/blog/party-glasses-price-guide-india).',
        ],
      },
    ],
    sources: {
      keka: { title: '10 engaging Christmas celebration ideas in office', publisher: 'Keka', date: 'updated 24 May 2026', url: 'https://www.keka.com/christmas-celebration-ideas-in-office' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'party-glasses-price-guide-india',
    title: 'Party glasses prices in India: paper, LED and custom name glasses compared',
    seoTitle: 'Party Glasses Prices in India: Paper, LED and Name Glasses',
    description:
      'What party glasses cost in India: paper and plastic goggles, LED glasses, name sunglasses and 3D-printed name glasses, compared on price and use.',
    topic: 'Party glasses',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    readingMinutes: 4,
    cta: {
      question: 'Want glasses with your own text?',
      text: 'Our 3D-printed name glasses cost ₹300 a pair, or ₹170 a pair in a pack of 10, plus shipping. We dispatch within 2 days of confirming.',
      href: '/party-spectacles#order',
      button: 'Order Now',
    },
    hero: {
      src: '/blog/party-glasses-price-guide-india/hero.webp',
      og: '/blog/party-glasses-price-guide-india/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Three custom party glasses side by side, reading TEAM BRIDE, HAPPY BDAY and I ♥ KOCHI.',
      caption: 'Custom name glasses by FPCA Technologies. Pictures of the 3D models.',
    },
    summary: [
      'Plain paper and plastic party goggles are the cheapest: suppliers on IndiaMART list them from ₹12 to ₹80 a piece.',
      'LED and glow glasses ranged from about ₹40 to ₹420 a piece in the listings we checked.',
      'Most personalised bride sunglasses we saw on Etsy’s India site were listed from ₹322 to ₹650 a pair, with the name printed on the lens.',
      'Our 3D-printed name glasses cost ₹170 to ₹300 a pair, with the text standing on top of the frame. Choose by what matters most: price per guest, a personal touch or a keepsake.',
    ],
    body: [
      { type: 'p', text: 'Search for party glasses and you will find everything from paper goggles to light-up frames to sunglasses with a name on the lens, at prices from a few rupees to several hundred. We checked listings on Indian marketplaces in December 2026 to compare what each kind costs and what it is good for.' },
      { type: 'p', text: 'Marketplace prices change often, and wholesale listings may need a minimum order, so treat these figures as a rough guide.' },

      { type: 'h2', id: 'compare', text: 'The main kinds of party glasses, compared' },
      {
        type: 'table',
        caption: 'Party glasses in India, December 2026',
        head: ['Kind', 'Prices seen', 'Personalised?', 'Best for'],
        rows: [
          ['Paper and plastic novelty goggles', '₹12 to ₹80 a piece[^honest][^shopper][^indiamart]', 'No', 'Kids’ parties and one-time photo props'],
          ['LED and glow glasses', '₹40 to ₹420 a piece[^shopper][^indiamart][^bigbasket]', 'No', 'Night parties and countdowns'],
          ['Sunglasses with a name on the lens', '₹322 to ₹650 a pair[^etsybridal][^etsywedding]', 'Yes, printed on the lens', 'Bridal parties'],
          ['3D-printed name glasses (ours)', '₹170 to ₹300 a pair', 'Yes, letters stand on top', 'Weddings, birthdays, team events and keepsakes'],
        ],
        note: 'Prices seen on the listed sites in December 2026, before shipping. Wholesale prices may need a minimum order.',
      },

      { type: 'h2', id: 'paper', text: 'Paper and plastic goggles: the cheapest per guest' },
      { type: 'p', text: 'If you need a prop for every child at a big party, generic goggles are hard to beat on price. A wholesale supplier lists plastic birthday party goggles at ₹12 a piece and paper ones at ₹20,[^honest] and fancy plastic goggles are listed at about ₹70.[^shopper] They carry no names and are usually thrown away after the party.' },

      { type: 'h2', id: 'led', text: 'LED and glow glasses: for night parties' },
      { type: 'p', text: 'Light-up glasses suit dance floors and New Year countdowns. In the listings we checked, simple LED goggles started around ₹40,[^shopper] shutter-style LED glasses sold for ₹99 on BigBasket,[^bigbasket] and spiral LED glasses went up to ₹420.[^indiamart] Everyone gets the same design, and they need batteries.' },

      { type: 'h2', id: 'lens', text: 'Sunglasses with a name on the lens' },
      { type: 'p', text: 'Bridal shops sell heart-shaped and pearl sunglasses with a name, BRIDE or TEAM BRIDE printed on the lens. Most we saw on Etsy’s India site were listed from about ₹322 to ₹650 a pair.[^etsybridal][^etsywedding] The text is printed flat on the lens.' },

      { type: 'h2', id: 'printed', text: '3D-printed name glasses: the text stands on top' },
      { type: 'p', text: 'Our glasses carry your text as solid letters standing on top of the frame, up to 17 mm tall, so it shows clearly in group photos. They cost ₹300 a pair, ₹1,000 for 5 or ₹1,700 for 10 of the same design, plus shipping, and we dispatch within 2 days of confirming. They are 3D printed in PETG in Kochi and have no lenses.' },

      { type: 'h2', id: 'choose', text: 'How to choose' },
      {
        type: 'ul',
        items: [
          '**Lowest price per guest:** paper or plastic goggles.',
          '**A night party or countdown:** LED glasses.',
          '**The bride’s name on her sunglasses:** sunglasses with a name on the lens, or name glasses with BRIDE TO BE on top.',
          '**Names, a team or a message that shows in every photo, and a keepsake:** 3D-printed name glasses.',
          '**Mix them:** name glasses for the birthday person or the bride squad, cheaper props for everyone else.',
        ],
      },
      { type: 'p', text: 'Ideas for each occasion: [Team Bride glasses](/blog/team-bride-glasses-with-names), [birthday glasses with a name](/blog/birthday-glasses-with-name) and [Christmas and New Year office party glasses](/blog/christmas-new-year-party-glasses).' },

      {
        type: 'callout',
        tone: 'fpca',
        title: 'About this guide',
        paragraphs: [
          'FPCA Technologies, an engineering company in Kochi, makes the 3D-printed name glasses in this guide. The other prices come from other sellers’ listings.',
          'See designs and prices on our [party glasses page](/party-spectacles).',
        ],
      },
    ],
    sources: {
      honest: { title: 'Birthday party goggles and fancy birthday party goggles (listing)', publisher: 'Honest The Wholesale Hub, IndiaMART', date: 'accessed December 2026', url: 'https://m.indiamart.com/kibix-import-export/fancy-party-goggles.html' },
      shopper: { title: 'Party goggles (listing)', publisher: 'Shopper World, IndiaMART', date: 'accessed December 2026', url: 'https://m.indiamart.com/imanimart/party-goggles.html' },
      indiamart: { title: 'Party glasses (category listings)', publisher: 'IndiaMART', date: 'accessed December 2026', url: 'https://m.indiamart.com/impcat/party-glasses.html' },
      bigbasket: { title: 'Party Propz products', publisher: 'BigBasket', date: 'accessed December 2026', url: 'https://www.bigbasket.com/pb/party-propz/' },
      etsybridal: { title: 'Bridal eyewear', publisher: 'Etsy India', date: 'accessed December 2026', url: 'https://www.etsy.com/in-en/market/bridal_eyewear' },
      etsywedding: { title: 'Bride and groom sunglasses', publisher: 'Etsy India', date: 'accessed December 2026', url: 'https://www.etsy.com/in-en/market/bride_and_groom_sunglasses' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'custom-party-spectacles',
    title: 'Custom party spectacles: ideas for weddings, birthdays and Christmas, and how we make them',
    seoTitle: 'Custom Name Party Spectacles: Ideas and How They Are Made',
    description:
      'Ideas for custom party spectacles with names or a message on top, for weddings, birthdays, Christmas and New Year, how much text fits, and how FPCA 3D prints them in Kochi.',
    topic: 'Custom party spectacles',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    readingMinutes: 4,
    // Call to action in the summary box and at the end: this article leads to the spectacles order form.
    cta: {
      question: 'Want spectacles with your text?',
      text: 'Tell us what to write, how many pairs you need and where to send them. We confirm the design and the shipping with you before we print.',
      href: '/party-spectacles#order',
      button: 'Order Now',
    },
    hero: {
      src: '/blog/custom-party-spectacles/hero.webp',
      og: '/blog/custom-party-spectacles/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Gold party spectacles with the names ANU and DEV and a heart standing on top of the frame.',
      caption: 'A sample wedding design. Picture of the 3D model by FPCA Technologies.',
    },
    summary: [
      'Party spectacles with names or a short message standing on top of the frame make an event photo look like your event, not anyone’s.',
      'Popular ideas: the couple’s names with a heart for a wedding, HAPPY BDAY or the birthday person’s name, MERRY XMAS with a tree, HAPPY 2027 for New Year, or a team or city name.',
      'About 10 letters fit across the top at full size, 17 mm tall. Longer text still works with smaller letters.',
      'We 3D print them in PETG in Kochi. The arms fold on printed bolt hinges, with no metal parts.',
      'Prices: ₹300 for one pair, ₹1,000 for a pack of 5 and ₹1,700 for a pack of 10 of the same design, plus shipping.',
    ],
    body: [
      { type: 'p', text: 'Novelty glasses are a party favourite: everyone puts them on for the group photo. Ours carry your own words. The names, the occasion or a short message stand on top of the frame, so every picture says whose day it was.' },
      { type: 'p', text: 'This guide gives ideas for different occasions, explains how much text fits, and shows how we design and 3D print each pair in our Kochi workshop.' },

      { type: 'h2', id: 'ideas', text: 'Ideas for every occasion' },
      {
        type: 'ul',
        items: [
          '**Weddings and engagements.** The couple’s names with a heart between them, like ANU ♥ DEV. Order a pack for the bridal party or for every guest at the table.',
          '**Birthdays.** HAPPY BDAY, the birthday person’s name, or both on different pairs.',
          '**Christmas.** MERRY XMAS with a small Christmas tree on top.',
          '**New Year.** HAPPY 2027 for the countdown party.',
          '**Anniversaries.** The couple’s names, or the number of years.',
          '**Corporate events and festivals.** Your team, event or city name, like I ♥ KOCHI.',
        ],
      },
      {
        type: 'figure',
        src: '/shop/party-spectacles-xmas.webp',
        width: 900,
        height: 576,
        alt: 'Red party spectacles reading MERRY XMAS with a small Christmas tree on top of the frame.',
        caption: 'MERRY XMAS with a tree, shown in red.',
      },

      { type: 'h2', id: 'text', text: 'How much text fits?' },
      { type: 'p', text: 'The frame is 140 mm wide, sized for adults. At full size the letters are 17 mm tall, and about 10 letters fit across the top, counting a heart as one. Longer text still works: we make the letters smaller so it fits. MERRY XMAS with a tree, for example, uses 13 mm letters.' },
      {
        type: 'table',
        caption: 'Examples from our designs',
        head: ['Text on top', 'Letter height'],
        rows: [
          ['ANU ♥ DEV', '17 mm'],
          ['I ♥ KOCHI', '17 mm'],
          ['HAPPY 2027', '16 mm'],
          ['HAPPY BDAY', '15 mm'],
          ['MERRY XMAS with a tree', '13 mm'],
        ],
        note: 'Letter heights are rounded to the nearest millimetre.',
      },
      { type: 'p', text: 'A few tips for text that reads well in photos:' },
      {
        type: 'ul',
        items: [
          '**Keep it short.** Two short names or two or three words read best from across a room.',
          '**Capital letters read best.** That is how we show the examples on this page.',
          '**Letters, numbers and a heart work best.** Ask us about other symbols, like the Christmas tree.',
        ],
      },
      {
        type: 'figure',
        src: '/shop/party-spectacles-newyear.webp',
        width: 900,
        height: 576,
        alt: 'Silver party spectacles reading HAPPY 2027 on top of the frame.',
        caption: 'HAPPY 2027, shown in silver.',
      },

      { type: 'h2', id: 'how', text: 'How we make them' },
      {
        type: 'ol',
        items: [
          '**We design the front around your text.** The letters are joined to the top of the frame so the whole front is one solid piece.',
          '**We 3D print it in PETG.** PETG is a tough, light plastic. The front prints lying flat, so the letters come out crisp.',
          '**We print the arms and hinge bolts.** Each arm folds on a printed bolt that screws straight into the arm, with no nut, pin or metal part. You can tighten or loosen the hinge with a coin.',
          '**We check and send them.** Each pair is assembled and sent to your address.',
        ],
      },
      { type: 'p', text: 'These are party props, not eyewear. They have no lenses and give no eye or sun protection, so do not wear them for driving.' },

      { type: 'h2', id: 'order', text: 'Prices and how to order' },
      {
        type: 'table',
        caption: 'Prices',
        head: ['Option', 'Price', 'Per pair'],
        rows: [
          ['1 pair', '₹300', '₹300'],
          ['Pack of 5, same design', '₹1,000', '₹200'],
          ['Pack of 10, same design', '₹1,700', '₹170'],
        ],
        note: 'Shipping is added to every order and confirmed with you before you pay.',
      },
      {
        type: 'ol',
        items: [
          '**Send an order request.** Use the [order form](/party-spectacles#order): write the text, choose a pair or a pack, and give your delivery address. Add the date you need them by.',
          '**We confirm with you.** We call or email to confirm the design, the colour and the total with shipping. You pay by UPI or bank transfer.',
          '**We print and ship.** Your spectacles are made in Kochi and sent to you.',
        ],
      },

      { type: 'h2', id: 'fpca', text: 'Why an engineering company makes party spectacles' },
      {
        type: 'callout',
        tone: 'fpca',
        title: 'Made in our Kochi workshop',
        paragraphs: [
          'FPCA Technologies is an engineering company in Kochi. We design parts in CAD and 3D print them for our own prototypes and for clients, and the spectacles are made the same way: each front is modelled around the customer’s text and printed on our own printer.',
          'See all designs and prices on our [party spectacles page](/party-spectacles).',
        ],
      },
    ],
    sources: {},
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'drones-in-mining',
    title: 'Drones in mining: surveys, stockpiles, blasting and the move to drone docks',
    seoTitle: 'Drones in Mining: Surveys, Stockpiles, Blasting and Drone Docks',
    description:
      'What drones do at open-pit (opencast) mines, how accurate drone surveys are, what India’s rules require, and how drone docks fly on a schedule without a pilot on site.',
    topic: 'Drones in mining',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    readingMinutes: 10,
    // Call to action in the summary box and at the end: this article leads to the drone docking form.
    cta: {
      question: 'Need a drone dock for your mine?',
      text: 'Tell us about your site, your drones and what you need to survey or inspect, and we will reply with next steps.',
      href: '/drone-docking-systems#docking-enquiry',
    },
    hero: {
      src: '/blog/drones-in-mining/hero.webp',
      og: '/blog/drones-in-mining/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Illustration of an open-pit mine in cross-section: a drone dock on the pit edge, a drone flying a dashed route over the pit with its camera on a blasted muck pile, survey markers on the benches, a crack in a highwall above a haul truck, and a coal stockpile on the far side.',
      caption: 'What drones do at an open-pit mine. Illustration by FPCA Technologies.',
    },
    summary: [
      'Drones now do many routine jobs at open-pit mines: mapping the pit and dumps, measuring stockpiles, and checking blasts, highwalls and haul roads.',
      'In two published quarry studies, drone stockpile volumes came within 1.1% and 2.6% of the reference measurements, inside the ±3% tolerance both studies used.[^isprs][^frontiers]',
      'In India, mining leases with an annual excavation plan of 1 million tonnes or more, or an area of 50 hectares or more, must submit drone survey images every year.[^mcdr][^ibmsop]',
      'A drone dock keeps a drone on site that recharges itself and flies on a schedule, overseen by a remote pilot. A DJI white paper on two Australian mines cites about 150–200 missions a month from a single dock.[^dronedj]',
      'Docks still face real limits at mines: dust, heat, power and data links at remote sites,[^dronexl][^gruyere] and approval to fly beyond the pilot’s line of sight, for which India plans a certification framework by the end of 2026.[^bvlos]',
    ],
    body: [
      { type: 'p', text: 'An open-pit mine changes shape every day. Benches advance, dumps grow, stockpiles rise and fall, and every blast breaks up a new block of rock. Much of that measuring has traditionally been done by surveyors on foot with GNSS receivers or total stations, often close to highwalls and moving machines.' },
      { type: 'p', text: 'Drones have changed much of that work. This guide explains what drones do at open-pit (opencast) mines, how accurate they are, what Indian rules require, and why some mines are moving from hand-flown drones to drone docks that fly on their own schedule.' },

      { type: 'h2', id: 'uses', text: 'What drones do at an open-pit mine' },
      {
        type: 'ul',
        items: [
          '**Surveys and 3D models.** A drone flies a grid over the pit and takes overlapping photos, which software turns into a 3D surface and a map called an orthomosaic. Mines use them for routine and end-of-month surveys of the pit, benches and dumps.[^gruyere]',
          '**Stockpiles and dumps.** The 3D surface gives the volume of coal, ore or waste in a pile. In 2021, CMPDI, Coal India’s mine planning and design institute, said its new drones would use LiDAR to measure excavation, overburden dumps and coal stocks.[^psuwatch]',
          '**Blasting.** University of Toronto researchers used drones at four open-pit mines and quarries before, during and after blasts: mapping pit walls and blasthole patterns, filming blasts with a high-speed camera, and measuring fragmentation and the shape of the muck pile. At one mine, mapping walls by drone was more than ten times faster than mapping them by hand.[^bamford] In Odisha, Vedanta Aluminium has used an AI-equipped drone from Skylark Drones to clear and watch the 500-metre danger zone around blasts at its Jamkhani coal mine.[^vedanta]',
          '**Inspections.** Highwalls, haul roads and drains can be checked from the air without sending people close to them. At the Gruyere gold mine in Western Australia, a docked drone inspects roads, culverts and drainage after heavy rain.[^gruyere]',
          '**Environment and fires.** Eastern Coalfields, a Coal India subsidiary, has used drone mapping to assess green cover and land reclamation in its Sonepur-Bazari mining area in West Bengal.[^ecl] CMPDI also said a second drone would carry thermal sensors to detect underground coal mine fires.[^psuwatch]',
        ],
      },

      { type: 'h2', id: 'accuracy', text: 'How accurate are drone surveys?' },
      { type: 'p', text: 'Accurate enough for stockpile and progress measurement, if the survey is done properly. Two published studies compared drone volumes with ground methods at quarries:' },
      {
        type: 'table',
        caption: 'Drone and ground measurements of the same stockpile',
        head: ['Study', 'Site', 'Ground method', 'Result'],
        rows: [
          ['Raeva and others, 2016[^isprs]', 'Clay quarry, Bulgaria', 'GNSS survey (RTK)', 'Drone volume 1.1% higher: 12,749 m³ against 12,606 m³'],
          ['Matsimbe and others, 2022[^frontiers]', 'Quarry, Malawi', 'Steel tape, with heights from DGPS', 'Drone 2.6% from the reference volume; tape 1.3%'],
        ],
        note: 'Both studies treated ±3% as the acceptable error. In the Bulgarian study, the drone mapped the whole quarry in under 30 minutes, while GNSS measurements of the quarry took more than five hours.[^isprs]',
      },
      { type: 'p', text: 'Accuracy depends on ground control points (surveyed markers that fix the model in place), camera resolution and photo overlap. The Indian Bureau of Mines sets minimums for all three for lease surveys, as described below.[^ibmsop]' },

      { type: 'h2', id: 'india-rules', text: 'What Indian rules require' },
      { type: 'p', text: 'Two sets of rules matter: mining rules on when a drone survey is needed, and aviation rules on how drones may fly. This is a summary, not legal advice: check the current rules for your site.' },
      {
        type: 'ul',
        items: [
          '**A yearly drone survey for larger leases.** Under the Mineral Conservation and Development (Amendment) Rules, 2021, notified on 3 November 2021, mine plans must be prepared using a combination of DGPS, total station or drone survey, as the Indian Bureau of Mines specifies. Lessees with an annual excavation plan of 1 million tonnes or more, or a lease of 50 hectares or more, must submit drone images every year; others submit high-resolution satellite images.[^mcdr]',
          '**How the survey is done.** The Indian Bureau of Mines’ procedure (March 2023) asks for a survey of the whole lease and 100 metres around it every April or May, with the terrain model and orthomosaic submitted by 1 July. It calls for a camera of at least 20 megapixels, ground resolution finer than 5 cm, at least 80% forward and 70% side overlap, and at least five ground control points per square kilometre (four for leases under one square kilometre), three of them permanent, each with an error of less than 5 cm.[^ibmsop]',
          '**Flying rules.** Flying is governed by the Drone Rules, 2021, amended in 2022 and 2023. Drones are registered with a unique identification number, and remote pilots hold a Remote Pilot Certificate issued by the DGCA. By February 2026, 38,575 drones had been registered and 39,890 certificates issued.[^pibdrone] Nearly 90% of Indian airspace has been declared a green zone for flights up to 400 feet,[^pibdrone] where no flight permission is needed;[^bs2021] flying in a yellow or red zone needs permission first.[^ibmsop]',
          '**Beyond line of sight.** When a dock is operated from a remote control room, its flights are generally beyond the remote pilot’s visual line of sight (BVLOS), which needs special approval: the Gruyere dock in Australia flies under its supplier’s BVLOS approval for the region.[^gruyere] In August 2026, India’s civil aviation minister told a drone industry round table in Andhra Pradesh that the government plans a refined certification framework, enabling BVLOS certification, by the end of 2026.[^bvlos]',
        ],
      },

      { type: 'h2', id: 'docks', text: 'From hand-flown drones to drone docks' },
      { type: 'p', text: 'Many mines start with survey teams flying drones by hand.[^gruyere] A drone dock, also called a drone-in-a-box, changes the routine. The drone lives in a weatherproof box on site.[^heliguy] It takes off on a schedule or on request, flies a pre-planned route, lands back in the box and recharges.[^djispecs][^dronedj] A remote pilot oversees the flights from a control room,[^calidus] and the images can upload automatically to be processed into 3D maps.[^quellaveco]' },
      {
        type: 'figure',
        src: '/blog/drones-in-mining/dock-cycle.webp',
        width: 1600,
        height: 760,
        alt: 'Diagram of a drone dock’s cycle in four steps: the dock opens and the drone takes off on a schedule, flies a planned survey route, lands and charges in the closed dock, and its data is processed into maps, 3D models and volumes.',
        caption: 'One flight cycle of a drone dock. Illustration by FPCA Technologies.',
      },
      { type: 'p', text: 'Docks are already flying at mines in several countries:' },
      {
        type: 'ul',
        items: [
          '**Gudai-Darri and Paddington, Australia.** DJI’s white paper on Rio Tinto’s Gudai-Darri iron ore mine and Norton Gold Fields’ Paddington operation cites about 150–200 missions a month from a single dock, a post-blast survey cut from 1.2 hours to 30 minutes, and up to 94% less data-processing time from marking ground control points automatically.[^dronedj][^dronexl]',
          '**Gruyere, Australia.** At this open-pit gold mine, a docked drone with its own satellite internet link runs pit and run-of-mine (ROM) pad surveys, pit wall mapping and post-blast surveys, with flights scheduled several times a week and pit images taken twice a day, according to its supplier, RocketDNA.[^gruyere]',
          '**Blue Bar pit, Australia.** In 2024, Calidus Resources agreed a three-year contract for a docked drone that provides daily surveys and stockpile volume reports.[^calidus]',
          '**Quellaveco, Peru.** Anglo American’s Quellaveco mine uses a DJI Dock 2 with FlytBase software for scheduled inspections of key infrastructure without pilots on site, according to FlytBase.[^quellaveco]',
          '**India.** Indian mines already use drones for surveys and monitoring. In 2023, Coal India gave drone company Aereo a three-year, $1 million contract to map and survey seven opencast mines of its NCL and SECL subsidiaries, using survey-grade drones and drone pilots.[^aereo] The same year, MCL started a pilot project with a drone, a ground control station and a web portal, VIHANGAM, that streams live video from its Bhubaneswari and Lingraj opencast mines in Odisha,[^mcl] and IIT Roorkee researchers were developing a drone to measure coal and overburden stocks in SECL’s opencast mines.[^iitr] In our searches of news and company reports, we found no public report of a drone dock in regular use at an Indian mine as of December 2026; the projects we found use drones flown by pilots.',
        ],
      },
      {
        type: 'table',
        caption: 'Hand-flown drone or drone dock?',
        head: ['', 'Hand-flown drone', 'Drone dock'],
        rows: [
          ['Who flies it', 'A pilot at the mine', 'The dock, on a schedule or on request, overseen by a remote pilot'],
          ['How often', 'When a pilot and the weather allow', 'As often as needed: about 150–200 missions a month from one dock, according to DJI[^dronedj]'],
          ['What it needs', 'A trained pilot on site', 'A hard-standing area, power, a data link and approval to fly beyond line of sight[^gruyere]'],
          ['Best for', 'Occasional surveys and small sites', 'Frequent, repeated flights at large or remote sites'],
        ],
      },

      { type: 'h2', id: 'limits', text: 'What docks still struggle with' },
      {
        type: 'ul',
        items: [
          '**Dust, heat and wind.** Mines are hard on equipment. DJI rates its original dock for −35 to 50 °C with IP55 protection,[^djispecs] which keeps out most dust but not all of it,[^heliguy] and rates it to land in winds of up to 12 metres per second.[^djispecs] At Gudai-Darri, the dock in DJI’s white paper worked through heat of up to 50 °C, red dust and cyclone-prone weather.[^dronexl]',
          '**Power and data links.** A dock needs mains power, which for DJI’s original dock means 100–240 volts and up to 1,500 watts,[^djispecs] and a reliable data link. The Gruyere dock has its own satellite internet connection.[^gruyere]',
          '**Approvals.** Flying without a pilot on site needs approval to fly beyond line of sight. RocketDNA says a new site arranging its own approvals in Australia can take one to two years.[^gruyere] In India, the framework for BVLOS certification is still being set up.[^bvlos]',
          '**Drones that fit the dock.** Off-the-shelf docks are built for particular drones: DJI’s Dock 3, for example, houses its Matrice 4D series.[^djidock3] A mine that needs a different drone, sensor, power supply or mounting may need a custom dock.',
          '**Data people trust.** The value is in the results, not the flights. Someone has to check the models and volumes, and the results have to feed mine planning and reporting.',
        ],
      },

      { type: 'h2', id: 'start', text: 'How to get started' },
      {
        type: 'ol',
        items: [
          '**Start with the questions you need answered.** Month-end stockpile volumes, the yearly lease survey, blast results or slope checks: each sets how often and how accurately you need to fly.',
          '**Get the survey basics right.** Use enough ground control points and photo overlap. The Indian Bureau of Mines’ procedure is a good minimum even where it does not apply.[^ibmsop]',
          '**Check airspace and permissions.** Look up your site on the DGCA’s airspace map on the Digital Sky platform, and get permission before flying in a yellow or red zone.[^pibdrone][^ibmsop]',
          '**Compare with ground surveys at first.** Run drone and ground surveys side by side until you trust the numbers, as the studies above did.[^isprs][^frontiers]',
          '**Consider a dock once flights become routine.** If the same routes are flown every week, a dock can take over the repetition. Check power, data links, dust, heat and approvals at your site first.',
        ],
      },

      { type: 'h2', id: 'fpca', text: 'Where FPCA fits' },
      {
        type: 'callout',
        tone: 'fpca',
        title: 'Our approach, and its limits',
        paragraphs: [
          'FPCA Technologies designs, builds, tests and deploys custom drone docking ports for customers whose drone, site or mission does not suit an off-the-shelf dock. Each project starts from the customer’s aircraft, mission and site, and can cover the docking station, power and charging, guidance and controls, and integration with the customer’s drone.',
          'These are custom engineering projects, not a standard product, and what is possible depends on the drone and the site. The same docking know-how is at the heart of our main system, in which a drone carries a power connector to an elevated, grid-connected docking port for heavy electric machines. That system is in prototype development.',
          'To discuss a dock for your mine, [share your requirement](/drone-docking-systems#docking-enquiry) or see [our drone docking systems](/drone-docking-systems).',
        ],
      },
      {
        type: 'figure',
        src: '/blog/drones-in-mining/fpca-docking-port.webp',
        width: 1280,
        height: 720,
        alt: 'Frame from FPCA’s concept animation: a drone approaching a mast-mounted docking port with a landing cone, labelled autonomous approach with vision and markers.',
        caption: 'Frame from FPCA’s concept animation of a custom docking port with autonomous approach and grid connection.',
      },
    ],
    sources: {
      isprs: { title: 'Raeva, Filipova and Filipova, Volume computation of a stockpile: a study case comparing GPS and UAV measurements in an open pit quarry', publisher: 'The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XLI-B1', date: '2016', url: 'https://isprs-archives.copernicus.org/articles/XLI-B1/999/2016/isprs-archives-XLI-B1-999-2016.pdf' },
      frontiers: { title: 'Matsimbe and others, Comparative utilization of drone technology vs. traditional methods in open pit stockpile volumetric computation: a case of Njuli quarry, Malawi', publisher: 'Frontiers in Built Environment, volume 8', date: '2022', url: 'https://www.frontiersin.org/journals/built-environment/articles/10.3389/fbuil.2022.1037487/full' },
      mcdr: { title: 'The Mineral Conservation and Development (Amendment) Rules, 2021 notified', publisher: 'Press Information Bureau, Ministry of Mines', date: '10 November 2021', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1770484' },
      ibmsop: { title: 'SOP for drone survey and submission of digital aerial images of mining areas under rule 34A of MCDR, 2017', publisher: 'Indian Bureau of Mines', date: 'March 2023', url: 'https://ibm.gov.in/writereaddata/files/16793849516419617736804Modified_SOP_Ver2_14032023.pdf' },
      dronedj: { title: 'New DJI guide reveals path to automated mining workflows', publisher: 'DroneDJ', date: '1 December 2025', url: 'https://dronedj.com/2025/12/01/dji-dock-drone-mining-guide/' },
      bvlos: { title: 'India plans BVLOS drone certification framework by end of 2026', publisher: 'Unmanned Airspace', date: '19 August 2026', url: 'https://www.unmannedairspace.info/uncategorized/india-plans-bvlos-drone-certification-framework-by-end-of-2026/' },
      psuwatch: { title: 'Coal India to use drones for volumetric measurements', publisher: 'PSU Watch', date: '25 January 2021', url: 'https://psuwatch.com/amp/story/national-news/coal-india-to-use-drones-volumetric-measurements' },
      bamford: { title: 'Bamford, Medinac and Esmaeili, Continuous monitoring and improvement of the blasting process in open pit mines using unmanned aerial vehicle techniques', publisher: 'Remote Sensing, volume 12, article 2801', date: '29 August 2020', url: 'https://doi.org/10.3390/rs12172801' },
      gruyere: { title: 'How Gruyere mine handled growing survey demand and eased surveyor pressure with autonomous drones', publisher: 'RocketDNA (supplier case study)', date: 'undated (accessed December 2026)', url: 'https://www.rocketdna.com/case-studies/how-gruyere-mine-handled-growing-survey-demand-and-eased-surveyor-pressure-with-autonomous-drones' },
      ecl: { title: 'Coal India’s ECL deploys AI drones to monitor green cover in mining areas', publisher: 'Business Standard (PTI)', date: '7 January 2026', url: 'https://www.business-standard.com/industry/news/coal-india-ecl-deploys-ai-drones-assess-green-cover-126010700609_1.html' },
      pibdrone: { title: 'India’s drone ecosystem: from policy to public service transformation', publisher: 'Press Information Bureau (Research Unit)', date: '17 February 2026', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf' },
      bs2021: { title: 'Cleared for take-off: new rules kick in for operating drones in India', publisher: 'Business Standard', date: '26 August 2021', url: 'https://www.business-standard.com/article/economy-policy/cleared-for-take-off-new-rules-kick-in-for-operating-drones-in-india-121082601325_1.html' },
      calidus: { title: 'RocketDNA revolutionizes mining with autonomous drone solution', publisher: 'DroneXL', date: '27 March 2024', url: 'https://dronexl.co/2024/03/27/rocketdna-mining-drone-box-solution' },
      dronexl: { title: 'DJI releases mining automation white paper with Australian case studies showing 60% efficiency gains', publisher: 'DroneXL', date: '18 November 2025', url: 'https://dronexl.co/2025/11/18/dji-releases-mining-automation-white-paper' },
      quellaveco: { title: 'Anglo American deploys drone-in-a-box solution at Quellaveco mine powered by FlytBase', publisher: 'FlytBase', date: '7 May 2025', url: 'https://flytbase.com/blog/anglo-american-deploys-drone-in-a-box-solution-at-quellaveco' },
      mcl: { title: 'Coal India arm MCL introduces drone technology in coal mines', publisher: 'Outlook Business (PTI)', date: '3 February 2023', url: 'https://www.outlookbusiness.com/news/coal-india-arm-mcl-introduces-drone-technology-in-coal-mines-news-259220' },
      iitr: { title: 'IIT Roorkee robotics researchers working on possible deployment of drones in SECL coal mines', publisher: 'Press Information Bureau, Ministry of Coal', date: '8 December 2023', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1984055' },
      djispecs: { title: 'DJI Dock specifications', publisher: 'DJI Enterprise', date: 'accessed December 2026', url: 'https://enterprise.dji.com/dock/specs' },
      heliguy: { title: 'How weatherproof is the DJI Dock?', publisher: 'Heliguy', date: '27 April 2023', url: 'https://www.heliguy.com/blogs/posts/how-weatherproof-is-the-dji-dock/' },
      djidock3: { title: 'Top 9 features of DJI Dock 3', publisher: 'DJI Enterprise', date: '27 February 2025', url: 'https://enterprise-insights.dji.com/blog/top-features-of-dji-dock-3' },
      vedanta: { title: 'Vedanta Aluminium deploys AI drones for mine safety alerts', publisher: 'Construction World', date: '13 February 2025', url: 'https://www.constructionworld.in/latest-construction-technology/vedanta-aluminium-deploys-ai-drones-for-mine-safety-alerts/69021' },
      aereo: { title: 'Coal India to digitize 7 coal mines with Aereo’s drones', publisher: 'India CSR', date: '23 March 2023', url: 'https://indiacsr.in/coal-india-to-digitize-7-coal-mines-with-aereos-drones/' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'open-pit-mining-power-options',
    title: 'Diesel, battery, trolley or cable: four ways to power open-pit mining machines',
    seoTitle: 'Diesel, Battery, Trolley or Cable: Powering Open-Pit Mining Machines',
    description:
      'A practical guide to the four ways of powering excavators, shovels, drills and haul trucks in open-pit (opencast) mines, with real examples from India and around the world.',
    topic: 'Open-pit mining',
    datePublished: '2026-11-02',
    dateModified: '2026-11-02',
    readingMinutes: 10,
    hero: {
      src: '/blog/open-pit-mining-power-options/hero.webp',
      og: '/blog/open-pit-mining-power-options/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Illustration of an open-pit mine in cross-section showing four ways to power machines: a diesel haul truck, an electric shovel fed by a trailing cable, a haul truck under overhead trolley lines on the ramp, and a battery truck at a charger.',
      caption: 'The four ways to power open-pit machines. Illustration by FPCA Technologies.',
    },
    summary: [
      'Diesel still powers most open-pit machines. At the metal mines covered by one industry study, diesel burned by mobile equipment made up about 45% of all final energy use.[^ceec]',
      'Cable-powered electric shovels and excavators have worked in mines for decades. They are the most proven electric option for machines that dig in one area, but the cable limits how they move.',
      'Trolley assist runs haul trucks on overhead power lines up the main ramp. Mines report large diesel savings and faster climbs, but the lines suit ramps that stay in place for years.',
      'Battery haul trucks are moving from trials to the first large fleets. Weight, charging time and grid capacity are the main hurdles.',
      'There is no single winner. Most mines will mix these options by machine type, ramp layout, and the price and source of their electricity.',
    ],
    body: [
      { type: 'p', text: 'Walk around almost any open-pit (opencast) mine and nearly everything that moves runs on diesel: haul trucks, most excavators, dozers, drills and water carts. That is starting to change. Volatile fuel prices, pressure to cut emissions and better electric machines are pushing miners to look at electricity.' },
      { type: 'p', text: 'But "going electric" is not one decision. There are four ways to power open-pit machines, and each suits some machines and mine layouts far better than others. This guide explains each one with real examples from India and abroad, so you can judge what could work at your mine.' },

      { type: 'h2', id: 'why-now', text: 'Why this matters now' },
      { type: 'p', text: 'Diesel for mobile equipment is often a mine’s largest single energy use. A study for the Coalition for Eco-Efficient Comminution (CEEC) of copper, gold, iron ore, nickel and lithium mines found that diesel burned in mobile equipment made up about 45% of their final energy use; the rest was electricity.[^ceec] Diesel is also the main source of direct emissions at many sites. The International Council on Mining and Metals (ICMM) says that typically 30–50% of a mine site’s direct (Scope 1) emissions come from diesel haul trucks.[^icmm] At Rio Tinto’s Pilbara iron ore operations in Australia, diesel makes up about 70% of total carbon emissions.[^rio]' },
      { type: 'p', text: 'Cost and price risk matter as much as emissions. Coal India says the price of industrial diesel at most of its subsidiaries rose by about 54%, from ₹92 a litre in mid-March 2026 to ₹142 a litre on 1 April 2026, and that its diesel consumption in 2025-26 was around 4.19 lakh kilolitres (about 419 million litres).[^cil]' },
      { type: 'p', text: 'Open-pit mining is also where India mines almost all of its coal. In 2024-25, opencast mines produced 1,015.7 million tonnes of the country’s 1,047.5 million tonnes of coal, about 97%.[^moc]' },

      { type: 'h2', id: 'diesel', text: '1. Diesel: flexible and familiar, but costly to run' },
      { type: 'p', text: 'Diesel’s strength is freedom. A diesel machine can go anywhere on the site, refuels in minutes and needs no power lines or cables. Operators, mechanics and dealers everywhere know it.' },
      { type: 'p', text: 'Its weaknesses show up in the running costs:' },
      {
        type: 'ul',
        items: [
          '**Fuel cost and price swings.** Fuel is often the largest single cost of loading and hauling. A 2025 study of an open-pit copper mine in the Democratic Republic of the Congo found that fuel made up 63% of hauling costs and 59% of loading costs.[^mboyo]',
          '**Wasted energy.** A US Department of Energy study of mining put the efficiency of diesel equipment at 45% at best, and closer to 30% for the older machines in use. The rest of the fuel’s energy is lost, mostly as heat.[^doe]',
          '**Exhaust.** The World Health Organization’s cancer agency, IARC, classifies diesel engine exhaust as carcinogenic to humans, with sufficient evidence that it causes lung cancer.[^iarc]',
          '**Engines to maintain.** Engines, fuel systems and exhaust treatment all need regular service and periodic overhauls.',
        ],
      },
      { type: 'p', text: 'For the numbers behind this, see our worked example in [The real cost of diesel in an open-pit mine](/blog/diesel-cost-open-pit-mining).' },

      { type: 'h2', id: 'cable', text: '2. Cable power: the proven electric option for shovels, excavators and drills' },
      { type: 'p', text: 'Electric machines fed by a trailing cable are not new. Large electric rope shovels have dug in open pits for decades. Power comes from the grid to a substation in the pit, then through a heavy, flexible cable that the machine drags behind it as it works.' },
      {
        type: 'ul',
        items: [
          'Komatsu’s 4100XPC rope shovel can be supplied at 6,000, 6,600, 7,200 or 11,000 volts on 50 Hz networks.[^komatsu4100]',
          'Caterpillar’s 6060 electric hydraulic mining shovel has two 1,000 kW motors fed at 6.0, 6.6 or 7.2 kV.[^cat6060]',
          'Liebherr delivered BHP’s first electric excavator, an R 9400 E, to its Yandi iron ore mine in Western Australia in 2024.[^liebherrbhp] Fortescue says each of its cable-powered electric excavators saves around one million litres of diesel a year.[^fortescueexc]',
          'Drills can run on cable too. Sandvik’s DR416iE electric blasthole drill is offered with a 420-metre cable reel.[^sandvik]',
        ],
      },
      { type: 'p', text: 'Indian coal mines use them as well. Coal India buys 20 cubic-metre electric rope shovels through central procurement,[^cileed] and in April 2025 BEML delivered its 21 cubic-metre BRS-21 electric rope shovel to Northern Coalfields’ Nigahi mine.[^bemlshovel]' },
      { type: 'p', text: 'Even so, electric shovels are a small share of the world fleet. They made up about 1.5% of the surface mining machines counted by GlobalData at the end of 2023.[^globaldata2024]' },
      { type: 'p', text: '**The trade-offs.** Cable machines need a medium-voltage network and substations in the pit. Their reach is limited by the cable, moves take planning, and the cable has to be protected from trucks, rock and rough handling. Managing that cable is one of the main day-to-day challenges of this option. We cover it in [Trailing cables in open-pit mines](/blog/trailing-cables-open-pit-mines).' },

      { type: 'h2', id: 'trolley', text: '3. Trolley assist: haul trucks on overhead lines' },
      { type: 'p', text: 'Haul trucks burn the most fuel climbing out of the pit fully loaded. Trolley assist strings overhead power lines along the main ramp. Diesel-electric trucks raise a pantograph, like a tram, and run on grid power while they climb. Off the line, the diesel engine takes over again.' },
      {
        type: 'ul',
        items: [
          'At Kansanshi in Zambia, a loaded truck climbs a 10% grade at about 23 km/h on trolley power, compared with about 11 km/h on diesel. In 2017 the mine said its trucks had burned some 8 million litres of diesel a year climbing out of the pit before trolley assist was installed.[^kansanshi2017]',
          'The mine’s owner, First Quantum, now reports about 14 km of trolley lines and 128 trolley-enabled trucks in Zambia, and up to 90% less diesel on up-ramps.[^fqm2025]',
          'At Copper Mountain in Canada, BC Hydro reported in 2022 that trucks on a new 1 km trolley line could climb at 20 km/h instead of 8 km/h, and that each would displace about 400 litres of diesel an hour while on the line.[^bchydro]',
          'At Boliden’s Aitik mine in Sweden, a 700-metre pilot line doubled truck speed on the ramp from 15 to 30 km/h and cut diesel use by 830 cubic metres a year.[^boliden]',
        ],
      },
      { type: 'p', text: '**The trade-offs.** Trolley lines are fixed infrastructure. They pay off on long ramps that stay in place for years, not on short-lived haul roads. Trucks need electric drives and pantographs, and the mine needs megawatts of grid capacity at the ramp.' },

      { type: 'h2', id: 'battery', text: '4. Battery: from trials to the first fleets' },
      { type: 'p', text: 'Battery machines promise electric power without cables or overhead lines. For open-pit haul trucks, they are moving from trials to the first large orders, with China in the lead:' },
      {
        type: 'ul',
        items: [
          'GlobalData tracked 387 battery-electric surface mining trucks by March 2025, 72% of them in China.[^globaldata2026]',
          'At Huaneng’s Yimin open-pit coal mine in China, 100 autonomous battery trucks began operating in 2025. XCMG, which supplied them, says their batteries can be swapped automatically in under six minutes,[^xcmg] and each truck carries a 568 kWh battery.[^globaldata2026]',
          'Fortescue has agreed a deal worth up to US$2.8 billion with Liebherr for about 360 battery haul trucks, 55 electric excavators and 60 battery dozers by 2030.[^fortescueasx]',
          'In December 2025, two Caterpillar 793 XE battery trucks arrived at BHP’s Jimblebar mine in Australia for a joint trial with Rio Tinto.[^bhpcat]',
          'Hitachi trialled a battery truck at Kansanshi that recharges while driving under the trolley lines. International Mining reports that Hitachi aims to commercialise it in its 2027 financial year.[^hitachi]',
        ],
      },
      { type: 'p', text: 'In India, BEML unveiled a 35-tonne battery-electric dump truck with a 300 kWh battery in April 2026.[^bemlbattery] As of November 2026, we had found no public report of a battery haul truck trial at a Coal India mine.' },
      { type: 'p', text: '**The trade-offs.** Batteries are heavy and need a lot of charging power. A study of Sweden’s Aitik mine estimated that a 2,000 kWh truck battery would weigh about 13 tonnes.[^lindgren] In 2022, Hitachi said today’s battery trucks could run for only 1 to 3 hours between charges, against a full day on a diesel tank.[^emj2022] Charging big fleets also needs a big grid connection: McKinsey estimated that replacing the 27 diesel haul trucks at a sample open-pit iron ore mine, and the loading and auxiliary equipment that works with them, with electric versions would more than double the mine’s electricity demand.[^mckinsey]' },

      { type: 'h2', id: 'compare', text: 'Which option fits which machine?' },
      {
        type: 'table',
        caption: 'How the four options fit open-pit machines today: our assessment, drawing on the examples in this article.',
        head: ['Machine', 'Diesel', 'Cable', 'Trolley assist', 'Battery'],
        rows: [
          ['Rope shovels and large excavators', 'Common (hydraulic excavators)', 'Proven for decades', 'Not used', 'Rare at this size'],
          ['Blasthole drills', 'Common', 'Proven', 'Not used', 'Emerging: battery to move, cable to drill[^epiroc]'],
          ['Haul trucks', 'The default', 'Not practical over long hauls', 'Proven on long, fixed ramps', 'First fleets, mainly in China; trials and large orders in Australia'],
          ['Dozers', 'The default', 'Rare', 'Not used', 'In development; first orders placed[^fortescueasx]'],
        ],
      },

      { type: 'h2', id: 'questions', text: 'Questions to ask before you choose' },
      {
        type: 'ul',
        items: [
          '**How long will this pit, bench or ramp stay in place?** Trolley lines and fixed power networks need years to pay back.',
          '**How much spare grid capacity does the mine have?** Electric fleets need megawatts, and grid upgrades take time.',
          '**What does useful energy cost you?** Compare the cost of a litre of diesel with the cost of the grid power that does the same work. Our [worked example](/blog/diesel-cost-open-pit-mining) shows how.',
          '**Where does your electricity come from?** The CO2 saving depends on how clean your power is.',
          '**Who will manage the cables, and how?** Cable damage and handling strongly affect whether electric shovels pay off. See [our guide to trailing cables](/blog/trailing-cables-open-pit-mines).',
          '**What do equipment makers support in your region?** Service and spare parts matter as much as the machine.',
        ],
      },

      { type: 'h2', id: 'fpca', text: 'Where FPCA fits' },
      {
        type: 'callout',
        tone: 'fpca',
        title: 'Our approach, and its limits',
        paragraphs: [
          'FPCA Technologies is developing a way to run electric machines on grid power without dragging cables across the ground. Elevated, grid-connected docking ports are placed around the work area. A drone makes the connection between a cable reel on the machine and the nearest port, then powers down while grid electricity flows to the machine. As the machine advances, the drone moves the connection to the next port.',
          'It is designed for machines that work within an area, such as excavators, loaders and drills. It is not meant for haul trucks travelling long distances, where trolley assist and batteries fit better. The system is in prototype development, and the performance figures on our website are design targets, not field results.',
        ],
      },
      {
        type: 'figure',
        src: '/application-construction.webp',
        width: 1938,
        height: 812,
        alt: 'FPCA concept illustration: an excavator connected by a raised cable to elevated grid-connected docking ports, with a drone moving the connection to the next port as the machine advances.',
        caption: 'FPCA concept illustration: the drone moves the power connection from port to port as the machine advances.',
      },
    ],
    sources: {
      ceec: { title: 'Mining Energy Consumption 2021', publisher: 'Coalition for Eco-Efficient Comminution (CEEC), report by engeco', date: '2021', url: 'https://www.ceecthefuture.org/resources?task=download&file=publication_file&id=3701' },
      icmm: { title: 'The art of the possible: how collaboration is driving the transformation of large haul truck fleets', publisher: 'International Council on Mining and Metals (ICMM)', date: '5 August 2024', url: 'https://www.icmm.com/en-gb/comment/2024/art-of-the-possible' },
      rio: { title: 'Rio Tinto conducts first renewable diesel trial across Pilbara iron ore operations (exhibit to SEC filing)', publisher: 'Rio Tinto', date: '26 February 2025', url: 'https://www.sec.gov/Archives/edgar/data/863064/000162828025009379/ex17d26pilbaradiesel.htm' },
      cil: { title: 'CIL insulates Indian coal users from increasing input costs', publisher: 'Coal India Limited', date: '10 April 2026', url: 'https://nsearchives.nseindia.com/corporate/COALINDIA_10042026123818_Press_Release.pdf' },
      moc: { title: 'Production of raw coal from opencast and underground mines during the last ten years', publisher: 'Ministry of Coal, Government of India', date: 'accessed November 2026', url: 'https://coal.gov.in/sites/default/files/2021-01/Production-Opencast-and-Under-ground-mines-durin-last-ten-years.pdf' },
      mboyo: { title: 'Mboyo et al., Distribution of operating costs along the value chain of an open-pit copper mine', publisher: 'Applied Sciences (MDPI)', date: '5 February 2025', url: 'https://www.mdpi.com/2076-3417/15/3/1602' },
      doe: { title: 'Mining Industry Energy Bandwidth Study', publisher: 'US Department of Energy', date: 'c. 2007', url: 'https://www.energy.gov/sites/prod/files/2013/11/f4/mining_bandwidth.pdf' },
      iarc: { title: 'IARC: Diesel engine exhaust carcinogenic', publisher: 'International Agency for Research on Cancer (WHO)', date: '12 June 2012', url: 'https://www.iarc.who.int/news-events/iarc-diesel-engine-exhaust-carcinogenic' },
      komatsu4100: { title: '4100XPC electric rope shovel', publisher: 'Komatsu', date: 'accessed November 2026', url: 'https://www.komatsu.com/en-in/products/equipment/electric-rope-shovels/4100xpc' },
      cat6060: { title: '6060 hydraulic mining shovel (electric)', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_US/products/new/equipment/hydraulic-mining-shovels/hydraulic-mining-shovels/131600.html' },
      liebherrbhp: { title: 'BHP’s first electric excavator', publisher: 'Liebherr', date: '22 August 2024', url: 'https://liebherr.com/shared/media/corporate/news/news_2024/08/22/min/liebherr-press-release-bhps-first-electric-excavator.pdf' },
      fortescueexc: { title: 'Fortescue adds another electric excavator, says it is saving a million litres of diesel per unit', publisher: 'RenewEconomy', date: '8 April 2026', url: 'https://reneweconomy.com.au/fortescue-adds-another-electric-excavator-says-it-saving-a-million-litres-of-diesel-per-unit/' },
      sandvik: { title: 'Sandvik electrifies its largest intelligent rotary blasthole drill', publisher: 'Sandvik', date: 'June 2024', url: 'https://www.mining.sandvik/en/news-and-media/news-archive/2024/06/sandvik-electrifies-its-largest-intelligent-rotary-blasthole-drill/' },
      cileed: { title: 'Engineering & Equipment Division', publisher: 'Coal India Limited', date: 'accessed November 2026', url: 'https://www.coalindia.in/departments/eed/' },
      bemlshovel: { title: 'BEML unveils India’s largest indigenously developed rope shovel', publisher: 'BEML Limited', date: '29 April 2025', url: 'https://www.bemlindia.in/wp-content/uploads/2025/04/ropeShovel.pdf' },
      globaldata2024: { title: 'Mining equipment: carrying the load', publisher: 'Mining Technology (GlobalData)', date: '21 August 2024', url: 'https://www.mining-technology.com/features/mining-equipment-carrying-the-load/' },
      kansanshi2017: { title: 'Big, clean, green machines', publisher: 'Mining for Zambia', date: '4 April 2017', url: 'https://miningforzambia.com/big-clean-green-machines/' },
      fqm2025: { title: '2025 Climate Change Report', publisher: 'First Quantum Minerals', date: 'May 2026', url: 'https://www.first-quantum.com/wp-content/uploads/2026/05/2025-climate-change-report.pdf' },
      bchydro: { title: 'Copper Mountain’s powerful first step towards net-zero mining', publisher: 'BC Hydro', date: '15 February 2022', url: 'https://www.bchydro.com/news/conservation/2022/copper-mountain-mine-electrification.html' },
      boliden: { title: 'Climate transport', publisher: 'Boliden', date: 'accessed November 2026', url: 'https://www.boliden.com/news/climate-transport/' },
      globaldata2026: { title: 'Yimin coal mine: what 100 AI-driven electric trucks taught the mining sector', publisher: 'Mining Technology (GlobalData)', date: '2 March 2026', url: 'https://www.mining-technology.com/features/yimin-coal-mine-what-electric-trucks-taught-mining/' },
      xcmg: { title: 'World’s first 100 autonomous all-electric mining trucks begin operations at Huaneng Yimin mine', publisher: 'XCMG via PR Newswire', date: '28 May 2025', url: 'https://www.prnewswire.com/apac/news-releases/worlds-first-100-autonomous-all-electric-mining-trucks-officially-begin-operations-at-huaneng-yimin-mine-302466834.html' },
      fortescueasx: { title: 'ASX release: Fortescue and Liebherr partnership', publisher: 'Fortescue', date: '25 September 2024', url: 'https://announcements.asx.com.au/asxpdf/20240925/pdf/0688bpx8vhhksb.pdf' },
      bhpcat: { title: 'BHP and Rio Tinto welcome first Caterpillar battery-electric haul trucks to the Pilbara', publisher: 'BHP', date: '5 December 2025', url: 'https://www.bhp.com/news/media-centre/releases/2025/12/bhp-and-rio-tinto-welcome-first-caterpillar-battery-electric-haul-trucks-to-the-pilbara' },
      hitachi: { title: 'First Quantum and Hitachi commission battery-electric mining truck at Kansanshi', publisher: 'International Mining', date: '16 April 2026', url: 'https://im-mining.com/2026/04/16/first-quantum-and-hitachi-commission-worlds-first-battery-electric-mining-truck-at-kansanshi-mine-in-zambia/' },
      bemlbattery: { title: 'BEML unveils India’s first indigenous 35-ton electric dump truck', publisher: 'BEML Limited', date: '10 April 2026', url: 'https://www.bemlindia.in/wp-content/uploads/2026/04/pressrelease_100426.pdf' },
      lindgren: { title: 'Lindgren et al., Drive-cycle simulations of battery-electric large haul trucks for open-pit mining with electric roads', publisher: 'Energies (MDPI)', date: '2 July 2022', url: 'https://www.mdpi.com/1996-1073/15/13/4871' },
      emj2022: { title: 'Powering trucks for the long haul', publisher: 'Engineering & Mining Journal (E&MJ), hosted by ABB', date: 'May 2022', url: 'https://library.e.abb.com/public/3b1c7e23e29541219a8307c13c42ffe5/Haul%20Truck%20Power_%20EMJ_May22.pdf' },
      mckinsey: { title: 'Electrifying mines could double their electricity demand', publisher: 'McKinsey & Company', date: '24 April 2023', url: 'https://www.mckinsey.com/industries/metals-and-mining/our-insights/electrifying-mines-could-double-their-electricity-demand' },
      epiroc: { title: 'First-ever battery-electric drill rig showcased', publisher: 'Creamer Media', date: '24 October 2024', url: 'https://newsletter.en.creamermedia.com/article/first-ever-battery-electric-drill-rig-showcased-2024-10-24' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'diesel-cost-open-pit-mining',
    title: 'The real cost of diesel in an open-pit mine, and what grid power could change',
    seoTitle: 'The Real Cost of Diesel in Open-Pit Mining, With a Worked Example',
    description:
      'How much diesel big excavators and haul trucks burn in open-pit (opencast) mines, what it costs in India and abroad in 2026, and a step-by-step comparison with grid power that you can redo with your own numbers.',
    topic: 'Open-pit mining',
    datePublished: '2026-11-02',
    dateModified: '2026-11-02',
    readingMinutes: 9,
    hero: {
      src: '/blog/diesel-cost-open-pit-mining/hero.webp',
      og: '/blog/diesel-cost-open-pit-mining/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Bar chart of the cost of one working hour for a 300-tonne class excavator in India: about ₹21,655 on bulk diesel, ₹15,327 on diesel at the pump price, and ₹6,673 on grid power.',
      caption: 'Worked example from this article: energy cost of one working hour for a 300-tonne class excavator. Chart by FPCA Technologies.',
    },
    summary: [
      'A 300-tonne class excavator burns about 160 litres of diesel an hour, and a 230-tonne haul truck 120 to 200 litres, according to Caterpillar data.[^cathandbook]',
      'Industrial diesel in India became much more expensive in 2026. In June, bulk diesel in Delhi was priced at ₹134.50 a litre, against ₹95.20 at the pump.[^bt]',
      'In our worked example, grid power does the same digging for about 30–45% of the diesel cost per hour, before electricity duty and surcharges, and before counting electric machines, power lines and cables.',
      'On India’s average grid today, switching to grid power saves money but not CO2: emissions are about the same or slightly higher. CO2 savings come as the electricity gets cleaner.',
      'Your result depends on your tariff, working hours and how you handle cables. Use the formula below with your own numbers.',
    ],
    body: [
      { type: 'p', text: 'Fuel is one of the biggest running costs in an open-pit (opencast) mine. Knowing what it costs per hour of digging helps you judge whether electric machines would pay off.' },
      { type: 'p', text: 'This article works it out step by step for one large excavator, with a source or a stated assumption for every figure, and compares it with doing the same work on grid electricity. Change the inputs to match your mine.' },

      { type: 'h2', id: 'fuel-use', text: 'How much diesel do big machines burn?' },
      { type: 'p', text: 'Caterpillar publishes typical fuel use for its mining machines, based on telematics data from machines at work. The table converts its figures to litres per hour. Caterpillar’s low, medium and high figures assume the machine idles 50%, 30% and 10% of the time.[^cathandbook]' },
      {
        type: 'table',
        caption: 'Typical fuel use of Caterpillar mining machines, in litres per hour (converted from US gallons).',
        head: ['Machine', 'Class', 'Low', 'Medium', 'High'],
        rows: [
          ['Cat 777G haul truck', 'about 90 t payload[^cat777]', '45', '59', '73'],
          ['Cat 785 haul truck', 'about 145 t payload[^cat785]', '67', '88', '110'],
          ['Cat 789 haul truck', 'about 190 t payload[^cat789]', '101', '135', '169'],
          ['Cat 793F haul truck', 'about 230 t payload[^cat793]', '121', '159', '196'],
          ['Cat 6030 hydraulic shovel', 'about 300 t operating weight[^cat6030]', '–', '161', '–'],
          ['Cat 6040 hydraulic shovel', 'about 410 t operating weight[^cat6040]', '–', '203', '–'],
        ],
        note: 'For the larger shovels, Caterpillar gives one typical figure, shown in the Medium column.',
      },
      { type: 'p', text: 'Machines also burn fuel while they wait. A 2026 report by the US Lawrence Berkeley National Laboratory cites simulations in which haul trucks queuing at a shovel burned about 0.12 litres a minute, or about 7 litres an hour.[^lbnl]' },

      { type: 'h2', id: 'prices', text: 'What diesel costs in 2026' },
      {
        type: 'ul',
        items: [
          '**India.** Industrial and bulk buyers pay a different price from motorists, and the gap widened sharply this year. Coal India says industrial diesel at most of its subsidiaries rose from ₹92 a litre in mid-March to ₹142 on 1 April 2026.[^cil] In June, diesel cost ₹95.20 a litre at Delhi pumps while bulk sales were priced at ₹134.50, and on 11 June the government told industrial users to buy from bulk sale points rather than pumps.[^bt]',
          '**Australia.** On 30 October 2026, the wholesale (terminal gate) price of diesel in Perth was 258.8 cents a litre including GST.[^aip] Businesses can claim back fuel tax on off-road use: 53.7 cents a litre from August 2026.[^ato]',
          '**South Africa.** In October 2026, the wholesale price of 0.05% sulphur diesel was about R31.95 a litre in Gauteng.[^fiasa]',
        ],
      },
      { type: 'p', text: 'Electricity tariffs change too, but differently. In Chhattisgarh, for example, the state regulator sets the tariff for mines once a year, with a monthly fuel and power purchase adjustment on top.[^cspdcl]' },

      { type: 'h2', id: 'energy', text: 'Where the energy goes' },
      { type: 'p', text: 'A litre of diesel holds about 10 to 11 kWh of energy.[^epa] Only part of it does useful work. A US Department of Energy study of mining cited 45% efficiency for diesel equipment but used 30%, because much of the equipment in use is older.[^doe] A simulation study of large diesel-electric haul trucks assumed the engine and generator turn fuel into electricity at about 40% efficiency.[^lindgren] The rest is lost, mostly as heat.' },
      { type: 'p', text: 'Electric drives waste much less. Under EU rules, most large low-voltage motors must be about 95–97% efficient at full load,[^eumotors] and variable-speed drives are typically 95–97% efficient at full load.[^doevsd] Allowing for cables and transformers on site, we estimate that roughly 85–90% of the electricity bought from the grid ends up as useful work.' },
      {
        type: 'figure',
        src: '/blog/diesel-cost-open-pit-mining/energy-flow.webp',
        width: 1600,
        height: 900,
        alt: 'Chart comparing what happens to 100 units of energy bought. Diesel machine: about 35 units become useful work and about 65 are lost. Grid-powered electric machine: about 89 units become useful work and about 11 are lost.',
        caption: 'Out of every 100 units of energy a mine buys, a diesel machine turns about 35 into useful work and a grid-powered electric machine about 89. These are our estimates from this article’s sources; power-station losses are not included.',
      },
      { type: 'p', text: 'So to replace one litre of diesel, an electric machine needs roughly 3.4 to 4.5 kWh from the grid if the diesel engine is 30 to 40% efficient, and about 5 kWh at 45%. We use 3.9 kWh per litre below: about 10 kWh of energy × 35% engine efficiency ÷ 89% electric efficiency. A simulation study of large haul trucks at Sweden’s Aitik mine found a similar ratio: 229 kWh from an electric road replaced 60 litres of diesel, about 3.8 kWh per litre.[^lindgren]' },

      { type: 'h2', id: 'worked-example', text: 'Worked example: a 300-tonne excavator, diesel or grid power' },
      { type: 'p', text: 'Here is the comparison for a 300-tonne class hydraulic excavator in India. Every input is listed, so you can change any of them.' },
      {
        type: 'table',
        caption: 'Inputs',
        head: ['Input', 'Value', 'Source or note'],
        rows: [
          ['Diesel use', '161 litres an hour', 'Caterpillar 6030 typical figure[^cathandbook]'],
          ['Working hours', '6,000 a year (500 a month)', 'Our assumption: use yours'],
          ['Diesel price', '₹95.20 (pump) or ₹134.50 (bulk) a litre', 'Delhi, June 2026[^bt]'],
          ['Grid energy needed', '630 kWh an hour', '161 litres × 3.9 kWh'],
          ['Power factor', '0.95', 'Our assumption. The tariff bills kVAh, so 630 kWh ≈ 663 kVAh'],
          ['Energy charge', '₹7.80 per kVAh', 'Chhattisgarh tariff for mines, 33 kV supply, from 1 July 2026[^cspdcl]'],
          ['Demand charge', '₹500 per kVA a month, on 1,500 kVA', 'Same tariff. The 1,500 kVA contract demand is our assumption'],
        ],
      },
      {
        type: 'table',
        caption: 'Cost of one working hour',
        head: ['', 'Diesel at ₹95.20', 'Diesel at ₹134.50', 'Grid power'],
        rows: [
          ['Energy', '₹15,327', '₹21,655', '₹5,173'],
          ['Demand charge', '–', '–', '₹1,500'],
          ['**Total per hour**', '**₹15,327**', '**₹21,655**', '**₹6,673**'],
          ['Total per year (6,000 hours)', '₹9.2 crore', '₹13.0 crore', '₹4.0 crore'],
        ],
      },
      { type: 'p', text: 'Two notes on fairness. The diesel prices are Delhi prices including taxes, while the grid cost excludes electricity duty and the monthly fuel and power purchase adjustment. And since 11 June 2026 industrial users have been told to buy at bulk prices, so the pump-price column is a best case for diesel.[^bt]' },
      { type: 'p', text: 'On these assumptions, grid power does an hour of digging for about ₹6,700, against ₹15,300 to ₹21,700 on diesel. That is a saving of about ₹8,700 to ₹15,000 an hour, or ₹5.2 to 9.0 crore a year. Put another way, grid power does the work of one litre of diesel for about ₹41.' },
      { type: 'p', text: 'Is the scale realistic? Fortescue says each of its electric excavators saves around one million litres of diesel a year.[^fortescueexc] Our example machine burns about 970,000 litres a year (161 litres × 6,000 hours).' },
      {
        type: 'callout',
        tone: 'note',
        title: 'What this example leaves out',
        items: [
          'The extra purchase price of an electric machine, if any, and its financing.',
          'Substations, power lines and trailing cables, and the people and downtime needed to handle cables.',
          'Electricity duty, the monthly fuel and power purchase adjustment, taxes and meter charges.',
          'Differences in maintenance, availability and machine life.',
          'Time-of-day pricing. The Chhattisgarh tariff for mines charges 80% of the normal energy rate from 9 am to 5 pm and 120% from 5 pm to 11 pm.[^cspdcl] For round-the-clock work this averages about 98% of the normal rate.',
        ],
      },
      {
        type: 'callout',
        tone: 'formula',
        title: 'Redo it with your own numbers',
        items: [
          'Diesel cost per hour = litres per hour × diesel price',
          'Grid energy per hour (kWh) ≈ litres per hour × 3.9',
          'Grid cost per hour = (kWh ÷ power factor) × energy charge + (demand charge per kVA × billing demand ÷ working hours per month)',
          'Then add the costs this example leaves out, and compare the totals over the machine’s working life.',
        ],
      },

      { type: 'h2', id: 'co2', text: 'What about CO2? The honest answer' },
      { type: 'p', text: 'Burning a litre of diesel releases about 2.7 kg of CO2.[^epa] Our example excavator therefore emits about 430 kg of CO2 an hour.' },
      { type: 'p', text: 'Grid electricity is not free of CO2 either. India’s grid averaged 0.727 tonnes of CO2 per megawatt-hour in 2023-24, according to the Central Electricity Authority.[^cea] At that rate, the 630 kWh the electric machine needs each hour come with about 460 kg of CO2.' },
      { type: 'p', text: '**So on India’s average grid today, moving an excavator from diesel to grid power saves money but not CO2: in our example it emits slightly more, about 460 kg against 430 kg an hour.** In this example, CO2 savings start once the electricity emits less than about 0.69 tonnes of CO2 per MWh, for example with solar or wind supply, or in countries with low-carbon grids.' },
      { type: 'p', text: 'Some benefits do not depend on the grid at all: no diesel exhaust at the working face,[^iarc] less noise and heat, and no engine to service.' },

      { type: 'h2', id: 'hidden-costs', text: 'Diesel costs that are easy to miss' },
      {
        type: 'ul',
        items: [
          '**Price risk.** As 2026 showed, the price a mine pays for diesel can rise by half in a few weeks.[^cil]',
          '**Idling.** Machines burn fuel while they wait, such as trucks queuing at the shovel.[^lbnl]',
          '**Fuel logistics.** Storage tanks, fuel trucks, refuelling time and fuel management all cost money.',
          '**Health and the working environment.** Diesel exhaust causes lung cancer, according to IARC.[^iarc]',
        ],
      },

      { type: 'h2', id: 'always-cheaper', text: 'So is grid power always cheaper?' },
      { type: 'p', text: 'Not automatically. At 2026 diesel prices the energy saving is large, but it has to pay for electric machines, the power network and cable handling. A machine that works few hours a year, or a site far from the grid, may not make the case. A busy excavator in a long-life pit with good grid access is far more likely to.' },
      { type: 'p', text: 'The hardest part is often not the price of electricity but getting it to a machine that moves. That is the cable problem, covered in [Trailing cables in open-pit mines](/blog/trailing-cables-open-pit-mines). For an overview of all the options, see [four ways to power open-pit mining machines](/blog/open-pit-mining-power-options).' },

      { type: 'h2', id: 'fpca', text: 'Where FPCA fits' },
      {
        type: 'callout',
        tone: 'fpca',
        title: 'Our approach, and its limits',
        paragraphs: [
          'FPCA Technologies is developing a way to connect working machines to grid power automatically, keeping the power cable raised between elevated docking ports instead of lying on the ground. The aim is to make savings like those above easier to reach for excavators and other machines that work within an area.',
          'The system is in prototype development, and the performance figures on our website are design targets, not field results.',
        ],
      },
      {
        type: 'figure',
        src: '/blog/diesel-cost-open-pit-mining/fpca-concept.webp',
        width: 848,
        height: 478,
        alt: 'Frame from FPCA’s concept animation: an excavator with a machine-mounted cable reel, connected through a raised cable guide to a docking port fed by an underground supply.',
        caption: 'Frame from FPCA’s concept animation: a machine-mounted reel, a raised cable guide and an elevated docking port.',
      },
    ],
    sources: {
      cat777: { title: '777 off-highway truck', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_GB/products/new/equipment/off-highway-trucks/off-highway-trucks/115560.html' },
      cat785: { title: '785 mining truck', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_US/products/new/equipment/off-highway-trucks/mining-trucks/104480.html' },
      cat789: { title: '789 mining truck', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_ID/products/new/equipment/off-highway-trucks/mining-trucks/116180.html' },
      cat6040: { title: '6040 hydraulic mining shovel', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_US/products/new/equipment/hydraulic-mining-shovels/hydraulic-mining-shovels/131020.html' },
      cathandbook: { title: 'Caterpillar Performance Handbook: fuel consumption tables', publisher: 'Caterpillar (via Wheeler Cat)', date: 'December 2022', url: 'https://wheelercat.com/wp-content/uploads/2023/01/Cat-Performance-Handbook-from-VST-fuel-consumption-2022-12-09T21-20-09.pdf' },
      cat793: { title: '793F mining truck', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_ID/products/new/equipment/off-highway-trucks/mining-trucks/18092621.html' },
      cat6030: { title: '6030 hydraulic mining shovel', publisher: 'Caterpillar', date: 'accessed November 2026', url: 'https://www.cat.com/en_US/products/new/equipment/hydraulic-mining-shovels/hydraulic-mining-shovels/102960.html' },
      lbnl: { title: 'Szum and Breunig, Diesel fuel consumption in prominent US open-pit mines: site-level estimates', publisher: 'Lawrence Berkeley National Laboratory', date: 'January 2026', url: 'https://eta-publications.lbl.gov/sites/default/files/2026-02/diesel_fuel_consumption_in_prominent_u.s_open-pit_mines_site-level_estimates.pdf' },
      cil: { title: 'CIL insulates Indian coal users from increasing input costs', publisher: 'Coal India Limited', date: '10 April 2026', url: 'https://nsearchives.nseindia.com/corporate/COALINDIA_10042026123818_Press_Release.pdf' },
      bt: { title: 'Govt bars bulk purchases of petrol, diesel at pumps; here’s why', publisher: 'Business Today', date: '12 June 2026', url: 'https://www.businesstoday.in/india/story/govt-bars-bulk-purchases-of-petrol-diesel-at-pumps-heres-why-536535-2026-06-12' },
      aip: { title: 'Terminal gate prices', publisher: 'Australian Institute of Petroleum', date: 'price for 30 October 2026, accessed 2 November 2026', url: 'https://www.aip.com.au/pricing/terminal-gate-prices' },
      ato: { title: 'Fuel tax credit rates for business, 1 July 2026 to 30 June 2027', publisher: 'Australian Taxation Office', date: 'accessed November 2026', url: 'https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/incentives-and-concessions/fuel-schemes/fuel-tax-credits-business/rates-business/from-1-july-2026-to-30-june-2027' },
      fiasa: { title: 'Fuel prices: current and past', publisher: 'Fuels Industry Association of South Africa', date: 'October 2026', url: 'https://fuelsindustry.org.za/consumer-information/fuel-prices-current-past/' },
      cspdcl: { title: 'Tariff schedule FY 2026-27', publisher: 'Chhattisgarh State Power Distribution Company (CSPDCL)', date: 'from 1 July 2026', url: 'https://cspdcl.co.in/CSEB/Files/tariff_schedule_fy2627.pdf' },
      epa: { title: 'Emission Factors for Greenhouse Gas Inventories (GHG Emission Factors Hub 2025)', publisher: 'US Environmental Protection Agency', date: 'January 2025', url: 'https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf' },
      doe: { title: 'Mining Industry Energy Bandwidth Study', publisher: 'US Department of Energy', date: 'c. 2007', url: 'https://www.energy.gov/sites/prod/files/2013/11/f4/mining_bandwidth.pdf' },
      lindgren: { title: 'Lindgren et al., Drive-cycle simulations of battery-electric large haul trucks for open-pit mining with electric roads', publisher: 'Energies (MDPI)', date: '2 July 2022', url: 'https://www.mdpi.com/1996-1073/15/13/4871' },
      eumotors: { title: 'Commission Regulation (EU) 2019/1781 on ecodesign requirements for electric motors and variable speed drives (text via LawPlayer)', publisher: 'European Union', date: '2019, as amended', url: 'https://lawplayer.com/eu/act/32019R1781' },
      doevsd: { title: 'Motor Systems Tip Sheet #11: Adjustable speed drive part-load efficiency', publisher: 'US Department of Energy', date: 'November 2012', url: 'https://www.energy.gov/sites/prod/files/2014/04/f15/motor_tip_sheet11.pdf' },
      fortescueexc: { title: 'Fortescue adds another electric excavator, says it is saving a million litres of diesel per unit', publisher: 'RenewEconomy', date: '8 April 2026', url: 'https://reneweconomy.com.au/fortescue-adds-another-electric-excavator-says-it-saving-a-million-litres-of-diesel-per-unit/' },
      cea: { title: 'CO2 Baseline Database for the Indian Power Sector, User Guide version 20.0', publisher: 'Central Electricity Authority, Government of India', date: 'December 2024', url: 'https://cea.nic.in/wp-content/uploads/2021/03/User_Guide_Version_20.0.pdf' },
      iarc: { title: 'IARC: Diesel engine exhaust carcinogenic', publisher: 'International Agency for Research on Cancer (WHO)', date: '12 June 2012', url: 'https://www.iarc.who.int/news-events/iarc-diesel-engine-exhaust-carcinogenic' },
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: 'trailing-cables-open-pit-mines',
    title: 'Trailing cables in open-pit mines: why they cost time and money, and how to manage them better',
    seoTitle: 'Trailing Cables in Open-Pit Mines: Risks, Rules and Best Practices',
    description:
      'Why trailing cables on electric shovels, excavators and drills in open-pit (opencast) mines get damaged, what the safety rules require in India, the US and Western Australia, and 10 practices that cut damage and downtime.',
    topic: 'Open-pit mining',
    datePublished: '2026-11-02',
    dateModified: '2026-11-02',
    readingMinutes: 9,
    hero: {
      src: '/blog/trailing-cables-open-pit-mines/hero.webp',
      og: '/blog/trailing-cables-open-pit-mines/og.jpg',
      width: 1600,
      height: 900,
      alt: 'Illustration of an electric shovel in an open pit fed by a trailing cable from a pit substation, with numbered markers where cables are most often damaged: at haul road crossings, below the highwall, at tight bends near the machine and during manual handling.',
      caption: 'Where trailing cables are most often damaged. Illustration by FPCA Technologies.',
    },
    summary: [
      'Electric shovels and excavators get their power through trailing cables that carry thousands of volts and can weigh about 15 kg a metre.[^qld]',
      'Falling rock and machines running over cables cause more than half of surface mining cable failures, according to cable maker Prysmian.[^prysmian]',
      'Most trailing-cable injuries in a large US study happened while people were handling cables, and the fatal cases described here involved work on equipment that had not been isolated and locked out.',
      'Planning routes and crossings, mechanising handling, tracking every cable and strict lockout reduce damage, downtime and risk.',
    ],
    body: [
      { type: 'p', text: 'Electric shovels and excavators are the most proven way to run big open-pit machines on electricity. Their weak point is the cable that feeds them. A damaged trailing cable stops one of the most productive machines in the pit, and a damaged live cable can kill.' },
      { type: 'p', text: 'This guide explains how trailing cables are used in open-pit (opencast) mines, what goes wrong, what the rules require and which practices reduce damage and downtime, whatever equipment you run.' },

      { type: 'h2', id: 'what-is', text: 'What is a trailing cable?' },
      { type: 'p', text: 'A trailing cable is the power cable of a mobile electric machine, such as an electric shovel, excavator or dragline.[^qld][^wa] It is made to move with the machine, so the machine can change position without being disconnected from its power supply.[^wa] Because it runs along the ground to the machine, it is exposed to falling rock, passing vehicles and rough handling.[^prysmian][^usbm]' },

      { type: 'h2', id: 'how-it-works', text: 'How a trailing cable feeds an open-pit machine' },
      { type: 'p', text: 'Power reaches the pit through a medium-voltage network and is fed from transportable substations, such as the 66/11 kV transportable substation at an open-cut coal mine in New South Wales described in a 2025 safety alert.[^nswalert] From there, a heavy, flexible trailing cable runs to the machine.' },
      {
        type: 'ul',
        items: [
          '**Voltage.** Large machines run at medium voltage. Komatsu’s 4100XPC rope shovel, for example, can be supplied at 6,000, 6,600, 7,200 or 11,000 volts on 50 Hz networks.[^komatsu4100]',
          '**Cable types.** In North America, Type SHD-GC cable is made for shovels, draglines and drills. It has shielded power conductors, two ground wires and a ground-check conductor that lets the protection detect a broken earth.[^southwire] Australian surface mines use cables made to AS/NZS 2802, such as Type 409 for draglines, drills and face shovels.[^tratos] In India, IS 14494 covers elastomer-insulated flexible cables for use in mines.[^bis]',
          '**Weight.** One metre of 11 kV Type 409 cable weighs about 15 kg,[^qld] so a few hundred metres weigh several tonnes. It cannot be moved safely by hand.',
        ],
      },

      { type: 'h2', id: 'costs', text: 'Why trailing cables cost time and money' },
      { type: 'p', text: 'Cable makers and safety studies point to the same few causes of damage:' },
      {
        type: 'ul',
        items: [
          '**Falling rock and run-overs.** Prysmian says falling rock and run-overs cause more than half of all surface mining cable failures.[^prysmian] A US Bureau of Mines survey of surface mines also found cables run over by mobile equipment and cut by rock among the most common causes.[^usbm]',
          '**Rough handling.** The same survey found many cables damaged while being moved or transported.[^usbm]',
          '**Overloading on reels.** Cable wound on a reel cannot shed heat as well, so its current rating must be reduced: in Prysmian’s guidance, to 85% with one layer on the reel and 35% with four.[^prysmian]',
          '**Too much tension and poor splices.** Cable maker AmerCable lists excessive tension and poor temporary splices among the main causes of failure.[^amercable]',
        ],
      },
      { type: 'p', text: 'The bigger cost is usually downtime, not the cable. Prysmian says the cost of cable-related downtime often exceeds the cost of the cable itself, and that its recommended practices can cut downtime by up to 50%.[^prysmian] These are a manufacturer’s estimates. The best way to know your own numbers is to record every failure and its cause.' },
      { type: 'p', text: 'Moving the machine adds more. Relocating a shovel costs production time,[^ualberta] and its cable has to be moved, rerouted and protected each time.' },

      { type: 'h2', id: 'safety', text: 'The safety risks' },
      { type: 'p', text: 'Trailing cables carry enough energy to kill, and they lie where people and machines work.' },
      {
        type: 'ul',
        items: [
          'A study of electrical injuries in US mining from 2000 to 2009 counted 865 injuries, 39 of them fatal. Trailing cables were involved in about 9% of the injuries where the equipment was identified, mostly in underground coal mines, and 71% of those trailing-cable injuries happened while workers were handling the cable. Two deaths occurred when machines struck a trailing cable and their frames became energised.[^homce]',
          'In 2020, at a US surface sand mine, a bulldozer damaged a trailing cable. After the cable was spliced, the mine superintendent was electrocuted in a 4,160-volt electrical enclosure that had not been locked out.[^msha]',
          'In 2018, at a surface coal mine in West Virginia, a highwall miner operator who had been repairing the machine’s 7,200-volt trailing cable was electrocuted inside its on-board high-voltage transformer enclosure. A foreman at a substation about 1.5 miles away was switching the power on and off at his request by text message, and the switch was not locked or tagged out.[^wv]',
          'In India, electricity caused 29 of the 528 fatal accidents in coal mines from 2013 to 2022, according to the Directorate General of Mines Safety (DGMS).[^dgms]',
        ],
      },
      { type: 'p', text: 'The lessons are consistent. Both deaths described above involved work on cable-fed equipment that had not been isolated, locked out and tested, and in the US study two people died when machines struck a cable and their frames became energised.' },

      { type: 'h2', id: 'rules', text: 'What the rules require' },
      { type: 'p', text: 'Rules differ by country but cover the same ground. This is a summary, not legal advice: check the current rules that apply to your mine.' },
      {
        type: 'ul',
        items: [
          '**United States.** Federal rules for surface mines (30 CFR Part 77, Subpart G) require short-circuit protection by automatic circuit breakers, marked disconnecting devices that show visibly when the power is off, well-made splices, protection of trailing cables from damage by mobile equipment, no making or breaking of connections under load, and rubber gloves when handling energised medium- and high-voltage trailing cables.[^cfr]',
          '**Western Australia.** Trailing and reeling cables must meet AS/NZS 2802 and include a pilot core that cuts off the power if the earth circuit breaks. Earth-continuity protection must be tested routinely: the regulator’s guidance says every three months at surface operations, and every month at quarries, dredges and underground mines.[^wa] Cable repairs and testing follow AS/NZS 1747.[^as1747]',
          '**India.** Electrical installations in mines come under the Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations, 2023, which have a chapter of additional requirements for mines.[^cea] Flexible mining cables are covered by IS 14494, which is under compulsory BIS certification.[^bis]',
        ],
      },

      { type: 'h2', id: 'practices', text: '10 practices that cut cable damage and downtime' },
      {
        type: 'ol',
        items: [
          '**Identify every cable.** Give each cable, plug and outlet a unique ID, and keep its test and repair history.[^qld] Record every failure and its cause.[^prysmian]',
          '**Plan the route before the move.** Keep cables away from blasting areas and from rockfall below highwalls.[^prysmian]',
          '**Never let traffic drive over a cable.** Bury cables at road crossings or use arched cable bridges, and mark cable routes clearly.[^prysmian][^wa]',
          '**Mechanise handling.** Use machine-mounted reels, cable reel trucks or cable handlers instead of pulling cable by hand. One maker’s machine-mounted reel holds 300 metres of cable rated up to 15 kV.[^conductix] The US survey found that strains, sprains, slips, falls and being struck by cable were by far the most common cable-handling accidents.[^usbm]',
          '**Pull gently.** Move cable in several short loops rather than one long drag, limit tension and respect the minimum bending radius.[^prysmian][^amercable]',
          '**Derate cable on reels.** Reduce the current rating for each layer of cable wound on a reel.[^prysmian]',
          '**Monitor the earth.** Use earth-continuity (ground-check) and earth-leakage protection, and test that it trips.[^littelfuse][^wa]',
          '**Inspect and test routinely.** Have machine operators inspect cables visually in place as a routine, inspect and test cables, earths and protection after every relocation, and audit the system regularly.[^qld]',
          '**Repair to the standard.** Only competent people should repair and test cables (in Australia, to AS/NZS 1747), and splices must be mechanically strong, well insulated and sealed.[^qld][^as1747][^cfr] In the 2020 US accident above, none of the people involved were certified electricians.[^msha]',
          '**Lock out, tag out and test before touching.** Isolate at the source, lock and tag it, then prove dead every conductor you could touch, including the line side of switches inside enclosures, and earth high-voltage conductors before work begins, as your high-voltage procedures require. The accidents above show why.[^msha][^wv]',
        ],
      },

      { type: 'h2', id: 'future', text: 'Where cable handling is heading' },
      { type: 'p', text: 'The trend is to take people out of cable handling, with machine-mounted reels, remote-controlled cable handlers and better monitoring. Some mines also power shovels from a mobile generator during long moves: in 2017, Teck’s Elk Valley coal mines in Canada did this for rope shovels moving between pits.[^mtu]' },
      { type: 'p', text: 'For a wider view of how open-pit machines can be powered, see [four ways to power open-pit mining machines](/blog/open-pit-mining-power-options). For the cost case, see [the real cost of diesel in an open-pit mine](/blog/diesel-cost-open-pit-mining).' },

      { type: 'h2', id: 'fpca', text: 'Where FPCA fits' },
      {
        type: 'callout',
        tone: 'fpca',
        title: 'Our approach, and its limits',
        paragraphs: [
          'FPCA Technologies is developing a system that keeps the power cable raised between elevated, grid-connected docking ports instead of lying across the pit floor. A drone moves the connection to the next port as the machine advances, so nobody has to drag or reconnect a cable by hand.',
          'The system is in prototype development. It does not replace the rules and practices above, and the performance figures on our website are design targets, not field results.',
        ],
      },
      {
        type: 'figure',
        src: '/blog/trailing-cables-open-pit-mines/fpca-concept.webp',
        width: 848,
        height: 478,
        alt: 'Frame from FPCA’s concept animation: a tractor working on grid power through a raised tether guided clear of the machine and the ground, with a cable reel on the machine.',
        caption: 'Frame from FPCA’s concept animation: a raised guide keeps the tether clear of the machine and the ground.',
      },
    ],
    sources: {
      qld: { title: 'Mines Safety Bulletin No. 6: Handling and management of surface trailing cables', publisher: 'Queensland Department of Mines and Energy (now Resources Safety & Health Queensland)', date: '19 April 2000', url: 'https://www.rshq.qld.gov.au/safety-notices/mines/handling-and-management-of-surface-trailing-cables' },
      prysmian: { title: 'Surface Mining Cable Care & Maintenance', publisher: 'Prysmian North America', date: 'undated (published online April 2025)', url: 'https://na.prysmian.com/sites/na.prysmian.com/files/2025-04/SPL-MIN-0002-0924_Surface%20Mining%20Cable%20Care%20&%20Maintenance%20Guide.pdf' },
      nswalert: { title: 'Safety Alert SA25-04: Electric shock from 11 kV ethylene propylene rubber insulated cable', publisher: 'NSW Resources Regulator', date: 'September 2025', url: 'https://www.resources.nsw.gov.au/sites/default/files/2025-09/safety-alert-sa-25-04-electric-shock-from-11kv-ethylene-propylene-rubber-insulated-cable.pdf' },
      komatsu4100: { title: '4100XPC AC electric rope shovel brochure', publisher: 'Komatsu Mining', date: '2018', url: 'https://www.komatsu.com/-/media/brochures/shovels/en-4100xpcac01-0218-v2.ashx' },
      southwire: { title: 'Type SHD-GC mining cable specification sheet', publisher: 'Southwire', date: 'accessed November 2026', url: 'https://media.iewc.com/SpecificationSheets/Southwire_TypeSHD-GC_SS.pdf' },
      tratos: { title: 'Type 409 trailing feeder cable to AS/NZS 2802', publisher: 'Tratos', date: 'accessed November 2026', url: 'https://tratosgroup.com/?p=38490' },
      bis: { title: 'IS 14494:2019 Elastomer insulated flexible cables for use in mines', publisher: 'Bureau of Indian Standards', date: 'accessed November 2026', url: 'https://services.bis.gov.in/php/BIS_2.0/bisconnect/knowyourstandards/Indian_standards/isdetails_mnd/6400' },
      usbm: { title: 'Cable Handling in Surface Mines', publisher: 'Pincock, Allen & Holt for the US Bureau of Mines', date: '19 September 1980', url: 'https://stacks.cdc.gov/view/cdc/234451/cdc_234451_DS1.pdf' },
      amercable: { title: 'A primer on cable damage and related failure of Tiger brand mining cables', publisher: 'AmerCable', date: '2025', url: 'https://amercable.com/storage/2025/02/TT_Primary-Causes-of-Failure-1_25.pdf' },
      ualberta: { title: 'Gong and Askari-Nasab, Short-term scheduling optimization for in-pit crushing and stockpiling operations considering shovel movement', publisher: 'Mining Optimization Laboratory, University of Alberta', date: 'c. 2025', url: 'https://sites.ualberta.ca/MOL/DataFiles/2025_Papers/102_Gong.pdf' },
      homce: { title: 'Homce and Cawley, Electrical injuries in the US mining industry, 2000–2009', publisher: 'Transactions of the Society for Mining, Metallurgy & Exploration', date: '2013', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4558412/' },
      msha: { title: 'Fatality report: July 9, 2020 (Hudson Sand Mine)', publisher: 'US Mine Safety and Health Administration (MSHA)', date: '2020', url: 'https://www.msha.gov/data-reports/fatality-reports/2020/july-9-2020-fatality/final-report' },
      wv: { title: 'Fatal accident report, Bundy Auger Mining', publisher: 'West Virginia Office of Miners’ Health, Safety and Training', date: '2018', url: 'https://minesafety.wv.gov/PDFs/FATAL%202-2018%20Bundy%20Auger%20Mining.pdf' },
      dgms: { title: 'SANKET: Statistical Analysis & Numbers, Key Evaluation of Trends in coal mine accidents', publisher: 'Directorate General of Mines Safety (DGMS)', date: 'February 2024', url: 'https://dgms.gov.in/writereaddata/UploadFile/sanket0404_2024.pdf' },
      cfr: { title: '30 CFR Part 77, Subpart G: Trailing cables', publisher: 'US Electronic Code of Federal Regulations', date: 'current', url: 'https://www.ecfr.gov/current/title-30/chapter-I/subchapter-O/part-77/subpart-G' },
      wa: { title: 'Electricity: trailing and reeling cables', publisher: 'WorkSafe Western Australia', date: 'updated 6 May 2025', url: 'https://www.worksafe.wa.gov.au/electricity-trailing-and-reeling-cables' },
      as1747: { title: 'AS/NZS 1747: Reeling, trailing and feeder cables used for mining: repair, testing and fitting of accessories', publisher: 'Australian Business Licence and Information Service', date: 'accessed November 2026', url: 'https://ablis.business.gov.au/service/wa/as-nzs-1747-2003-reeling-trailing-and-feeder-cables-used-for-mining-repair-testing-and-fitting-of-accessories/29631' },
      cea: { title: 'CEA (Measures relating to Safety and Electric Supply) Regulations, 2023: presentation', publisher: 'Central Electricity Authority', date: 'undated (c. November 2024)', url: 'https://irade.org/presentation-21-22nd-Nov2024/CEA%20Measures%20Relating%20to%20Safety%20and%20Electric%20Supply%20Regulations.pdf' },
      conductix: { title: 'Trailing cable reel', publisher: 'Conductix-Wampfler', date: '2025', url: 'https://cdn.conductix.com.cn/cdn/ff/wlA75XITwLWxbCUs569P06lgBSrLMzZ6uKL4VulwT0M/1753949401/public/downloads/PRB7100-0004-EN%20Trailing%20Cable%20Reel.pdf' },
      littelfuse: { title: 'SE-134C / SE-135 ground-fault ground-check monitor datasheet', publisher: 'Littelfuse', date: 'accessed November 2026', url: 'https://www.littelfuse.com/~/media/files/littelfuse/technical-resources/documents/data-sheets/littelfuse_protectionrelays_se_134c_se_135_datasheet.pdf' },
      mtu: { title: 'Generator set powers rope shovel during pit-to-pit moves', publisher: 'mtu (Rolls-Royce Power Systems)', date: '20 February 2017', url: 'https://www.mtu-solutions.com/na/en/casestudies/powergen/generator_set_powers_rope_shovel_during_pit-to-pit_moves.html' },
    },
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}
