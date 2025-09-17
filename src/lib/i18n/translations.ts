export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
] as const;

export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number]['code'];

export const TRANSLATIONS = {
  // Navigation and Common
  'smart_tourist_platform': {
    en: 'Smart Tourist Platform',
    hi: 'स्मार्ट टूरिस्ट प्लेटफॉर्म',
    ta: 'ஸ்மார்ட் டூரிஸ்ட் பிளாட்ஃபார்ம்',
    te: 'స్మార్ట్ టూరిస్ట్ ప్లాట్‌ఫామ్',
    kn: 'ಸ್ಮಾರ್ಟ್ ಟೂರಿಸ್ಟ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್',
    ml: 'സ്മാർട്ട് ടൂറിസ്റ്റ് പ്ലാറ്റ്ഫോം'
  },
  'home': {
    en: 'Home',
    hi: 'घर',
    ta: 'வீடு',
    te: 'హోమ్',
    kn: 'ಮನೆ',
    ml: 'ഹോം'
  },
  'services': {
    en: 'Services',
    hi: 'सेवाएं',
    ta: 'சேவைகள்',
    te: 'సేవలు',
    kn: 'ಸೇವೆಗಳು',
    ml: 'സേവനങ്ങൾ'
  },
  'dashboard': {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    ta: 'டாஷ்போர்டு',
    te: 'డ్యాష్‌బోర్డ్',
    kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    ml: 'ഡാഷ്ബോർഡ്'
  },
  'kyc_verification': {
    en: 'KYC Verification',
    hi: 'केवाईसी सत्यापन',
    ta: 'KYC சரிபார்ப்பு',
    te: 'KYC వెరిఫికేషన్',
    kn: 'KYC ಪರಿಶೀಲನೆ',
    ml: 'KYC വെരിഫിക്കേഷൻ'
  },
  'authority_panel': {
    en: 'Authority Panel',
    hi: 'प्राधिकरण पैनल',
    ta: 'அதிகார குழு',
    te: 'అధికార ప్యానెల్',
    kn: 'ಅಧಿಕಾರ ಫಲಕ',
    ml: 'അതോറിറ്റി പാനൽ'
  },
  'incident_vault': {
    en: 'Incident Vault',
    hi: 'घटना तिजोरी',
    ta: 'சம்பவ பெட்டகம்',
    te: 'ఘటన వాల్ట్',
    kn: 'ಘಟನೆಯ ವಾಲ್ಟ್',
    ml: 'ഇൻസിഡന്റ് വാൾട്ട്'
  },
  'about': {
    en: 'About',
    hi: 'के बारे में',
    ta: 'பற்றி',
    te: 'గురించి',
    kn: 'ಬಗ್ಗೆ',
    ml: 'സംബന്ധിച്ച്'
  },
  'contact': {
    en: 'Contact',
    hi: 'संपर्क',
    ta: 'தொடர்பு',
    te: 'సంప్రదించండి',
    kn: 'ಸಂಪರ್ಕ',
    ml: 'ബന്ധപ്പെടുക'
  },
  'platform': {
    en: 'Platform',
    hi: 'प्लेटफॉर्म',
    ta: 'பிளாட்ஃபார்ம்',
    te: 'ప్లాట్‌ఫామ్',
    kn: 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್',
    ml: 'പ്ലാറ്റ്ഫോം'
  },
  'admin': {
    en: 'Admin',
    hi: 'व्यवस्थापक',
    ta: 'நிர்வாகி',
    te: 'అడ్మిన్',
    kn: 'ನಿರ್ವಾಹಕ',
    ml: 'അഡ്മിൻ'
  },
  'info': {
    en: 'Info',
    hi: 'जानकारी',
    ta: 'தகவல்',
    te: 'సమాచారం',
    kn: 'ಮಾಹಿತಿ',
    ml: 'വിവരം'
  },
  'neural_network': {
    en: 'Neural Network',
    hi: 'न्यूरल नेटवर्क',
    ta: 'நியூரல் நெட்வொர்க்',
    te: 'న్యూరల్ నెట్‌వర్క్',
    kn: 'ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್',
    ml: 'ന്യൂറൽ നെറ്റ്‌വർക്ക്'
  },
  'neural_network_active': {
    en: 'Neural Network Active',
    hi: 'न्यूरल नेटवर्क सक्रिय',
    ta: 'நியூரல் நெட்வொர்க் செயல்படுகிறது',
    te: 'న్యూరల్ నెట్‌వర్క్ యాక్టివ్',
    kn: 'ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್ ಸಕ್ರಿಯ',
    ml: 'ന്യൂറൽ നെറ്റ്‌വർക്ക് ആക്ടീവ്'
  },
  'digital_tourist_id': {
    en: 'Digital Tourist ID',
    hi: 'डिजिटल टूरिस्ट आईडी',
    ta: 'டிஜிட்டல் டூரிஸ்ட் ஐடி',
    te: 'డిజిటల్ టూరిస్ట్ ఐడి',
    kn: 'ಡಿಜಿಟಲ್ ಟೂರಿಸ್ಟ್ ಐಡಿ',
    ml: 'ഡിജിറ്റൽ ടൂറിസ്റ്റ് ഐഡി'
  },
  'welcome': {
    en: 'Welcome',
    hi: 'स्वागत है',
    ta: 'வரவേற்கிறோம்',
    te: 'స్వాగతం',
    kn: 'ಸ್ವಾಗತ',
    ml: 'സ്വാഗതം'
  },
  'safety_first': {
    en: 'Your safety is our priority',
    hi: 'आपकी सुरक्षा हमारी प्राथमिकता है',
    ta: 'உங்கள் பாதுகாப்பு எங்கள் முன்னுரிமை',
    te: 'మీ భద్రత మా ప్రాధాన్యత',
    kn: 'ನಿಮ್ಮ ಸುರಕ್ಷತೆ ನಮ್ಮ ಆದ್ಯತೆ',
    ml: 'നിങ്ങളുടെ സുരക്ഷ ഞങ്ങളുടെ മുൻഗണന'
  },

  // KYC Form
  'first_name': {
    en: 'First Name',
    hi: 'पहला नाम',
    ta: 'முதல் பெயர்',
    te: 'మొదటి పేరు',
    kn: 'ಮೊದಲ ಹೆಸರು',
    ml: 'ആദ്യ നാമം'
  },
  'last_name': {
    en: 'Last Name',
    hi: 'अंतिम नाम',
    ta: 'கடைசி பெயர்',
    te: 'చివరి పేరు',
    kn: 'ಕೊನೆಯ ಹೆಸರು',
    ml: 'അവസാന നാമം'
  },
  'email_address': {
    en: 'Email Address',
    hi: 'ईमेल पता',
    ta: 'மின்னஞ்சல் முகவரி',
    te: 'ఇమెయిల్ చిరునామా',
    kn: 'ಇಮೇಲ್ ವಿಳಾಸ',
    ml: 'ഇമെയിൽ വിലാസം'
  },
  'phone_number': {
    en: 'Phone Number',
    hi: 'फोन नंबर',
    ta: 'தொலைபேசி எண்',
    te: 'ఫోన్ నంబర్',
    kn: 'ಫೋನ್ ನಂಬರ್',
    ml: 'ഫോൺ നമ്പർ'
  },
  'nationality': {
    en: 'Nationality',
    hi: 'राष्ट्रीयता',
    ta: 'தேசியம்',
    te: 'జాతీయత',
    kn: 'ರಾಷ್ಟ್ರೀಯತೆ',
    ml: 'ദേശീയത'
  },

  // Safety and Alerts
  'emergency': {
    en: 'Emergency',
    hi: 'आपातकाल',
    ta: 'அவசரநிலை',
    te: 'అత్యవసరం',
    kn: 'ತುರ್ತು',
    ml: 'അടിയന്തിരം'
  },
  'panic_button': {
    en: 'Panic Button',
    hi: 'पैनिक बटन',
    ta: 'பீதி பொத்தான்',
    te: 'పానిక్ బటన్',
    kn: 'ಪ್ಯಾನಿಕ್ ಬಟನ್',
    ml: 'പാനിക് ബട്ടൺ'
  },
  'help': {
    en: 'Help',
    hi: 'मदद',
    ta: 'உதவி',
    te: 'సహాయం',
    kn: 'ಸಹಾಯ',
    ml: 'സഹായം'
  },
  'safe_zone': {
    en: 'Safe Zone',
    hi: 'सुरक्षित क्षेत्र',
    ta: 'பாதுகாப்பான பகுதி',
    te: 'భద్రమైన ప్రాంతం',
    kn: 'ಸುರಕ್ಷಿತ ವಲಯ',
    ml: 'സുരക്ഷിത മേഖല'
  },
  'restricted_zone': {
    en: 'Restricted Zone',
    hi: 'प्रतिबंधित क्षेत्र',
    ta: 'தடைசெய்யப்பட்ட பகுதி',
    te: 'నిషేధిత ప్రాంతం',
    kn: 'ನಿಷೇಧಿತ ವಲಯ',
    ml: 'നിയന്ത്രിത മേഖല'
  },

  // Dashboard
  'tourist_dashboard': {
    en: 'Tourist Dashboard',
    hi: 'टूरिस्ट डैशबोर्ड',
    ta: 'சுற்றுலா டாஷ்போர்டு',
    te: 'టూరిస్ట్ డ్యాష్‌బోర్డ్',
    kn: 'ಟೂರಿಸ್ಟ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    ml: 'ടൂറിസ്റ്റ് ഡാഷ്ബോർഡ്'
  },
  'current_location': {
    en: 'Current Location',
    hi: 'वर्तमान स्थान',
    ta: 'தற்போதைய இருப்பிடம்',
    te: 'ప్రస్తుత స్థానం',
    kn: 'ಪ್ರಸ್ತುತ ಸ್ಥಳ',
    ml: 'നിലവിലെ സ്ഥാനം'
  },
  'ai_assistant': {
    en: 'AI Assistant',
    hi: 'AI सहायक',
    ta: 'AI உதவியாளர்',
    te: 'AI అసిస్టంట్',
    kn: 'AI ಸಹಾಯಕ',
    ml: 'AI അസിസ്റ്റന്റ്'
  },

  // Chat
  'type_message': {
    en: 'Type your message...',
    hi: 'अपना संदेश टाइप करें...',
    ta: 'உங்கள் செய்தியை தட்டச்சு செய்யுங்கள்...',
    te: 'మీ సందేశాన్ని టైప్ చేయండి...',
    kn: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...',
    ml: 'നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...'
  },
  'send': {
    en: 'Send',
    hi: 'भेजें',
    ta: 'அனுப்பு',
    te: 'పంపు',
    kn: 'ಕಳುಹಿಸಿ',
    ml: 'അയയ്ക്കുക'
  },
  'voice_input': {
    en: 'Voice Input',
    hi: 'आवाज इनपुट',
    ta: 'குரல் உள்ளீடு',
    te: 'వాయిస్ ఇన్‌పుట్',
    kn: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್',
    ml: 'വോയ്സ് ഇൻപുട്ട്'
  }
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS;

export function getTranslation(key: TranslationKey, language: SupportedLanguage): string {
  return TRANSLATIONS[key][language] || TRANSLATIONS[key]['en'];
}

export function translateUI(key: TranslationKey, language: SupportedLanguage): string {
  return getTranslation(key, language);
}