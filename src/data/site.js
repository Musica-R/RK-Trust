export const contact = {
  phones: ['9447775408', '7510239140'],
  landline: '0491 2932995',
  email: 'rktrustpkd@gmail.com',
  address: {
    en: 'Palayam Road, Kallekkad, Palakkad, Keralam 678006',
    ml: 'പാളയം റോഡ്, കല്ലേക്കാട്, പാലക്കാട്, കേരളം 678006',
  },
  whatsapp: 'https://wa.me/919447775408',
  instagram: 'https://www.instagram.com/rktrustmathrusadanam/',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Radha+Krishna+Public+Charitable+Trust+Kallekkad+Palakkad',
  mapEmbed: 'https://www.google.com/maps?q=Mathrusadanam+Kallekkad+Palakkad&output=embed',
};

export const bank = {
  name: { en: 'Radhakrishna Public Charitable Trust', ml: 'രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ്' },
  account: '1443101020031',
  upi: '92129607020031@cnrb',
  ifsc: 'CNRB0001443',
  bank: { en: 'Canara Bank', ml: 'കാനറ ബാങ്ക്' },
  branch: { en: 'Kallekkad Branch', ml: 'കല്ലേക്കാട് ശാഖ' },
};

export const navLinks = [
  ['/', 'home'],
  ['/about', 'about'],
  ['/mathrusadanam', 'mathru'],
  ['/amrutha-sadanam', 'amrutha'],
  ['/activities', 'activities'],
  ['/gallery', 'gallery'],
  ['/contact', 'contact'],
];

const s = (en, ml) => ({ en, ml });

// Names shown in the "Friends who stand with us" band: { en, ml }
export const supporters = [
  s('AVAS Foundation, Edathara', 'അവാസ് ഫൗണ്ടേഷൻ, എടത്തറ'),
  s('Raghu', 'രഘു'),
  s('Dhanalakshmi Bose', 'ധനലക്ഷ്മി ബോസ്'),
  s('M. P. Haridas', 'എം. പി. ഹരിദാസ്'),
  s('Sushmita Gandhi', 'സുസ്മിത ഗാന്ധി'),
  s('Vivek', 'വിവേക്'),
  s('Chandrasekharan', 'ചന്ദ്രശേഖരൻ'),
  s('Anoop Nagaripuram', 'അനൂപ് നഗരിപുരം'),
  s('Pramod Radhakrishnan', 'പ്രമോദ് രാധാകൃഷ്ണൻ'),
  s('Sudheer, Railway Colony', 'സുധീർ, റെയിൽവേ കോളനി'),
  s('Vihan Naisha Chandrakala Shah', 'വിഹാൻ നൈഷ ചന്ദ്രകല ഷാ'),
  s('Purushothaman Nair', 'പുരുഷോത്തമൻ നായർ'),
  s('Saji Master', 'സജി മാസ്റ്റർ'),
  s('RIHNE Biogenics Pvt. Ltd.', 'റിഹ്നെ ബയോജെനിക്സ് പ്രൈ. ലിമിറ്റഡ്'),
];

// Finds the { en, ml } pair for an English donor name; falls back to the plain text
export const donorName = (en) => supporters.find((x) => x.en === en) || en;