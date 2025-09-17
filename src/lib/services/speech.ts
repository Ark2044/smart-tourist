export interface SpeechRecognitionOptions {
  language?: string;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
}

export interface SpeechSynthesisOptions {
  language?: string;
  voice?: SpeechSynthesisVoice;
  rate?: number;
  pitch?: number;
  volume?: number;
}

// Language codes mapping for Web Speech API
export const SPEECH_LANGUAGE_CODES = {
  en: 'en-US',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  bn: 'bn-IN',
  gu: 'gu-IN',
  mr: 'mr-IN',
  pa: 'pa-IN',
  ur: 'ur-PK',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  ja: 'ja-JP',
  ko: 'ko-KR',
  zh: 'zh-CN',
  ar: 'ar-SA',
  ru: 'ru-RU',
  pt: 'pt-BR',
  it: 'it-IT',
  nl: 'nl-NL'
} as const;

// Emergency/panic keywords for different languages
export const PANIC_KEYWORDS = {
  en: ['help', 'emergency', 'police', 'fire', 'ambulance', 'danger', 'accident', 'theft', 'lost', 'injured', 'sick', 'attack', 'kidnap', 'robbery', 'rape', 'murder', 'bomb', 'terrorist', 'threat', 'violence', 'blood', 'hurt', 'pain', 'unconscious', 'dying', 'dead', 'scam', 'fraud', 'trapped', 'stuck', 'drowning', 'falling', 'burning', 'explosion'],
  hi: ['मदद', 'आपातकाल', 'पुलिस', 'आग', 'एम्बुलेंस', 'खतरा', 'दुर्घटना', 'चोरी', 'खो गया', 'घायल', 'बीमार', 'हमला', 'अपहरण', 'डकैती', 'बलात्कार', 'हत्या', 'बम', 'आतंकवादी', 'धमकी', 'हिंसा', 'खून', 'चोट', 'दर्द', 'बेहोश', 'मर रहा', 'मृत', 'धोखाधड़ी', 'फंसा हुआ', 'डूब रहा', 'गिर रहा', 'जल रहा', 'विस्फोट'],
  ta: ['உதவி', 'அவசரநிலை', 'காவல்துறை', 'தீ', 'ஆம்புலன்ஸ்', 'ஆபத்து', 'விபத்து', 'திருட்டு', 'தொலைந்து போனது', 'காயம்', 'நோய்', 'தாக்குதல்', 'கடத்தல்', 'கொள்ளை', 'கற்பழிப்பு', 'கொலை', 'வெடிகுண்டு', 'பயங்கரவாதி', 'அச்சுறுத்தல்', 'வன்முறை', 'இரத்தம்', 'வலி', 'மயக்கம்', 'இறந்து கொண்டிருக்கிறார்', 'இறந்தவர்', 'மோசடி', 'சிக்கியது', 'மூழ்குகிறது', 'விழுகிறது', 'எரிகிறது', 'வெடிப்பு'],
  te: ['సహాయం', 'అత్యవసర పరిస్థితి', 'పోలీసు', 'అగ్ని', 'అంబులెన్స్', 'ప్రమాదం', 'దుర్ఘటన', 'దొంగతనం', 'కోల్పోయింది', 'గాయపడింది', 'అనారోగ్యం', 'దాడి', 'కిడ్నాప్', 'దోపిడీ', 'అత్యాచారం', 'హత్య', 'బాంబు', 'ఉగ్రవాది', 'బెదిరింపు', 'హింస', 'రక్తం', 'నొప్పి', 'అపస్మారక స్థితి', 'చనిపోతున్నాడు', 'చనిపోయాడు', 'మోసం', 'చిక్కుకుపోయింది', 'మునిగిపోతోంది', 'పడిపోతోంది', 'కాలిపోతోంది', 'పేలుడు']
} as const;

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export class SpeechService {
  requestMicrophonePermission() {
    throw new Error("Method not implemented.");
  }
  private recognition: any = null;
  private synthesis: SpeechSynthesis | undefined;
  private voices: SpeechSynthesisVoice[] = [];
  private isListening = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis;
      this.recognition = this.initRecognition();
      this.loadVoices();

      // Load voices when they become available
      if (this.synthesis) {
        this.synthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  /**
   * Check if Speech Recognition is supported
   */
  static isSpeechRecognitionSupported(): boolean {
    return typeof window !== 'undefined' && 
           (window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  /**
   * Check if Speech Synthesis is supported
   */
  static isSpeechSynthesisSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  /**
   * Initialize speech recognition
   */
  private initRecognition(): any {
    if (typeof window === 'undefined' || !SpeechService.isSpeechRecognitionSupported()) {
      console.warn('Speech recognition not supported in this browser');
      return null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    return new SpeechRecognition();
  }

  /**
   * Start listening for speech with given options
   */
  async startListening(options: SpeechRecognitionOptions = {}): Promise<string> {
    if (!this.recognition) {
      throw new Error('Speech recognition not supported');
    }

    if (this.isListening) {
      throw new Error('Already listening');
    }

    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not initialized'));
        return;
      }

      // Configure recognition
      this.recognition.continuous = options.continuous || false;
      this.recognition.interimResults = options.interimResults || false;
      this.recognition.lang = SPEECH_LANGUAGE_CODES[options.language as keyof typeof SPEECH_LANGUAGE_CODES] || SPEECH_LANGUAGE_CODES.en;
      this.recognition.maxAlternatives = options.maxAlternatives || 1;

      this.recognition.onresult = (event: any) => {
        const result = event.results[event.results.length - 1];
        if (result.isFinal) {
          const transcript = result[0].transcript.trim();
          resolve(transcript);
        }
      };

      this.recognition.onerror = (event: any) => {
        this.isListening = false;
        reject(new Error(`Speech recognition error: ${event.error}`));
      };

      this.recognition.onstart = () => {
        this.isListening = true;
      };

      this.recognition.onend = () => {
        this.isListening = false;
      };

      this.recognition.start();
    });
  }

  /**
   * Stop listening
   */
  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  /**
   * Check if currently listening
   */
  getIsListening(): boolean {
    return this.isListening;
  }

  /**
   * Convert text to speech
   */
  async speak(text: string, options: SpeechSynthesisOptions = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !this.synthesis || !SpeechService.isSpeechSynthesisSupported()) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      // Cancel any ongoing speech
      if (this.synthesis) {
        this.synthesis.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Configure voice
      if (options.voice) {
        utterance.voice = options.voice;
      } else if (options.language) {
        const voice = this.voices.find(v => 
          v.lang.startsWith(SPEECH_LANGUAGE_CODES[options.language as keyof typeof SPEECH_LANGUAGE_CODES] || options.language!)
        );
        if (voice) {
          utterance.voice = voice;
        }
      }

      // Configure speech parameters
      utterance.rate = options.rate || 1.0;
      utterance.pitch = options.pitch || 1.0;
      utterance.volume = options.volume || 1.0;

      utterance.onend = () => resolve();
      utterance.onerror = (event: any) => reject(new Error(`Speech synthesis error: ${event.error}`));

      if (this.synthesis) {
        this.synthesis.speak(utterance);
      } else {
        reject(new Error('Speech synthesis not available'));
      }
    });
  }

  /**
   * Stop current speech synthesis
   */
  stopSpeaking(): void {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }

  /**
   * Get panic keywords for a specific language
   */
  getPanicKeywords(language: string = 'en'): string[] {
    const keywords = PANIC_KEYWORDS[language as keyof typeof PANIC_KEYWORDS] || PANIC_KEYWORDS.en;
    return [...keywords]; // Convert readonly array to mutable array
  }

  /**
   * Check if text contains panic keywords
   */
  containsPanicKeywords(text: string, language: string = 'en'): boolean {
    const keywords = PANIC_KEYWORDS[language as keyof typeof PANIC_KEYWORDS] || PANIC_KEYWORDS.en;
    const lowerText = text.toLowerCase();
    
    return keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
  }

  /**
   * Extract panic-related phrases from text
   */
  extractPanicPhrases(text: string, language: string = 'en'): string[] {
    const keywords = PANIC_KEYWORDS[language as keyof typeof PANIC_KEYWORDS] || PANIC_KEYWORDS.en;
    const lowerText = text.toLowerCase();
    
    return keywords.filter(keyword => lowerText.includes(keyword.toLowerCase()));
  }

  /**
   * Load available voices
   */
  private loadVoices(): void {
    if (typeof window !== 'undefined' && this.synthesis) {
      this.voices = this.synthesis.getVoices();
      console.log('Available voices:', this.voices.length);
    }
  }

  /**
   * Get available voices
   */
  getVoices(): SpeechSynthesisVoice[] {
    return this.voices;
  }

  /**
   * Get available voices for a specific language
   */
  getVoicesForLanguage(language: string): SpeechSynthesisVoice[] {
    const langCode = SPEECH_LANGUAGE_CODES[language as keyof typeof SPEECH_LANGUAGE_CODES] || language;
    return this.voices.filter(voice => voice.lang.startsWith(langCode));
  }

  /**
   * Get preferred voice for a language
   */
  getPreferredVoice(language: string): SpeechSynthesisVoice | null {
    const voices = this.getVoicesForLanguage(language);
    
    // Prefer local voices
    const localVoice = voices.find(voice => voice.localService);
    if (localVoice) return localVoice;
    
    // Fallback to any voice for the language
    return voices[0] || null;
  }

  /**
   * Test speech synthesis with a sample phrase
   */
  async testSpeech(language: string = 'en'): Promise<void> {
    const testPhrases = {
      en: 'Hello, speech synthesis is working correctly.',
      hi: 'नमस्ते, वाक् संश्लेषण सही तरीके से काम कर रहा है।',
      ta: 'வணக்கம், பேச்சு தொகுப்பு சரியாக வேலை செய்கிறது।',
      te: 'నమస్కారం, ప్రసంగ సంశ్లేషణ సరిగ్గా పని చేస్తోంది।'
    };
    
    const phrase = testPhrases[language as keyof typeof testPhrases] || testPhrases.en;
    return this.speak(phrase, { language });
  }

  /**
   * Emergency speech synthesis for panic situations
   */
  async speakEmergency(message: string, language: string = 'en'): Promise<void> {
    return this.speak(message, {
      language,
      rate: 1.2, // Slightly faster for urgency
      volume: 1.0, // Maximum volume
      pitch: 1.1 // Slightly higher pitch for attention
    });
  }
}

// Export singleton instance
export const speechService = new SpeechService();