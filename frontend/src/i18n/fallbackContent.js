// Used only if the Django API call fails (e.g. backend not running yet).
// Keeps the site fully functional and demo-able on the frontend alone.
// Order and flags mirror core/management/commands/seed_data.py.

export const fallbackLanguages = [
  { id: 1, code: 'en', name_en: 'English', native_name: 'English', flag_emoji: '🌍', is_rtl: false, order: 1 },
  { id: 2, code: 'am', name_en: 'Amharic', native_name: 'አማርኛ', flag_emoji: '🇪🇹', is_rtl: false, order: 2 },
  { id: 3, code: 'ar', name_en: 'Arabic', native_name: 'العربية', flag_emoji: '🇸🇦', is_rtl: true, order: 3 },
  { id: 4, code: 'fr', name_en: 'French', native_name: 'Français', flag_emoji: '🇫🇷', is_rtl: false, order: 4 },
  { id: 5, code: 'ha', name_en: 'Hausa', native_name: 'Harshen Hausa', flag_emoji: '🇳🇬', is_rtl: false, order: 5 },
  { id: 6, code: 'ln', name_en: 'Lingala', native_name: 'Lingála', flag_emoji: '🇨🇩', is_rtl: false, order: 6 },
  { id: 7, code: 'pt', name_en: 'Portuguese', native_name: 'Português', flag_emoji: '🇵🇹', is_rtl: false, order: 7 },
  { id: 8, code: 'es', name_en: 'Spanish', native_name: 'Español', flag_emoji: '🇪🇸', is_rtl: false, order: 8 },
  { id: 9, code: 'sw', name_en: 'Swahili', native_name: 'Kiswahili', flag_emoji: '🇰🇪', is_rtl: false, order: 9 },
  { id: 10, code: 'yo', name_en: 'Yoruba', native_name: 'Yorùbá', flag_emoji: '🇳🇬', is_rtl: false, order: 10 },
  { id: 11, code: 'rw', name_en: 'Kinyarwanda', native_name: 'Ikinyarwanda', flag_emoji: '🇷🇼', is_rtl: false, order: 11 },
  { id: 12, code: 'lg', name_en: 'Luganda', native_name: 'Luganda', flag_emoji: '🇺🇬', is_rtl: false, order: 12 },
  { id: 13, code: 'om', name_en: 'Oromo', native_name: 'Afaan Oromoo', flag_emoji: '🇪🇹', is_rtl: false, order: 13 },
  { id: 14, code: 'hi', name_en: 'Hindi', native_name: 'हिन्दी', flag_emoji: '🇮🇳', is_rtl: false, order: 14 },
  { id: 15, code: 'zh', name_en: 'Mandarin Chinese', native_name: '中文', flag_emoji: '🇨🇳', is_rtl: false, order: 15 },
];

export const fallbackServices = [
  { id: 1, icon: 'mic', title: 'Voice Translation', description: 'Speak naturally and hear your words carried over into the other language in real time.' },
  { id: 2, icon: 'text', title: 'Text Translation', description: 'Paste or type any message and get an accurate, context-aware translation instantly.' },
  { id: 3, icon: 'chat', title: 'Live Conversation Mode', description: 'Hold a two-way conversation with someone who speaks a different language, turn by turn.' },
  { id: 4, icon: 'camera', title: 'Camera Translation', description: 'Point your camera at a sign, menu, or document and see the translation overlaid instantly.' },
  { id: 5, icon: 'text', title: 'Travel Phrasebook', description: 'Save the phrases you use most, with pronunciation hints and cultural notes for each place you visit.' },
  { id: 6, icon: 'document', title: 'Document Translation', description: 'Upload a document and get a formatted translation back, ready to share.' },
];

export const fallbackTestimonials = [
  { id: 1, author_name: 'Amina K.', author_role: 'Nairobi, Kenya', language_code: 'sw', quote: 'YasTalk let me talk to my supplier in Kinshasa without either of us switching to English.' },
  { id: 2, author_name: 'Jean-Paul M.', author_role: 'Kinshasa, DRC', language_code: 'ln', quote: 'Nasepeli Lingala mpe azali koyoka na Falansé na tango moko. Ezali kokamwisa!' },
  { id: 3, author_name: 'Yousef A.', author_role: 'Cairo, Egypt', language_code: 'ar', quote: 'ترجمة فورية ودقيقة، حتى في المكالمات الصوتية. غيّرت طريقة تواصلي مع فريقي.' },
  { id: 4, author_name: 'Selam T.', author_role: 'Addis Ababa, Ethiopia', language_code: 'am', quote: 'የድምጽ ትርጉሙ በጣም ፈጣን ነው። ከወንድሜ ጋር ያለ ማቋረጥ መነጋገር ችያለሁ።' },
  { id: 5, author_name: 'Adaeze O.', author_role: 'Lagos, Nigeria', language_code: 'yo', quote: 'Mo lè bá àwọn òbí mi sọ̀rọ̀ ní Yorùbá, kí ẹ̀rọ náà sì túmọ̀ sí Gẹ̀ẹ́sì.' },
];
