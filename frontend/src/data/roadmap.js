// Languages that follow the launch set. Shared by the /languages page and the home teaser.
// Native names are shown in their own script so the teaser feels real, not like a list of country names.

export const NEXT_PHASE = [
  { name: 'Mandarin', native: '中文', region: 'China and East Asia', rtl: false },
  { name: 'Hindi', native: 'हिन्दी', region: 'India', rtl: false },
  { name: 'Russian', native: 'Русский', region: 'Russia and Central Asia', rtl: false },
  { name: 'German', native: 'Deutsch', region: 'Central Europe', rtl: false },
  { name: 'Italian', native: 'Italiano', region: 'Southern Europe', rtl: false },
  { name: 'Luganda', native: 'Luganda', region: 'Uganda', rtl: false },
  { name: 'Kinyarwanda', native: 'Ikinyarwanda', region: 'Rwanda', rtl: false },
  { name: 'Kirundi', native: 'Ikirundi', region: 'Burundi', rtl: false },
  { name: 'Oromo', native: 'Afaan Oromoo', region: 'Ethiopia and the Horn', rtl: false },
  { name: 'Somali', native: 'Soomaali', region: 'Somalia and the Horn', rtl: false },
];

// Where each launch language is mostly spoken. Keyed by code.
export const LIVE_REGION = {
  en: 'Global',
  am: 'Ethiopia and the Horn',
  ar: 'Middle East and North Africa',
  fr: 'West and Central Africa, Europe',
  ha: 'West Africa and the Sahel',
  ln: 'DRC and the Congo Basin',
  pt: 'Lusophone Africa, Europe, Brazil',
  es: 'Spain, Latin America, Equatorial Guinea',
  sw: 'East Africa and beyond',
  yo: 'Nigeria, Benin and the diaspora',
};

// Tailwind dot colours matching the language cards on the home page.
export const LIVE_DOT = {
  en: 'bg-sky',
  am: 'bg-[#7c9b3f]',
  ar: 'bg-[#e0712e]',
  fr: 'bg-leaf',
  ha: 'bg-[#b07a2a]',
  ln: 'bg-lagoon',
  pt: 'bg-[#2f7d5c]',
  es: 'bg-[#c8553d]',
  sw: 'bg-gold',
  yo: 'bg-[#8a5d00]',
};
