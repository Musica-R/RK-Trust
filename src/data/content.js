// All visible text lives here as { en, ml } pairs. Image numbers (img) point to public/assets/N.jpeg
// (never 1, 2, 3, 9; max 171). Re-map any `img` value to match your photos.
const b = (en, ml) => ({ en, ml });

export const brand = {
  name: b('Radha Krishna Public Charitable Trust', 'രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ്'),
  short: b('Mathrusadanam', 'മാതൃസദനം'),
  motto: b('Manava Seva Madhava Seva', 'മാനവ സേവ മാധവ സേവ'),
  mottoMean: b('Service to Humanity is Service to God', 'മനുഷ്യസേവയാണ് ഈശ്വരസേവ'),
};

export const ui = {
  nav: {
    home: b('Home', 'ഹോം'), about: b('About', 'ഞങ്ങളെക്കുറിച്ച്'), mathru: b('Mathrusadanam', 'മാതൃസദനം'),
    amrutha: b('Amrutha Sadanam', 'അമൃത സദനം'), activities: b('Activities', 'പ്രവർത്തനങ്ങൾ'),
    gallery: b('Gallery', 'ഗാലറി'), contact: b('Contact', 'ബന്ധപ്പെടുക'),
  },
  donate: b('Donate now', 'സംഭാവന നൽകൂ'),
  explore: b('Visit Mathrusadanam', 'മാതൃസദനം അറിയാം'),
  learn: b('Learn more', 'കൂടുതൽ അറിയാം'),
  viewAll: b('All activities', 'എല്ലാ പ്രവർത്തനങ്ങളും'),
  copy: b('Copy', 'പകർത്തുക'), copied: b('Copied', 'പകർത്തി'),
  loadMore: b('Show more photos', 'കൂടുതൽ ചിത്രങ്ങൾ'),
  photos: b('Photos', 'ചിത്രങ്ങൾ'), videos: b('Videos', 'വീഡിയോകൾ'), all: b('All', 'എല്ലാം'),
  close: b('Close', 'അടയ്ക്കുക'), prev: b('Previous', 'മുമ്പത്തേത്'), next: b('Next', 'അടുത്തത്'),
  home: b('Home', 'ഹോം'),
  quick: b('Quick links', 'പ്രധാന ലിങ്കുകൾ'),
  ourWork: b('Our work', 'ഞങ്ങളുടെ സേവനങ്ങൾ'),
  reach: b('Reach us', 'ബന്ധപ്പെടാൻ'),
  whatsapp: b('WhatsApp', 'വാട്സ്ആപ്പ്'),
  giveHere: b('Donate to the trust', 'ട്രസ്റ്റിലേക്ക് സംഭാവന'),
  accName: b('Account name', 'അക്കൗണ്ട് പേര്'), accNo: b('Account number', 'അക്കൗണ്ട് നമ്പർ'),
  ifsc: b('IFSC code', 'IFSC കോഡ്'), bankName: b('Bank', 'ബാങ്ക്'), branch: b('Branch', 'ശാഖ'),
  tax80g: b('Donations are eligible for income tax exemption under Section 80G.', 'എല്ലാ സംഭാവനകൾക്കും ആദായനികുതി നിയമം സെക്ഷൻ 80G പ്രകാരമുള്ള നികുതി ഇളവ് ലഭിക്കും.'),
  rights: b('All rights reserved.', 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.'),
  registered: b('Registered charitable trust • 12A • 80G • CSR eligible', 'രജിസ്റ്റർ ചെയ്ത ചാരിറ്റബിൾ ട്രസ്റ്റ് • 12A • 80G • CSR അനുമതി'),
};

export const cats = {
  spiritual: b('Spiritual', 'ആത്മീയം'), health: b('Health', 'ആരോഗ്യം'), observance: b('Special days', 'വിശിഷ്ട ദിനങ്ങൾ'),
  culture: b('Culture', 'സാംസ്കാരികം'), charity: b('Charity', 'ജീവകാരുണ്യം'), community: b('Community', 'സമൂഹം'),
  project: b('New building', 'പുതിയ കെട്ടിടം'),
};

/* ───────── HOME ───────── */
export const home = {
  eyebrow: b('Radha Krishna Public Charitable Trust, Kallekkad, Palakkad', 'രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ്, കല്ലേക്കാട്, പാലക്കാട്'),
  title: b('Mother is the embodiment of goodness', 'അമ്മയാണ് നന്മ'),
  sub: b(
    'Since 2012 Mathrusadanam has given shelter, food, medical care and companionship to destitute elderly women. Every mother here is family.',
    '2012 മുതൽ അശരണരായ അമ്മമാർക്ക് അഭയവും ഭക്ഷണവും ചികിത്സയും കൂട്ടും നൽകുന്ന ഇടമാണ് മാതൃസദനം. ഇവിടെ ഓരോ അമ്മയും കുടുംബാംഗമാണ്.'
  ),
  stats: [
    { n: 31, label: b('Mothers in our care', 'സംരക്ഷണത്തിലുള്ള അമ്മമാർ') },
    { n: 14, label: b('Years of service', 'സേവനത്തിന്റെ വർഷങ്ങൾ') },
    { n: 660, label: b('Food donation days in 2025-26', '2025-26-ൽ അന്നദാന ദിവസങ്ങൾ') },
    { n: 7, label: b('Rooms for bedridden mothers', 'കിടപ്പിലായ അമ്മമാർക്കുള്ള മുറികൾ') },
  ],
  aboutTag: b('Welcome to Mathrusadanam', 'മാതൃസദനത്തിലേക്ക് സ്വാഗതം'),
  aboutTitle: b('A home where every mother is cherished', 'ഓരോ അമ്മയും സ്നേഹത്തോടെ സംരക്ഷിക്കപ്പെടുന്ന വീട്'),
  aboutText: b(
    'Mathrusadanam is a care home at Kallekkad for elderly women who have no husband, children or relatives to look after them. It is run by the Radha Krishna Public Charitable Trust. Admission is open to women above 50 years of age, irrespective of caste or religion. Residents receive food, clothing, shelter and medical care with dignity.',
    'ഉറ്റവരോ ഉടയവരോ സംരക്ഷിക്കാനില്ലാത്ത അമ്മമാരെ ഏറ്റെടുത്ത് സംരക്ഷിക്കുന്ന കേന്ദ്രമാണ് കല്ലേക്കാട്ടെ മാതൃസദനം. രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റാണ് ഇത് നടത്തുന്നത്. 50 വയസ്സിനു മുകളിലുള്ള അമ്മമാർക്ക് ജാതി–മത ഭേദമന്യേ ഇവിടെ പ്രവേശനം ലഭിക്കുന്നു. ഭക്ഷണം, വസ്ത്രം, താമസം, ചികിത്സ എന്നിവ അന്തസ്സോടെ നൽകുന്നു.'
  ),
  checks: [
    b('Open to women above 50, regardless of caste or religion', '50 വയസ്സിനു മുകളിലുള്ള അമ്മമാർക്ക് ജാതി–മത ഭേദമില്ലാതെ പ്രവേശനം'),
    b('Vegetarian meals, regular doctor visits and a care wing for bedridden mothers', 'സസ്യാഹാരം, ഡോക്ടർ സന്ദർശനം, കിടപ്പുരോഗികൾക്കായി പ്രത്യേക പരിചരണ കെട്ടിടം'),
    b('Prayer, satsang, festivals and yoga throughout the year', 'വർഷം മുഴുവൻ പ്രാർത്ഥനകൾ, സത്സംഗം, ഉത്സവങ്ങൾ, യോഗ എന്നിവ.'),
  ],
  badge: b('Since 2012', '2012 മുതൽ'),
  svcTag: b('How we care', 'ഞങ്ങളുടെ പരിചരണം'),
  svcTitle: b('Six ways Mathrusadanam looks after its mothers', 'അമ്മമാരെ ഞങ്ങൾ പരിചരിക്കുന്ന ആറു വഴികൾ'),
  services: [
    { k: 'food', title: b('Nourishing food', 'പോഷകാഹാരം'), text: b('Hygienic vegetarian meals for everyone, with special diets for those who are ill as advised by doctors.', 'എല്ലാവർക്കും ശുചിത്വമുള്ള സസ്യാഹാരം; രോഗികൾക്ക് ഡോക്ടർ നിർദ്ദേശിക്കുന്ന പ്രത്യേക ഭക്ഷണം.') },
    { k: 'care', title: b('Medical care', 'ചികിത്സ'), text: b('Regular doctor consultations, tie-ups with two hospitals including a medical college, and a 7-bed air-conditioned wing for bedridden mothers.', 'ഡോക്ടറുടെ കൺസൾട്ടേഷൻ, മെഡിക്കൽ കോളേജ് ഉൾപ്പെടെ 2 ആശുപത്രികളുമായി സഹകരണം, കിടപ്പുരോഗികൾക്ക് 7 കിടക്കകളുള്ള ശീതീകരിച്ച കെട്ടിടം.') },
    { k: 'spirit', title: b('Spiritual life', 'ആത്മീയ ജീവിതം'), text: b('Morning prayers, chanting, Ramayana recitation, satsangs and bhajans bring peace and calm to every day.', 'പ്രഭാത പ്രാർത്ഥന, നാമജപം, രാമായണ പാരായണം, സത്സംഗങ്ങൾ, ഭജന എന്നിവ ഓരോ ദിനവും ശാന്തമാക്കുന്നു.') },
    { k: 'wellness', title: b('Health and wellness', 'ആരോഗ്യ പരിപാടികൾ'), text: b('Yoga, meditation, music therapy and physiotherapy help manage lifestyle diseases of old age.', 'യോഗ, ധ്യാനം, മ്യൂസിക് തെറാപ്പി, ഫിസിയോതെറാപ്പി എന്നിവ വാർദ്ധക്യത്തിലെ ജീവിതശൈലീ രോഗങ്ങളെ പ്രതിരോധിക്കുന്നു.') },
    { k: 'community', title: b('Community and culture', 'സമൂഹവും സംസ്കാരവും'), text: b('Schools, colleges and clubs visit often. Onam, Vishu, Diwali and Navaratri are celebrated the traditional way.', 'സ്കൂളുകളും കോളേജുകളും സംഘടനകളും സന്ദർശിക്കുന്നു. ഓണം, വിഷു, ദീപാവലി, നവരാത്രി എന്നിവ തനിമയോടെ ആഘോഷിക്കുന്നു.') },
    { k: 'outreach', title: b('Help beyond our walls', 'പുറത്തേക്കുള്ള സഹായം'), text: b('Free medicines for chronic patients, medical equipment, help for marriages and education, and medical camps.', 'നിത്യരോഗികൾക്ക് സൗജന്യ മരുന്ന്, ചികിത്സാ ഉപകരണങ്ങൾ, വിവാഹ-വിദ്യാഭ്യാസ സഹായം, മെഡിക്കൽ ക്യാമ്പുകൾ.') },
  ],
  vidTag: b('Life at Mathrusadanam', 'മാതൃസദനത്തിലെ ജീവിതം'),
  vidTitle: b('Come and see an ordinary day here', 'ഇവിടത്തെ ഒരു സാധാരണ ദിവസം കാണൂ'),
  vidText: b('Lamps are lit at dawn, prayers are sung together and the day moves slowly and kindly. Visitors are always welcome.', 'പുലർച്ചെ വിളക്ക് തെളിയുന്നു, ഒരുമിച്ച് പ്രാർത്ഥിക്കുന്നു, ദിവസം സാവധാനം സ്നേഹത്തോടെ നീങ്ങുന്നു. സന്ദർശകർക്ക് എപ്പോഴും സ്വാഗതം.'),
  momTag: b('Moments from 2025-26', '2025-26-ലെ നിമിഷങ്ങൾ'),
  momTitle: b('Festivals, visitors and good company', 'ആഘോഷങ്ങളും അതിഥികളും കൂട്ടായ്മയും'),
  amTag: b('Our next home', 'ഞങ്ങളുടെ പുതിയ വീട്'),
  amTitle: b('Amrutha Sadanam is rising beside Mathrusadanam', 'മാതൃസദനത്തിനടുത്ത് അമൃത സദനം ഉയരുന്നു'),
  amText: b(
    'A new three-storey building for elderly couples, elderly men and parents who have no children. Construction began in May 2026 on land bought by the Trust. The cost is estimated at ₹2.5 crore and will be raised through public participation.',
    'ദമ്പതികളായ വയോജനങ്ങൾക്കും ആരും സംരക്ഷിക്കാനില്ലാത്ത പുരുഷന്മാർക്കും മക്കളില്ലാത്ത വൃദ്ധമാതാപിതാക്കൾക്കുമായി 3 നിലകളുള്ള പുതിയ കെട്ടിടം. ട്രസ്റ്റ് വാങ്ങിയ സ്ഥലത്ത് 2026 മെയ് മാസത്തിൽ നിർമ്മാണം തുടങ്ങി. 2.5 കോടി രൂപ ചെലവ് പ്രതീക്ഷിക്കുന്ന പദ്ധതി പൊതുജന പങ്കാളിത്തത്തോടെ പൂർത്തിയാക്കും.'
  ),
  amFacts: [
    { v: '21', l: b('rooms', 'മുറികൾ') },
    { v: '3', l: b('floors', 'നിലകൾ') },
    { v: '10,547', l: b('sq ft', 'ചതുരശ്ര അടി') },
    { v: '₹2.5 cr', l: b('estimated cost', 'ചെലവ് (കോടി)') },
  ],
  giveTag: b('Be part of this service', 'ഈ സേവനത്തിൽ പങ്കാളിയാകൂ'),
  giveTitle: b('Your kindness keeps this home running', 'നിങ്ങളുടെ കരുണയാണ് ഈ വീടിന്റെ ശക്തി'),
  giveText: b('Daily expenses depend entirely on the generosity of well-wishers. Every contribution is eligible for 80G tax benefit.', 'ദൈനംദിന ചെലവുകൾ പൂർണ്ണമായും നല്ലവരായ സജ്ജനങ്ങളുടെ സംഭാവനയെ ആശ്രയിച്ചാണ്. എല്ലാ സംഭാവനകൾക്കും 80G നികുതി ഇളവ് ലഭിക്കും.'),
  ways: [
    { k: 'meal', title: b('Sponsor a day’s meals', 'ഒരു ദിവസത്തെ അന്നദാനം'), text: b('On a birthday, wedding, anniversary or memorial day.', 'പിറന്നാൾ, വിവാഹം, വിവാഹ വാർഷികം, ഓർമ്മ ദിവസം.') },
    { k: 'room', title: b('Sponsor a memorial room', 'സ്മാരക മുറി'), text: b('Keep the memory of your parents alive at Amrutha Sadanam.', 'മാതാപിതാക്കളുടെ ഓർമ്മയ്ക്കായി അമൃത സദനത്തിൽ ഒരു മുറി.') },
    { k: 'build', title: b('Give building materials', 'നിർമ്മാണ സാമഗ്രികൾ'), text: b('Cement, steel and more for the new building.', 'പുതിയ കെട്ടിടത്തിനുള്ള സിമന്റ്, കമ്പി തുടങ്ങിയവ.') },
    { k: 'money', title: b('Give what you can', 'കഴിയുന്ന തുക'), text: b('Any amount, by bank transfer.', 'ബാങ്ക് ട്രാൻസ്ഫർ വഴി ഏത് തുകയും.') },
  ],
  supTag: b('With thanks', 'നന്ദിയോടെ'),
  supTitle: b('Friends who stand with us', 'ഞങ്ങൾക്കൊപ്പം നിൽക്കുന്നവർ'),
};

/* ───────── ABOUT ───────── */
export const about = {
  hero: b('About the Trust', 'ട്രസ്റ്റിനെക്കുറിച്ച്'),
  heroSub: b('Serving destitute mothers on the banks of the Kalpathy river', 'കൽപ്പാത്തിപ്പുഴയുടെ തീരത്ത് അശരണരായ അമ്മമാർക്ക് സേവനം'),
  storyTag: b('Our story', 'ഞങ്ങളുടെ കഥ'),
  storyTitle: b('From a rented house to a home of our own', 'വാടകവീട്ടിൽ നിന്ന് സ്വന്തം വീട്ടിലേക്ക്'),
  storyText: b(
    'Radha Krishna Public Charitable Trust is a registered trust whose main aim is to shelter destitute women. The present building stands on the banks of the Kalpathy river at Kallekkad and gives its residents a clean, healthy and peaceful home. The Trust also helps bedridden and critically ill patients nearby with medicines, medical supplies, medical attention and camps.',
    'അശരണരായ സ്ത്രീകൾക്ക് അഭയം നൽകുക എന്നത് പ്രധാന ലക്ഷ്യമാക്കിയ രജിസ്റ്റർ ചെയ്ത ട്രസ്റ്റാണ് രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ്. കല്ലേക്കാട് കൽപ്പാത്തിപ്പുഴയുടെ തീരത്തുള്ള ഇപ്പോഴത്തെ കെട്ടിടം ശുചിത്വവും ആരോഗ്യവും സമാധാനവുമുള്ള അന്തരീക്ഷം നൽകുന്നു. പരിസരത്തെ കിടപ്പുരോഗികൾക്കും ഗുരുതര രോഗികൾക്കും മരുന്ന്, ചികിത്സാ സാമഗ്രികൾ, വൈദ്യസഹായം, മെഡിക്കൽ ക്യാമ്പുകൾ എന്നിവയും ട്രസ്റ്റ് നൽകുന്നു.'
  ),
  vmTag: b('What guides us', 'ഞങ്ങളെ നയിക്കുന്നത്'),
  vmTitle: b('Manava Seva Madhava Seva', 'മാനവ സേവ മാധവ സേവ'),
  vmText: b('Service to humanity is service to God. For many years the Trust has worked on this one belief, and it now plans to serve destitute mothers who need continuous medical attention.', 'മനുഷ്യസേവയാണ് ഈശ്വരസേവ. വർഷങ്ങളായി ഈ വിശ്വാസത്തിലാണ് ട്രസ്റ്റ് പ്രവർത്തിക്കുന്നത്. തുടർച്ചയായ ചികിത്സ ആവശ്യമുള്ള അമ്മമാരിലേക്കും സേവനം വ്യാപിപ്പിക്കാൻ ട്രസ്റ്റ് ഒരുങ്ങുന്നു.'),
  tlTag: b('Milestones', 'നാഴികക്കല്ലുകൾ'),
  tlTitle: b('How Mathrusadanam grew', 'മാതൃസദനം വളർന്ന വഴി'),
  timeline: [
    { y: '2012', t: b('Mathrusadanam begins in December in a rented house at Kodunthirappally.', 'ഡിസംബറിൽ കൊടുന്തിരപ്പുള്ളിയിലെ വാടകവീട്ടിൽ മാതൃസദനം പ്രവർത്തനം തുടങ്ങി.') },
    { y: '2014', t: b('The Radha Krishna Public Charitable Trust is formed.', 'രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ് രൂപീകരിച്ചു.') },
    { y: '2015', t: b('Construction starts on land donated by Mr. P. N. Krishnankutty. The building is completed in 2016.', 'ശ്രീ. പി. എൻ. കൃഷ്ണൻകുട്ടി ദാനമായി നൽകിയ ഭൂമിയിൽ നിർമ്മാണം ആരംഭിച്ചു; 2016-ൽ പൂർത്തിയായി.') },
    { y: '2017', t: b('On 21 January the new building is inaugurated by Sri. Sudarsan Bhagat, Hon’ble Minister of State for Agriculture and Farmers Welfare, Government of India.', 'ജനുവരി 21-ന് ബഹുമാനപ്പെട്ട കേന്ദ്ര കൃഷി-കർഷക ക്ഷേമ സഹമന്ത്രി ശ്രീ. സുദർശൻ ഭഗത് പുതിയ കെട്ടിടം ഉദ്ഘാടനം നിർവഹിച്ചു.') },
    { y: '2023', t: b('A new block of seven modern rooms opens for bedridden mothers (built 2022–23).', 'കിടപ്പിലായ അമ്മമാർക്കായി 7 മുറികളുള്ള പുതിയ ബ്ലോക്ക് (2022–23) തുറന്നു.') },
    { y: '2026', t: b('13 cents of land is bought beside the home, a well is dug, and work on Amrutha Sadanam begins.', 'സമീപത്ത് 13 സെന്റ് സ്ഥലം വാങ്ങി, കിണർ നിർമ്മിച്ചു, അമൃത സദനത്തിന്റെ നിർമ്മാണം തുടങ്ങി.') },
  ],
  recTag: b('Recognition', 'അംഗീകാരങ്ങൾ'),
  recTitle: b('Registered, recognised and affiliated', 'അംഗീകാരവും അഫിലിയേഷനും'),
  recs: [
    b('Recognised by the Kerala Orphanage Control Board', 'കേരള ഓർഫനേജ് കൺട്രോൾ ബോർഡ് അംഗീകാരം'),
    b('Supported by the Kerala Social Justice Department', 'കേരള സാമൂഹ്യനീതി വകുപ്പിന്റെ സഹകരണം'),
    b('Affiliated with Dr. Hedgewar Janma Shatabdi Seva Trust', 'ഡോ. ഹെഡ്ഗേവാർ ജന്മശതാബ്ദി സേവാ ട്രസ്റ്റുമായി അഫിലിയേഷൻ'),
    b('Affiliated with Deseeya Seva Bharathi', 'ദേശീയ സേവാഭാരതിയുമായി അഫിലിയേഷൻ'),
    b('12A registered and eligible for CSR funds', '12A രജിസ്ട്രേഷൻ, CSR ഫണ്ട് സ്വീകരിക്കാൻ അനുമതി'),
    b('80G tax benefit for donors', 'ദാതാക്കൾക്ക് 80G നികുതി ഇളവ്'),
  ],
  govTag: b('Governing body', 'ഭരണസമിതി'),
  govTitle: b('The people who run the Trust', 'ട്രസ്റ്റിനെ നയിക്കുന്നവർ'),
  govText: b('Executive committee for the years 2026–2029.', '2026–29 വർഷത്തെ എക്സിക്യൂട്ടീവ് കമ്മിറ്റി.'),
  office: [
    { r: b('Chairman', 'ചെയർമാൻ'), n: b('P. N. Krishnankutty', 'പി. എൻ. കൃഷ്ണൻകുട്ടി'), p: '8078827819' },
    { r: b('Working Chairman', 'വർക്കിംഗ് ചെയർമാൻ'), n: b('K. G. Ramamoorthy', 'കെ. ജി. രാമമൂർത്തി'), p: '9446517744' },
    { r: b('Vice Chairperson', 'വൈസ് ചെയർപേഴ്സൺ'), n: b('Omana Viswanathan', 'ഓമന വിശ്വനാഥൻ'), p: '9497826791' },
    { r: b('General Secretary', 'ജനറൽ സെക്രട്ടറി'), n: b('P. Manoj', 'പി. മനോജ്'), p: '9744413028' },
    { r: b('Treasurer', 'ട്രഷറർ'), n: b('P. Rajan', 'പി. രാജൻ'), p: '8891636881' },
    { r: b('Secretary', 'സെക്രട്ടറി'), n: b('A. C. Vijayaraghavan', 'എ. സി. വിജയരാഘവൻ'), p: '9048788691' },
  ],
  patronsLabel: b('Patrons', 'രക്ഷാധികാരിമാർ'),
  patrons: [
    { n: b('Shri U. Kailas Mani', 'ശ്രീ. യു. കൈലാസ് മണി'), p: '9447341267' },
    { n: b('Shri G. Madhusoodanan Pillai', 'ശ്രീ. ജി. മധുസൂദനൻ പിള്ള'), p: '9447564157' },
  ],
  execLabel: b('Executive committee members', 'എക്സിക്യൂട്ടീവ് കമ്മിറ്റി അംഗങ്ങൾ'),
  exec: [
    { n: b('D. Vanarajan', 'ഡി. വനരാജൻ'), p: '9446250500' },
    { n: b('K. Sisupalan', 'ശിശുപാലൻ കെ.'), p: '9447092796' },
    { n: b('G. V. Rangaraman', 'രംഗരാമൻ ജി. വി.'), p: '9447197453' },
    { n: b('Mrs. M. Soumya', 'ശ്രീമതി. സൗമ്യ എം.'), p: '9539935769' },
    { n: b('Mrs. K. C. Suma', 'ശ്രീമതി. സുമ കെ. സി.'), p: '9349779093' },
    { n: b('V. R. Rajan', 'വി. ആർ. രാജൻ'), p: '9496352504' },
    { n: b('CA A. Arun', 'സി.എ. അരുൺ എ.'), p: '9447422744' },
    { n: b('C. Balachandran', 'സി. ബാലചന്ദ്രൻ'), p: '9447534469' },
    { n: b('A. Satheesh Kumar', 'എ. സതീഷ് കുമാർ'), p: '9447798395' },
  ],
  staffLabel: b('Our staff of six', 'ഞങ്ങളുടെ 6 ജീവനക്കാർ'),
  staff: [
    { r: b('Administrator', 'അഡ്മിനിസ്ട്രേറ്റർ'), n: b('Vijayaraghavan', 'വിജയരാഘവൻ') },
    { r: b('Office assistant', 'ഓഫീസ് അസിസ്റ്റന്റ്'), n: b('Ramesh', 'രമേഷ്') },
    { r: b('Warden', 'വാർഡൻ'), n: b('Maya', 'മായ') },
    { r: b('Staff nurse', 'സ്റ്റാഫ് നഴ്സ്'), n: b('Bhama', 'ഭാമ') },
    { r: b('Cook', 'പാചക തൊഴിലാളി'), n: b('Lakshmi', 'ലക്ഷ്മി') },
    { r: b('Sweeper', 'സ്വീപ്പർ'), n: b('Vasantha', 'വസന്ത') },
  ],
};

/* ───────── MATHRUSADANAM ───────── */
export const mathru = {
  hero: b('Mathrusadanam', 'മാതൃസദനം'),
  heroSub: b('Mother’s Home: a shelter of care and compassion for the destitute elderly', 'അശരണ വാർദ്ധക്യത്തിന് ഒരു ആശാ കേന്ദ്രം'),
  introTag: b('The home', 'ഈ വീട്'),
  introTitle: b('Inspired by one belief: Ammayanu nanma', '“അമ്മയാണ് നന്മ” എന്ന വിശ്വാസം'),
  introText: b(
    'The Trust owns a three-storey building for its residents. Most mothers are in advanced old age and live with several health conditions, so a new air-conditioned wing with seven beds was built for those who are bedridden. Today 31 mothers live here. In 2025-26 three mothers were admitted.',
    'അന്തേവാസികൾക്കായി 3 നിലകളുള്ള സ്വന്തം കെട്ടിടം ട്രസ്റ്റിനുണ്ട്. മിക്ക അമ്മമാരും അതിവാർദ്ധക്യത്തിലുള്ളവരും പലതരം രോഗങ്ങൾ ഉള്ളവരുമായതിനാൽ കിടപ്പുരോഗികൾക്കായി 7 കിടക്കകളുള്ള ശീതീകരിച്ച പുതിയ കെട്ടിടം നിർമ്മിച്ചു. ഇപ്പോൾ 31 അമ്മമാർ ഇവിടെ കഴിയുന്നു. 2025-26-ൽ 3 പേർക്ക് പ്രവേശനം നൽകി.'
  ),
  admTitle: b('Who can be admitted', 'ആർക്കാണ് പ്രവേശനം'),
  adm: [
    b('Women above 50 years of age', '50 വയസ്സിനു മുകളിലുള്ള അമ്മമാർ'),
    b('Destitute, with no husband, children or family to support them', 'ഭർത്താവോ മക്കളോ മറ്റു ബന്ധുക്കളോ സംരക്ഷിക്കാനില്ലാത്തവർ'),
    b('Irrespective of caste or religion', 'ജാതി–മത ഭേദമില്ലാതെ'),
    b('Please contact us in advance to reserve a room', 'മുറി ബുക്ക് ചെയ്യാൻ മുൻകൂട്ടി ബന്ധപ്പെടുക'),
  ],
  dayTag: b('A day at Mathrusadanam', 'മാതൃസദനത്തിലെ ഒരു ദിനം'),
  dayTitle: b('Prayer, food, rest and good company', 'പ്രാർത്ഥന, ഭക്ഷണം, വിശ്രമം, കൂട്ടായ്മ'),
  day: [
    { t: b('Morning', 'പ്രഭാതം'), x: b('Morning bath, prayers and chanting, newspaper reading.', 'പ്രഭാത സ്നാനം, പ്രാർത്ഥന, നാമജപം, പത്രപാരായണം.') },
    { t: b('Midday', 'ഉച്ച'), x: b('Mealtime prayer and a strictly vegetarian lunch, with special diets for the unwell.', 'ഭോജനമന്ത്രം ചൊല്ലി സസ്യാഹാരം; രോഗികൾക്ക് പ്രത്യേക ഭക്ഷണം.') },
    { t: b('Afternoon', 'ഉച്ചതിരിഞ്ഞ്'), x: b('Doctor consultations, yoga, music therapy, physiotherapy, visitors and cultural programmes.', 'ഡോക്ടർ കൺസൾട്ടേഷൻ, യോഗ, മ്യൂസിക് തെറാപ്പി, ഫിസിയോതെറാപ്പി, സന്ദർശകർ, കലാപരിപാടികൾ.') },
    { t: b('Evening', 'സന്ധ്യ'), x: b('Lamp lighting, Ramayana recitation, bhajans and satsang.', 'വിളക്ക് തെളിക്കൽ, രാമായണ പാരായണം, ഭജന, സത്സംഗം.') },
  ],
  careTag: b('Care', 'പരിചരണം'),
  careTitle: b('Health comes first', 'ആരോഗ്യത്തിന് മുൻഗണന'),
  care: [
    b('Nutritious, hygienic vegetarian food for all residents', 'എല്ലാവർക്കും ശുചിത്വമുള്ള പോഷകസമൃദ്ധമായ സസ്യാഹാരം'),
    b('Special diets for the ill, as the doctor advises', 'രോഗികൾക്ക് ഡോക്ടർ നിർദ്ദേശിക്കുന്ന പ്രത്യേക ഭക്ഷണം'),
    b('Treatment arranged with two hospitals, including a medical college hospital', 'മെഡിക്കൽ കോളേജ് ഉൾപ്പെടെ 2 ആശുപത്രികളുമായി ചേർന്ന് ചികിത്സ'),
    b('Yoga, meditation, music therapy and physiotherapy', 'യോഗ, ധ്യാനം, മ്യൂസിക് തെറാപ്പി, ഫിസിയോതെറാപ്പി'),
    b('Seven-bed air-conditioned care wing for bedridden mothers', 'കിടപ്പുരോഗികൾക്കായി 7 കിടക്കകളുള്ള ശീതീകരിച്ച കെട്ടിടം'),
    b('Free medical camps with doctors, Ayurveda and homoeopathy departments', 'ഡോക്ടർമാർ, ആയുർവേദ, ഹോമിയോ വകുപ്പുകൾ എന്നിവരുടെ സൗജന്യ ക്യാമ്പുകൾ'),
  ],
  cultTag: b('Culture and faith', 'സംസ്കാരവും വിശ്വാസവും'),
  cultTitle: b('Festivals kept the traditional way', 'ആഘോഷങ്ങൾ തനിമയോടെ'),
  cultText: b(
    'Onam, Vishu, Thiruvathira, Diwali and Navaratri are celebrated here with their authentic customs. Birthdays, wedding anniversaries, memorial rites and Shraddham for family members can also be held at Mathrusadanam in the presence of the public. Every Karkidakam the mothers join the Nalambala Yatra to four Ramayana temples.',
    'ഓണം, വിഷു, തിരുവാതിര, ദീപാവലി, നവരാത്രി തുടങ്ങിയവ തനിമ നഷ്ടപ്പെടാതെ ഇവിടെ ആഘോഷിക്കുന്നു. പൊതുജനങ്ങളുടെ സാന്നിധ്യത്തിൽ കുടുംബാംഗങ്ങളുടെ ജന്മദിനം, വിവാഹവാർഷികം, മരണാനന്തര ചടങ്ങുകൾ, ശ്രാദ്ധം എന്നിവയും മാതൃസദനത്തിൽ നടത്താം. ഓരോ കർക്കിടകത്തിലും അമ്മമാർ നാലമ്പല യാത്രയിൽ പങ്കെടുക്കുന്നു.'
  ),
  trainTag: b('Learning and service', 'പഠനവും സേവനവും'),
  trainTitle: b('Students who serve here', 'ഇവിടെ സേവനം ചെയ്യുന്ന വിദ്യാർത്ഥികൾ'),
  trainText: b(
    'Undergraduate and postgraduate students complete the social service their universities require at Mathrusadanam. Eight students served here in 2025-26, as patient care assistants and in community service. Certificates are issued on request.',
    'ബിരുദ-ബിരുദാനന്തര വിദ്യാർത്ഥികൾ സർവ്വകലാശാലകൾ നിഷ്കർഷിക്കുന്ന സാമൂഹ്യ സേവനം മാതൃസദനത്തിൽ ചെയ്യുന്നു. 2025-26-ൽ 8 വിദ്യാർത്ഥികൾ പേഷ്യന്റ് കെയർ അസിസ്റ്റന്റായും സാമൂഹ്യ സേവനത്തിലും പങ്കെടുത്തു. ആവശ്യപ്പെട്ടാൽ സർട്ടിഫിക്കറ്റ് നൽകും.'
  ),
  outTag: b('Beyond the home', 'വീടിനു പുറത്തേക്ക്'),
  outTitle: b('Helping families nearby', 'സമീപത്തെ കുടുംബങ്ങൾക്ക് സഹായം'),
  outText: b(
    'In 2025-26 the Trust gave a monthly grocery kit to a family, bought monthly medicines for a man with a heart condition, helped with a staff member’s daughter’s wedding, and distributed Onam clothes to poor elderly mothers of Pirayiri Grama Panchayat. It also gives free medicines for chronic patients, medical equipment, and help for marriage and education.',
    '2025-26-ൽ ഒരു കുടുംബത്തിന് മാസംതോറും പലവ്യഞ്ജന കിറ്റ്, ഹൃദ്രോഗിയായ ഒരാൾക്ക് മാസംതോറും മരുന്ന്, ജീവനക്കാരിയുടെ മകളുടെ വിവാഹത്തിന് ധനസഹായം, പിരായിരി ഗ്രാമപഞ്ചായത്തിലെ നിർധന വയോജനങ്ങൾക്ക് ഓണക്കോടി എന്നിവ ട്രസ്റ്റ് നൽകി. നിത്യരോഗികൾക്ക് സൗജന്യ മരുന്ന്, ചികിത്സാ ഉപകരണങ്ങൾ, വിവാഹ-വിദ്യാഭ്യാസ ധനസഹായം എന്നിവയും നൽകുന്നു.'
  ),
};

/* ───────── AMRUTHA SADANAM ───────── */
export const amrutha = {
  hero: b('Amrutha Sadanam', 'അമൃത സദനം'),
  heroSub: b('An associated institution of Mathrusadanam, Kallekkad', 'മാതൃസദനം, കല്ലേക്കാടിന്റെ അനുബന്ധ സ്ഥാപനം'),
  whyTag: b('Why Amrutha Sadanam?', 'എന്തുകൊണ്ട് അമൃത സദനം?'),
  whyTitle: b('Old age can be lonely even in a full house', 'നിറഞ്ഞ വീട്ടിലും വാർദ്ധക്യം ഒറ്റപ്പെടാം'),
  why: b(
    'Through years of service we saw that many elderly couples live isolated lives, even within their own families. Some have money or children and still struggle without care and companionship. Amrutha Sadanam is a place where elderly couples can live together with dignity, comfort and security. It will also shelter elderly men and parents who have no children to care for them.',
    'വർഷങ്ങളുടെ സേവനത്തിലൂടെ ഞങ്ങൾ ഒരു കാര്യം തിരിച്ചറിഞ്ഞു: പല വയോജന ദമ്പതികളും സ്വന്തം കുടുംബത്തിനുള്ളിൽപ്പോലും ഒറ്റപ്പെട്ട് കഴിയുന്നു. പണവും മക്കളും ഉണ്ടായിട്ടും പരിചരണവും കൂട്ടും ഇല്ലാതെ ബുദ്ധിമുട്ടുന്നവരുണ്ട്. വയോജന ദമ്പതികൾക്ക് അന്തസ്സോടെയും സുരക്ഷിതമായും ഒരുമിച്ച് കഴിയാനുള്ള ഇടമാണ് അമൃത സദനം. ആരും സംരക്ഷിക്കാനില്ലാത്ത പുരുഷന്മാർക്കും മക്കളില്ലാത്ത വൃദ്ധമാതാപിതാക്കൾക്കും ഇവിടെ അഭയം ലഭിക്കും.'
  ),
  facts: [
    { v: '3', l: b('storey modern building', 'നിലകളുള്ള ആധുനിക കെട്ടിടം') },
    { v: '21', l: b('rooms for senior residents', 'മുറികൾ') },
    { v: '10,547', l: b('square feet', 'ചതുരശ്ര അടി') },
    { v: '₹2.5 cr', l: b('estimated cost', 'പ്രതീക്ഷിത ചെലവ്') },
  ],
  objective: b('To give elderly couples and others accommodation, food and medical care, along with attention, love and security.', 'വയോജനങ്ങൾക്ക് താമസം, ഭക്ഷണം, ചികിത്സ എന്നിവയ്ക്കൊപ്പം ശ്രദ്ധയും സ്നേഹവും സുരക്ഷയും നൽകുക.'),
  progTag: b('Progress so far', 'ഇതുവരെയുള്ള പുരോഗതി'),
  progTitle: b('Land, water and a foundation', 'സ്ഥലം, ജലം, അടിത്തറ'),
  prog: [
    { d: '2025-26', t: b('13 cents of land bought on the northern side of the home at ₹2,50,000 per cent, in the Trust’s name.', 'ഇപ്പോഴത്തെ കെട്ടിടത്തിന്റെ വടക്കുവശത്ത് സെന്റിന് ₹2,50,000 നിരക്കിൽ 13 സെന്റ് സ്ഥലം ട്രസ്റ്റിന്റെ പേരിൽ വാങ്ങി.') },
    { d: b('Jan–May 2026', '2026 ജനു–മെയ്'), t: b('A well was dug on the new land to secure drinking water.', 'കുടിവെള്ളത്തിനായി പുതിയ സ്ഥലത്ത് കിണർ നിർമ്മിച്ചു.') },
    { d: b('17 Jan 2026', '2026 ജനുവരി 17'), t: b('Bhumi Puja at 6 AM led by Sreedharan Namboothiri, with Trust members present.', 'ശ്രീധരൻ നമ്പൂതിരിയുടെ കാർമ്മികത്വത്തിൽ രാവിലെ 6 മണിക്ക് ഭൂമിപൂജ.') },
    { d: b('23 May 2026', '2026 മെയ് 23'), t: b('Foundation stone laying scheduled (Medam 10); construction of the three-storey building began in May.', 'ശിലാസ്ഥാപനം നിശ്ചയിച്ചു (മേടം 10); മെയ് മാസത്തിൽ 3 നില കെട്ടിടത്തിന്റെ നിർമ്മാണം തുടങ്ങി.') },
  ],
  helpTag: b('How you can help', 'നിങ്ങൾക്ക് എങ്ങനെ സഹായിക്കാം'),
  helpTitle: b('Build it with us', 'ഞങ്ങൾക്കൊപ്പം പടുത്തുയർത്താം'),
  help: [
    { k: 'room', t: b('Memorial room', 'സ്മാരക മുറി'), x: b('Sponsor a room in memory of your parents or relatives. Their memory will be cherished here.', 'മാതാപിതാക്കളുടെയോ ബന്ധുക്കളുടെയോ ഓർമ്മയ്ക്കായി ഒരു മുറി സ്പോൺസർ ചെയ്യാം.') },
    { k: 'build', t: b('Building materials', 'നിർമ്മാണ സാമഗ്രികൾ'), x: b('Sponsor materials needed to build the institution.', 'കെട്ടിടം പണിയാൻ ആവശ്യമായ സാമഗ്രികൾ നൽകാം.') },
    { k: 'money', t: b('Financial gift', 'സാമ്പത്തിക സഹായം'), x: b('Give an amount that suits you. Donations are eligible for tax benefit.', 'നിങ്ങളുടെ കഴിവിനനുസരിച്ച് സംഭാവന നൽകാം. നികുതി ഇളവ് ലഭിക്കും.') },
  ],
  note: b('Seva Hi Paramo Dharma: service to humanity is the highest duty.', 'സേവാ ഹി പരമോ ധർമ്മഃ: മനുഷ്യസേവയാണ് പരമമായ ധർമ്മം.'),
};

/* ───────── DONATE ───────── */
const AVAS_FOUNDATION = b('AVAS Foundation, Edathara', 'അവാസ് ഫൗണ്ടേഷൻ, എടത്തറ');
export const donate = {
  annaTitle: b('Annadanam', 'അന്നദാനം'),
  annaRules: [
    b('Sponsoring Annadanam for one day costs ₹5,000.', 'ഒരു ദിവസത്തെ അന്നദാനത്തിന് ₹5000 രൂപ.'),
    b('Food brought from outside is not permitted.', 'പുറത്തുനിന്നുള്ള ഭക്ഷണങ്ങൾ അനുവദിക്കുന്നതല്ല.'),
    b('Please send Annadanam contributions to the bank account shown here.', 'അന്നദാനത്തിന് അയക്കുന്ന സംഭാവനകൾ ഇവിടെ കാണുന്ന അക്കൗണ്ടിലേക്ക് അയക്കേണ്ടതാണ്.'),
  ],
  upiTitle: b('Scan to pay with any UPI app', 'ഏത് UPI ആപ്പ് ഉപയോഗിച്ചും സ്കാൻ ചെയ്യാം'),
  hero: b('Support our work', 'ഞങ്ങളുടെ പ്രവർത്തനത്തെ പിന്തുണയ്ക്കുക'),
  heroSub: b('Your gift feeds, heals and shelters', 'നിങ്ങളുടെ സംഭാവന ഭക്ഷണവും ചികിത്സയും അഭയവുമാകുന്നു'),
  waysTitle: b('Choose how you want to give', 'എങ്ങനെ സഹായിക്കണമെന്ന് തിരഞ്ഞെടുക്കൂ'),
  bankTag: b('Bank details', 'ബാങ്ക് വിവരങ്ങൾ'),
  bankTitle: b('Send your contribution directly', 'സംഭാവന നേരിട്ട് അയയ്ക്കാം'),
  bankText: b('Please write to us or call after you donate so we can send your receipt and 80G certificate.', 'സംഭാവന നൽകിയ ശേഷം രസീതും 80G സർട്ടിഫിക്കറ്റും ലഭിക്കാൻ ഞങ്ങളെ വിളിക്കുകയോ ഇമെയിൽ അയയ്ക്കുകയോ ചെയ്യുക.'),
  giftsTag: b('In 2025-26 we received', '2025-26-ൽ ലഭിച്ച സഹായം'),
  giftsTitle: b('Gifts that made daily life easier', 'ദൈനംദിന ജീവിതം എളുപ്പമാക്കിയ സമ്മാനങ്ങൾ'),
   gifts: [
    { i: b('Washing machine (LG)', 'വാഷിംഗ് മെഷീൻ (LG)'), f: AVAS_FOUNDATION },
    { i: b('Deep freezer and inverter battery', 'ഡീപ് ഫ്രീസറും ഇൻവെർട്ടർ ബാറ്ററിയും'), f: AVAS_FOUNDATION },
    { i: b('Heavy-duty grinder and mixer-grinder', 'ഹെവി ഡ്യൂട്ടി ഗ്രൈൻഡറും മിക്സിയും'), f: AVAS_FOUNDATION },
    { i: b('Steel vessels, cooker and non-stick cookware', 'സ്റ്റീൽ പാത്രങ്ങൾ, കുക്കർ, നോൺസ്റ്റിക്'), f: AVAS_FOUNDATION },
    { i: b('10 plastic chairs, steel bucket, iron stool', '10 പ്ലാസ്റ്റിക് ചെയർ, സ്റ്റീൽ ബക്കറ്റ്, ഇരുമ്പ് സ്റ്റൂൾ'), f: AVAS_FOUNDATION },
    { i: b('Television', 'ടെലിവിഷൻ'), f: AVAS_FOUNDATION },
    { i: b('Cupboard', 'അലമാര'), f: b('Purushothaman Nair, Pirayiri', 'പുരുഷോത്തമൻ നായർ, പിരായിരി') },
    { i: b('Iron swing', 'ഇരുമ്പ് ഊഞ്ഞാൽ'), f: b('Saji Master, Railway Nagar, Palakkad', 'സജി മാസ്റ്റർ, റെയിൽവേ നഗർ, പാലക്കാട്') },
    { i: b('6 beds for the new ICU block', 'പുതിയ ICU ബ്ലോക്കിലേക്ക് 6 കട്ടിൽ'), f: b('Dr. G. Madhava Warrier (Retired Professor, Government Victoria College) and Chandrika Teacher, Palakkad', 'ഡോ. ജി. മാധവ വാര്യർ (റിട്ട. പ്രൊഫസർ, ഗവ. വിക്ടോറിയ കോളേജ്), ചന്ദ്രിക ടീച്ചർ, പാലക്കാട്') },
    { i: b('Air conditioning', 'എയർ കണ്ടീഷണർ'), f: b('Sri. Chandrasekharan Master', 'ശ്രീ. ചന്ദ്രശേഖരൻ മാസ്റ്റർ') },
    { i: b('Television and pressure cooker', 'ടെലിവിഷനും പ്രഷർ കുക്കറും'), f: b('Balachandran, Pirayiri', 'ബാലചന്ദ്രൻ, പിരായിരി') },
    { i: b('Wooden temple and portable PA amplifier', 'വുഡൻ ടെമ്പിളും പോർട്ടബിൾ പി.എ. ആംപ്ലിഫയറും'), f: b('Madhavan, Manalmantha, Kalpathy', 'മാധവൻ, മണൽമന്ത, കൽപ്പാത്തി') },
    { i: b('Water heater', 'വാട്ടർ ഹീറ്റർ'), f: b('Ashok Kumar, Coimbatore', 'അശോക് കുമാർ, കോയമ്പത്തൂർ') },
    { i: b('Air conditioner', 'എയർ കണ്ടീഷണർ'), f: b('P.K. Das Hospital, Vaniamkulam', 'പി.കെ. ദാസ് ഹോസ്പിറ്റൽ, വാണിയംകുളം') },
  ],
  monthlyLabel: b('Monthly contributors', 'മാസംതോറും സംഭാവന നൽകുന്നവർ'),
  monthly: [
    b('Raghu', 'രഘു'),
    b('AVAS Foundation', 'അവാസ് ഫൗണ്ടേഷൻ'),
    b('Dhanalakshmi Bose', 'ധനലക്ഷ്മി ബോസ്'),
    b('M. P. Haridas', 'എം. പി. ഹരിദാസ്'),
    b('Sushmita Gandhi', 'സുസ്മിത ഗാന്ധി'),
    b('Vivek', 'വിവേക്'),
    b('Chandrasekharan', 'ചന്ദ്രശേഖരൻ'),
  ],
  riceLabel: b('Monthly rice donors', 'മാസംതോറും അരി നൽകുന്നവർ'),
  rice: [
    b('AVAS Foundation', 'അവാസ് ഫൗണ്ടേഷൻ'),
    b('Anoop Nagaripuram', 'അനൂപ് നഗരിപുരം'),
    b('Pramod Radhakrishnan, Chandranagar', 'പ്രമോദ് രാധാകൃഷ്ണൻ, ചന്ദ്രനഗർ'),
    b('Sudheer, Railway Colony', 'സുധീർ, റെയിൽവേ കോളനി'),
    b('Vihan Naisha Chandrakala Shah, Kozhikode', 'വിഹാൻ നൈഷ ചന്ദ്രകല ഷാ, കോഴിക്കോട്'),
  ],
};

/* ───────── CONTACT ───────── */
export const contactPage = {
  hero: b('Contact us', 'ബന്ധപ്പെടുക'),
  heroSub: b('Visit, call or write. Visitors are always welcome.', 'സന്ദർശിക്കാം, വിളിക്കാം, എഴുതാം. സന്ദർശകർക്ക് എപ്പോഴും സ്വാഗതം.'),
  addr: b('Address', 'വിലാസം'), phone: b('Phone', 'ഫോൺ'), mail: b('Email', 'ഇമെയിൽ'),
  formTitle: b('Send us a message', 'ഒരു സന്ദേശം അയയ്ക്കൂ'),
  name: b('Your name', 'നിങ്ങളുടെ പേര്'), tel: b('Phone number', 'ഫോൺ നമ്പർ'), email: b('Email address', 'ഇമെയിൽ വിലാസം'),
  msg: b('How can we help? For example, a visit, admission or a donation.', 'എങ്ങനെ സഹായിക്കണം? സന്ദർശനം, പ്രവേശനം, സംഭാവന തുടങ്ങിയവ.'),
  send: b('Send message', 'സന്ദേശം അയയ്ക്കുക'),
  subject: b('Enquiry from the website', 'വെബ്സൈറ്റ് വഴിയുള്ള അന്വേഷണം'),
  visit: b('Admission and visits: please call ahead so we can reserve a room and be ready to welcome you.', 'പ്രവേശനത്തിനും സന്ദർശനത്തിനും മുൻകൂട്ടി വിളിക്കുക; മുറി ബുക്ക് ചെയ്ത് സ്വീകരിക്കാൻ ഞങ്ങൾ തയ്യാറാകും.'),
  openMap: b('Open in Google Maps', 'ഗൂഗിൾ മാപ്പിൽ കാണുക'),
};

export const footer = {
  about: b('A registered charitable trust sheltering destitute mothers at Kallekkad, Palakkad since 2012.', '2012 മുതൽ പാലക്കാട് കല്ലേക്കാട് അശരണരായ അമ്മമാർക്ക് അഭയം നൽകുന്ന രജിസ്റ്റർ ചെയ്ത ചാരിറ്റബിൾ ട്രസ്റ്റ്.'),
  ctaTitle: b('A day’s meal for a mother costs little and means a lot', 'ഒരമ്മയുടെ ഒരു ദിവസത്തെ ഭക്ഷണം ചെറിയ തുക, വലിയ പുണ്യം'),
  affil: b('Affiliated with Dr. Hedgewar Janma Shatabdi Seva Trust and Deseeya Seva Bharathi', 'ഡോ. ഹെഡ്ഗേവാർ ജന്മശതാബ്ദി സേവാ ട്രസ്റ്റ്, ദേശീയ സേവാഭാരതി എന്നിവയുമായി അഫിലിയേറ്റ് ചെയ്തത്'),
};

/* ───────── ACTIVITIES 2025-26 (dates from the Malayalam original report) ───────── */
export const events = [
  { d: '2025-04-14', cat: 'culture', img: 86, title: b('Vishu Kani and Kaineettam', 'വിഷുക്കണിയും വിഷുക്കൈനീട്ടവും'), text: b('Vishu Kani viewing and the giving of Vishu Kaineettam to the mothers.', 'വിഷുക്കണി ദർശനവും അമ്മമാർക്ക് വിഷുക്കൈനീട്ട വിതരണവും നടത്തി.') },
  { d: '2025-05-11', cat: 'health', star: 1, img: 11, title: b('Mother’s Day health awareness', 'മാതൃദിന ആരോഗ്യ ബോധവൽക്കരണം'), text: b('Dr. Reshma, Dr. Anjana and Dr. Bindu of the Palakkad Obstetrics & Gynecological Society held a free awareness session and health check-up.', 'പാലക്കാട് ഒബ്സ്റ്റട്രിക്സ് & ഗൈനക്കോളജിക്കൽ സൊസൈറ്റിയിലെ ഡോ. രേഷ്മ, ഡോ. അഞ്ജന, ഡോ. ബിന്ദു എന്നിവർ സൗജന്യ ബോധവൽക്കരണവും ആരോഗ്യ പരിശോധനയും നടത്തി.') },
  { d: '2025-05-20', cat: 'observance', img: 12, title: b('Pledge for the elderly', 'വയോജന പ്രതിജ്ഞ'), text: b('As directed by the Kerala Social Justice Department, office bearers, residents and staff took the pledge together.', 'സാമൂഹ്യനീതി വകുപ്പിന്റെ നിർദ്ദേശപ്രകാരം ഭാരവാഹികളും അന്തേവാസികളും ജീവനക്കാരും പ്രതിജ്ഞ ചൊല്ലി.') },
  { d: '2025-06-10', cat: 'health', img: 67, title: b('Monsoon disease prevention camp', 'മഴക്കാല രോഗ പ്രതിരോധ ക്യാമ്പ്'), text: b('Awareness class and camp by the Pirayiri Panchayat Ayurveda Dispensary and National AYUSH Mission wellness centre.', 'പിരായിരി പഞ്ചായത്ത് ആയുർവേദ ഡിസ്പെൻസറി, നാഷണൽ ആയുഷ് മിഷൻ വെൽനെസ്സ് സെന്റർ എന്നിവരുടെ ക്യാമ്പും ക്ലാസും.') },
  { d: '2025-06-21', cat: 'health', img: 72, title: b('International Yoga Day', 'അന്താരാഷ്ട്ര യോഗാദിനം'), text: b('Yoga trainer Dr. Reena trained the mothers and staff.', 'യോഗ ട്രെയിനർ ഡോ. റീന അമ്മമാർക്കും ജീവനക്കാർക്കും പരിശീലനം നൽകി.') },
  { d: '2025-07-24', cat: 'spiritual', img: 15, title: b('Karkidaka Vavu Bali Tharpanam', 'കർക്കിടകവാവ് ബലിതർപ്പണം'), text: b('Facilities for Bali Tharpanam, attended by the mothers, office bearers and the public.', 'അമ്മമാരും ഭാരവാഹികളും പൊതുജനങ്ങളും പങ്കെടുത്ത ബലിതർപ്പണ ചടങ്ങ്.') },
  { d: '2025-08-10', cat: 'spiritual', star: 1, img: 91, title: b('Nalambala Yatra', 'നാലമ്പല യാത്ര'), text: b('During Ramayana month the mothers, staff and office bearers visited the temples at Thiruvilwamala, Kuzhalmannam (Bharata) and Kuthannur (Sathrughna).', 'രാമായണ മാസത്തിൽ തിരുവില്വാമല, കുഴൽമന്ദം (ഭരത), കുത്തന്നൂർ (ശത്രുഘ്നസ്വാമി) ക്ഷേത്രങ്ങളിൽ ദർശനം നടത്തി.') },
  { d: '2025-08-15', cat: 'observance', img: 65, title: b('79th Independence Day', '79-ാം സ്വാതന്ത്ര്യദിനം'), text: b('Chairman Sri Krishnettan hoisted the flag. Retd. Colonel M. K. Chandrasekharan and his wife were guests of honour.', 'ചെയർമാൻ ശ്രീ. കൃഷ്ണേട്ടൻ പതാക ഉയർത്തി. റിട്ട. കേണൽ എം. കെ. ചന്ദ്രശേഖരനും പത്നിയും വിശിഷ്ടാതിഥികളായി.') },
  { d: '2025-08-18', cat: 'spiritual', img: 18, title: b('Puranic stories by Sri Guruprasad', 'ശ്രീ. ഗുരുപ്രസാദിന്റെ പുരാണകഥകൾ'), text: b('Yoga Acharya and storyteller Sri Guruprasad told moral stories from the Puranas.', 'യോഗാചാര്യനും സ്റ്റോറി ടെല്ലറുമായ ശ്രീ. ഗുരുപ്രസാദ് പുരാണ കഥകൾ അവതരിപ്പിച്ചു.') },
  { d: '2025-08-22', cat: 'culture', img: 53, title: b('Vinayaka Chaturthi', 'വിനായക ചതുർത്ഥി'), text: b('AVAS Foundation, Edathara offered a clay Ganesha idol, immersed in the river on Chaturthi.', 'എടത്തറ ആവാസ് ഫൗണ്ടേഷൻ കളിമണ്ണിൽ തീർത്ത ഗണേശവിഗ്രഹം സമർപ്പിച്ചു; ചതുർത്ഥി ദിനത്തിൽ പുഴയിൽ നിമജ്ജനം ചെയ്തു.') },
  { d: '2025-08-27', cat: 'community', img: 35, title: b('Mepparamba school visit', 'മേപ്പറമ്പ് സ്കൂൾ സന്ദർശനം'), text: b('Students and teachers of Mepparamba Govt. UP School (Manorama Nallapadam) visited and performed.', 'മേപ്പറമ്പ് ഗവ. യു.പി. സ്കൂളിലെ (മനോരമ നല്ലപാഠം) കുട്ടികളും അധ്യാപകരും കലാപരിപാടികളുമായി എത്തി.') },
  { d: '2025-09-04', cat: 'charity', img: 30, title: b('Onam clothes for elderly mothers', 'ഓണക്കോടി വിതരണം'), text: b('Onam clothes were given to poor elderly mothers of Pirayiri Grama Panchayat by the Vice Chairperson, Treasurer and Secretary.', 'പിരായിരി ഗ്രാമപഞ്ചായത്തിലെ നിർധന വയോജനങ്ങൾക്ക് വൈസ് ചെയർപേഴ്സൺ, ട്രഷറർ, സെക്രട്ടറി എന്നിവർ ഓണക്കോടി നൽകി.') },
  { d: '2025-09-05', cat: 'culture', star: 1, img: 22, title: b('Thiruvonam feast', 'തിരുവോണം'), text: b('AVAS Foundation gave Onam clothes. The mothers performed Kaikottikali and enjoyed an Onasadya.', 'AVAS ഫൗണ്ടേഷൻ ഓണക്കോടി നൽകി. അമ്മമാരുടെ കൈകൊട്ടിക്കളിയും ഓണസദ്യയും ഉണ്ടായിരുന്നു.') },
  { d: '2025-09-08', cat: 'health', img: 23, title: b('Free women’s health camp', 'സൗജന്യ സ്ത്രീരോഗ നിർണ്ണയ ക്യാമ്പ്'), text: b('Held with the Homoeopathy Department, Pirayiri Panchayat and Model Homoeo Dispensary.', 'ഹോമിയോപ്പതി വകുപ്പ്, പിരായിരി ഗ്രാമപഞ്ചായത്ത്, മാതൃക ഹോമിയോ ഡിസ്പെൻസറി എന്നിവരുടെ സംയുക്ത സംരംഭം.') },
  { d: '2025-09-10', cat: 'culture', img: 66, title: b('Balagokulam Flag Day', 'ബാലഗോകുലം പതാകദിനം'), text: b('Mothers joined the Sreekrishna Jayanthi Flag Day led by Balagokulam, Palakkad.', 'ശ്രീകൃഷ്ണജയന്തിയോടനുബന്ധിച്ച് ബാലഗോകുലം പാലക്കാട് ജില്ലയുടെ പതാകദിനത്തിൽ അമ്മമാർ പങ്കെടുത്തു.') },
  { d: '2025-10-02', cat: 'spiritual', img: 25, title: b('Navaratri pujas and Vidyarambham', 'നവരാത്രി പൂജയും വിദ്യാരംഭവും'), text: b('Ayudha Puja, Saraswati Puja and Vidyarambham led by Omana Amma, a resident.', 'അന്തേവാസിയായ ഓമന അമ്മയുടെ നേതൃത്വത്തിൽ ആയുധപൂജ, സരസ്വതി പൂജ, വിദ്യാരംഭം.') },
  { d: '2025-10-20', cat: 'culture', img: 14, title: b('Diwali of lamps', 'ദീപാവലി'), text: b('The mothers lit rows of lamps to celebrate Diwali.', 'അമ്മമാർ നിരനിരയായി ദീപം തെളിച്ച് ദീപാവലി ആഘോഷിച്ചു.') },
  { d: '2025-10-24', cat: 'observance', img: 27, title: b('International Day of Older Persons', 'അന്താരാഷ്ട്ര വയോജന ദിനം'), text: b('Six mothers joined the Social Justice Department programme at Kodumbu Panchayat Convention Centre.', 'കൊടുമ്പ് പഞ്ചായത്ത് കൺവെൻഷൻ സെന്ററിലെ സാമൂഹ്യനീതി വകുപ്പ് പരിപാടിയിൽ 6 അമ്മമാർ പങ്കെടുത്തു.') },
  { d: '2025-11-14', cat: 'community', star: 1, img: 83, title: b('Children’s Day visit', 'ശിശുദിന സന്ദർശനം'), text: b('Pre-KG children from Mepparambu Heavens School came dressed as doctors, teachers and soldiers, and the mothers welcomed them with joy.', 'മേപ്പറമ്പ് ഹെവൻസ് സ്കൂളിലെ പ്രീ കെ.ജി. കുട്ടികൾ ഡോക്ടർ, ടീച്ചർ, പട്ടാളക്കാരൻ വേഷങ്ങളിൽ എത്തി; അമ്മമാർ സന്തോഷത്തോടെ സ്വീകരിച്ചു.') },
  { d: '2025-12-29', cat: 'spiritual', star: 1, img: 91, title: b('Mandala season bhajan', 'മണ്ഡലകാല ഭജന'), text: b('About fifty Ayyappa devotees of Kallekkad sang bhajans. A second bhajan by Sri Sriram marked Balagokulam Flag Day.', 'കല്ലേക്കാട്ടെ അമ്പതോളം അയ്യപ്പഭക്തർ ഭജന നടത്തി. ബാലഗോകുലം പതാകദിനത്തോടനുബന്ധിച്ച് ശ്രീ. ശ്രീറാമിന്റെ ഭജനയും നടന്നു.') },
  { d: '2025-12-31', cat: 'community', img: 30, title: b('New Year celebration', 'പുതുവത്സരാഘോഷം'), text: b('Sri Sudheer and Smt. Usha of Nakshatra Pre-school, Palakkad, with teachers, held games and gave prizes.', 'നക്ഷത്ര പ്രീ സ്കൂൾ ഡയറക്ടർ ശ്രീ. സുധീറും പത്നി ഉഷയും അധ്യാപകരും വിനോദപരിപാടികളും സമ്മാനദാനവും നടത്തി.') },
  { d: '2026-01-17', cat: 'project', img: 46, title: b('Bhumi Puja for the new building', 'പുതിയ കെട്ടിടത്തിന്റെ ഭൂമിപൂജ'), text: b('Performed at 6 AM by Sreedharan Namboothiri with Trust members present.', 'ശ്രീധരൻ നമ്പൂതിരിയുടെ കാർമ്മികത്വത്തിൽ രാവിലെ 6 മണിക്ക് ട്രസ്റ്റ് അംഗങ്ങളുടെ സാന്നിധ്യത്തിൽ നടന്നു.') },
  { d: '2026-01-24', cat: 'community', img: 32, title: b('Welcome for Panchayat members', 'ജനപ്രതിനിധികൾക്ക് സ്വീകരണം'), text: b('Reception and felicitation for the elected President, Vice President and members of Pirayiri Grama Panchayat.', 'പിരായിരി ഗ്രാമപഞ്ചായത്ത് പ്രസിഡന്റ്, വൈസ് പ്രസിഡന്റ്, അംഗങ്ങൾ എന്നിവർക്ക് സ്വീകരണവും അനുമോദനവും.') },
  { d: '2026-02-07', cat: 'project', img: 86, title: b('Gift for the building fund', 'കെട്ടിടനിർമ്മാണ ഫണ്ടിലേക്ക് സഹായം'), text: b('Chairman Sri P. N. Krishnankutty received a contribution from Sri Madhavan, Kalpathy.', 'ചെയർമാൻ ശ്രീ. പി. എൻ. കൃഷ്ണൻകുട്ടി ശ്രീ. മാധവൻ കൽപ്പാത്തിയിൽ നിന്ന് സഹായം ഏറ്റുവാങ്ങി.') },
  { d: '2026-02-13', cat: 'community', img: 45, title: b('Bharathi Theertha Vidyalayam visit', 'ഭാരതി തീർത്ഥ വിദ്യാലയം സന്ദർശനം'), text: b('Teachers and students of Manorama Nallapadam group performed short cultural programmes.', 'മനോരമ നല്ലപാഠം ഗ്രൂപ്പിലെ അധ്യാപകരും വിദ്യാർത്ഥികളും കലാപരിപാടികൾ അവതരിപ്പിച്ചു.') },
  { d: '2026-02-21', cat: 'spiritual', img: 26, title: b('Meditation and personality class', 'ധ്യാന പരിശീലനവും വ്യക്തിത്വ വികസന ക്ലാസും'), text: b('Sister Padmini of the Brahma Kumaris Rajyoga Meditation Centre, Palakkad, taught the mothers.', 'പാലക്കാട് ബ്രഹ്മകുമാരീസ് രാജയോഗ മെഡിറ്റേഷൻ സെന്ററിലെ സിസ്റ്റർ പദ്മിനി അമ്മമാർക്ക് ക്ലാസ് നൽകി.') },
  { d: '2026-03-10', cat: 'health', img: 17, title: b('Health and eye check-up camp', 'ആരോഗ്യ-നേത്ര പരിശോധന ക്യാമ്പ്'), text: b('AVAS Foundation with AVITIS Hospital and The Eye Foundation, Palakkad.', 'AVAS ഫൗണ്ടേഷൻ, AVITIS ഹോസ്പിറ്റൽ, ദി ഐ ഫൗണ്ടേഷൻ എന്നിവരുടെ സഹകരണത്തോടെ.') },
];