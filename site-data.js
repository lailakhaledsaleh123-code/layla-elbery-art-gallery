const DEFAULT_SITE_DATA = {
  siteName: 'Layla el bery',
  meta: {
    title: 'Layla el bery — Art Gallery',
    description: 'Layla el bery art gallery — original paintings, custom commissions, and curated fine art for modern interiors. Search: layla el bery art gallery.',
    keywords: 'layla el bery art gallery, Layla el bery, art studio, original paintings, commissions, fine art, gallery',
    ogTitle: 'Layla el bery — Art Gallery',
    ogDescription: 'Explore Layla el bery\'s art gallery: original paintings, prints, and custom commissions from the studio.'
  },
  home: {
    label: 'Artist Studio',
    title: 'Curated Fine Art for the Modern Collector',
    subtitle: 'Discover original paintings, limited edition prints, and commission custom pieces directly from the studio.',
    ctaText: 'Explore Gallery',
    ctaHref: 'shop.html',
    featuredTitle: 'Featured Collection',
    featuredSubtitle: 'Handpicked pieces from recent studio sessions',
    products: [
      {
        id: '11',
        title: "The White Swan's Lament",
        price: '$600',
        artist: 'Layla el bery',
        image: '',
        slug: 'artwork-11.html',
        description: 'Original painting by Layla el bery, inspired by the quiet beauty of water, motion, and reflection.'
      },
      {
        id: '12',
        title: 'Black cat × starry night vibes',
        price: '$600',
        artist: 'Layla el bery',
        image: '',
        slug: 'artwork-12.html',
        description: 'A moody, luminous painting blending nocturnal atmosphere with a playful, surreal edge.'
      }
    ],
    mediums: ['Oil on Canvas', 'Abstract', 'Portraits', 'Watercolors'],
    commissionsTitle: 'Commission a Custom Piece',
    commissionsText: 'Looking for something specific? Work directly with the artist to create a unique piece tailored to your space, style, and vision.',
    commissionsCta: 'Start the Process',
    commissionsCtaHref: 'commissions.html'
  },
  shop: {
    title: 'Gallery',
    description: 'Browse the complete collection of original paintings and limited edition prints.',
    categories: ['All Works', 'Landscape, nature', 'Ghibli vibes']
  },
  about: {
    title: 'About the Studio',
    paragraphs: [
      'Layla el bery is an independent artist dedicated to bringing warmth, texture, and emotional resonance to interior spaces.',
      'My work explores the intersection of memory and landscape, using layered oils and expressive brushwork to capture fleeting moments rather than exact representations. Each piece begins with observation but evolves through intuition.'
    ]
  },
  footerText: 'A curated studio bringing original paintings and limited edition prints to collectors worldwide.',
  commissions: {
    title: 'Custom Commissions',
    description: 'Commissioning a custom painting is a collaborative process. We work together to create a piece that perfectly fits your space and vision.',
    steps: [
      { title: 'Inquiry', text: "Submit the form below with your ideas, dimensions, and reference photos. We'll discuss possibilities and confirm a quote." },
      { title: 'Creation', text: "Once a 50% deposit is secured, work begins. I'll provide a progress update midway through for your feedback." },
      { title: 'Delivery', text: 'Upon your final approval, the piece is varnished, packaged securely, and shipped directly to your door.' }
    ]
  }
};

function mergeDeep(defaultData, storedData) {
  if (typeof storedData !== 'object' || storedData === null) {
    return defaultData;
  }
  const result = Array.isArray(defaultData) ? [] : { ...defaultData };
  for (const key in storedData) {
    if (Array.isArray(storedData[key])) {
      result[key] = storedData[key];
    } else if (storedData[key] && typeof storedData[key] === 'object') {
      result[key] = mergeDeep(defaultData[key] ?? {}, storedData[key]);
    } else {
      result[key] = storedData[key];
    }
  }
  return result;
}

function getSiteData() {
  const raw = localStorage.getItem('laylaSiteData');
  if (!raw) {
    saveSiteData(DEFAULT_SITE_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_SITE_DATA));
  }
  try {
    const parsed = JSON.parse(raw);
    return mergeDeep(JSON.parse(JSON.stringify(DEFAULT_SITE_DATA)), parsed);
  } catch (error) {
    console.error('Invalid stored site data, resetting to defaults.', error);
    saveSiteData(DEFAULT_SITE_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_SITE_DATA));
  }
}

function saveSiteData(data) {
  localStorage.setItem('laylaSiteData', JSON.stringify(data));
}

function resetSiteData() {
  localStorage.removeItem('laylaSiteData');
  window.location.reload();
}
