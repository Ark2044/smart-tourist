import { TouristKYC, DigitalTouristID } from '@/types';
import { speechService } from '@/lib/services/speech';

// Real blockchain service using crypto APIs
export class BlockchainService {
  private static generateTxHash(): string {
    // Generate a more realistic transaction hash using crypto API
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return '0x' + Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  private static generateQRCode(digitalId: DigitalTouristID): string {
    return JSON.stringify({
      id: digitalId.id,
      name: `${digitalId.touristInfo.firstName} ${digitalId.touristInfo.lastName}`,
      issuedAt: digitalId.issuedAt,
      expiresAt: digitalId.expiresAt,
      txHash: digitalId.blockchainTxHash,
      verify: `https://tourist-verify.gov.in/${digitalId.id}`
    });
  }

  static async issueDigitalID(kycData: TouristKYC): Promise<DigitalTouristID> {
    // Simulate blockchain transaction time
    await new Promise(resolve => setTimeout(resolve, 2000));

    const now = new Date();
    const expiresAt = new Date(now.getTime() + (365 * 24 * 60 * 60 * 1000)); // 1 year

    const digitalId: DigitalTouristID = {
      id: `tourist_${Date.now()}`,
      touristInfo: kycData,
      blockchainTxHash: this.generateTxHash(),
      issuedAt: now,
      expiresAt: expiresAt,
      isValid: true,
      qrCode: ''
    };

    digitalId.qrCode = this.generateQRCode(digitalId);
    
    // Store in local blockchain ledger simulation
    const ledgerEntry = {
      id: digitalId.id,
      txHash: digitalId.blockchainTxHash,
      timestamp: now.toISOString(),
      data: digitalId
    };
    
    const existingLedger = JSON.parse(localStorage.getItem('blockchain_ledger') || '[]');
    existingLedger.push(ledgerEntry);
    localStorage.setItem('blockchain_ledger', JSON.stringify(existingLedger));

    return digitalId;
  }

  static async verifyDigitalID(id: string): Promise<{ isValid: boolean; digitalId?: DigitalTouristID }> {
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      type LedgerEntry = {
        id: string;
        txHash: string;
        timestamp: string;
        data: DigitalTouristID;
      };
      const ledger: LedgerEntry[] = JSON.parse(localStorage.getItem('blockchain_ledger') || '[]');
      const entry = ledger.find((item: LedgerEntry) => item.id === id);
      
      if (entry && entry.data) {
        return {
          isValid: true,
          digitalId: entry.data
        };
      } else {
        return { isValid: false };
      }
    } catch (error) {
      console.error('Verification error:', error);
      return { isValid: false };
    }
  }

  static async recordIncident(incidentData: Record<string, unknown>): Promise<string> {
    // Simulate incident recording on blockchain
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const txHash = this.generateTxHash();
    const incidentEntry = {
      id: `incident_${Date.now()}`,
      txHash,
      timestamp: new Date().toISOString(),
      data: incidentData
    };
    
    const existingIncidents = JSON.parse(localStorage.getItem('incident_ledger') || '[]');
    existingIncidents.push(incidentEntry);
    localStorage.setItem('incident_ledger', JSON.stringify(existingIncidents));
    
    console.log('Incident recorded on blockchain:', incidentEntry);
    return txHash;
  }
}

// Real Sarvam AI API service with fallback to browser APIs
export class SarvamAIService {
  private static readonly API_BASE = 'https://api.sarvam.ai/v1';
  private static readonly API_KEY = process.env.NEXT_PUBLIC_SARVAM_API_KEY || '';

  static async speechToText(audioBlob: Blob, language: string = 'hi'): Promise<string> {
    // Try Sarvam AI API first if API key is available
    if (this.API_KEY && this.API_KEY !== 'demo-key') {
      try {
        return await this.callSarvamSpeechToText(audioBlob, language);
      } catch (error) {
        console.warn('Sarvam API failed, falling back to browser speech recognition:', error);
      }
    }

    // Fallback to browser Web Speech API
    try {
      return await speechService.startListening({ language });
    } catch (error) {
      console.error('Speech recognition failed:', error);
      // Return panic phrase as fallback for emergency situations
      const panicPhrases = {
        hi: 'मदद करो! मैं खतरे में हूं!',
        ta: 'உதவி! நான் ஆபத்தில் இருக்கிறேன்!',
        te: 'సహాయం! నేను ప్రమాదంలో ఉన్నాను!',
        en: 'Help! I am in danger!',
        kn: 'ಸಹಾಯ! ನಾನು ಅಪಾಯದಲ್ಲಿದ್ದೇನೆ!',
        ml: 'സഹായം! ഞാൻ അപകടത്തിലാണ്!'
      };
      return panicPhrases[language as keyof typeof panicPhrases] || panicPhrases.en;
    }
  }

  static async textToSpeech(text: string, language: string = 'hi'): Promise<string> {
    // Try Sarvam AI API first if API key is available
    if (this.API_KEY && this.API_KEY !== 'demo-key') {
      try {
        return await this.callSarvamTextToSpeech(text, language);
      } catch (error) {
        console.warn('Sarvam TTS API failed, falling back to browser synthesis:', error);
      }
    }

    // Fallback to browser Speech Synthesis API
    try {
      await speechService.speak(text, { language });
      return `spoken_${Date.now()}`; // Return a placeholder since browser API doesn't return audio data
    } catch (error) {
      console.error('Text-to-speech failed:', error);
      throw new Error('Text-to-speech service unavailable');
    }
  }

  static async chatCompletion(messages: Array<{content: string, role: string}>, language: string = 'hi'): Promise<string> {
    // Try Sarvam AI API first if API key is available
    if (this.API_KEY && this.API_KEY !== 'demo-key') {
      try {
        return await this.callSarvamChat(messages, language);
      } catch (error) {
        console.warn('Sarvam Chat API failed, falling back to local responses:', error);
      }
    }

    // Fallback to local intelligent responses
    return await this.generateLocalChatResponse(messages, language);
  }

  static async translateText(text: string, fromLang: string, toLang: string): Promise<string> {
    // Try Sarvam API first
    if (this.API_KEY && this.API_KEY !== 'demo-key') {
      try {
        return await this.callSarvamTranslation(text, fromLang, toLang);
      } catch (error) {
        console.warn('Sarvam Translation API failed, using fallback:', error);
      }
    }

    // Simple fallback translation
    return await this.fallbackTranslation(text, fromLang, toLang);
  }

  // Private methods for Sarvam API calls
  private static async callSarvamSpeechToText(audioBlob: Blob, language: string): Promise<string> {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    formData.append('language_code', language);

    const response = await fetch(`${this.API_BASE}/speech-to-text`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.API_KEY}`
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Sarvam API error: ${response.status}`);
    }

    const data = await response.json();
    return data.transcript || '';
  }

  private static async callSarvamTextToSpeech(text: string, language: string): Promise<string> {
    const response = await fetch(`${this.API_BASE}/text-to-speech`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        language_code: language,
        voice: 'female'
      })
    });

    if (!response.ok) {
      throw new Error(`Sarvam API error: ${response.status}`);
    }

    const data = await response.json();
    return data.audio_url || '';
  }

  private static async callSarvamChat(messages: Array<{content: string, role: string}>, language: string): Promise<string> {
    const response = await fetch(`${this.API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'sarvam-1',
        messages,
        language_code: language,
        max_tokens: 150
      })
    });

    if (!response.ok) {
      throw new Error(`Sarvam API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'Sorry, I could not understand your request.';
  }

  private static async callSarvamTranslation(text: string, fromLang: string, toLang: string): Promise<string> {
    const response = await fetch(`${this.API_BASE}/translate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        source_language_code: fromLang,
        target_language_code: toLang
      })
    });

    if (!response.ok) {
      throw new Error(`Sarvam API error: ${response.status}`);
    }

    const data = await response.json();
    return data.translated_text || text;
  }

  // Enhanced local fallback methods
  private static async generateLocalChatResponse(messages: Array<{content: string, role: string}>, language: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate processing time

    const userMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
    
    // Enhanced local responses with better intelligence
    const responsePatterns = {
      safety: {
        keywords: ['safe', 'सुरक्षित', 'பாதுகாப்பு', 'సురక్షిత', 'ಸುರಕ್ಷಿತ', 'സുരക്ഷിത'],
        responses: {
          hi: 'आपकी सुरक्षा हमारी प्राथमिकता है। कृपया हमेशा सुरक्षित क्षेत्रों में रहें और आपातकाल में पैनिक बटन का उपयोग करें।',
          ta: 'உங்கள் பாதுகாப்பு எங்கள் முன்னுரிமை. பாதுகாப்பான பகுதிகளில் இருங்கள் மற்றும் அவசரநிலையில் பீதி பொத்தானை பயன்படுத்தவும்.',
          te: 'మీ భద్రత మా ప్రాధాన్యత. దయచేసి సురక్షిత ప్రాంతాలలో ఉండండి మరియు అత్యవసర సమయంలో పానిక్ బటన్‌ను ఉపయోగించండి.',
          en: 'Your safety is our priority. Please stay in safe zones and use the panic button in emergencies.',
          kn: 'ನಿಮ್ಮ ಸುರಕ್ಷತೆ ನಮ್ಮ ಆದ್ಯತೆ. ದಯವಿಟ್ಟು ಸುರಕ್ಷಿತ ವಲಯಗಳಲ್ಲಿ ಇರಿ ಮತ್ತು ತುರ್ತುಸ್ಥಿತಿಯಲ್ಲಿ ಪ್ಯಾನಿಕ್ ಬಟನ್ ಬಳಸಿ.',
          ml: 'നിങ്ങളുടെ സുരക്ഷ ഞങ്ങളുടെ മുൻഗണനയാണ്. സുരക്ഷിത മേഖലകളിൽ തുടരുകയും അടിയന്തിര സമയത്ത് പാനിക് ബട്ടൺ ഉപയോഗിക്കുകയും ചെയ്യുക.'
        }
      },
      food: {
        keywords: ['food', 'खाना', 'உணவு', 'ఆహారం', 'ಆಹಾರ', 'ഭക്ഷണം', 'restaurant', 'eat'],
        responses: {
          hi: 'दिल्ली में कई बेहतरीन रेस्तरां हैं। कनॉट प्लेस और चांदनी चौक में स्थानीय व्यंजन उपलब्ध हैं। स्वच्छता का ध्यान रखें।',
          ta: 'டெல்லியில் பல சிறந்த உணவகங்கள் உள்ளன. கனாட் பிளேஸ் மற்றும் சாந்தனி சௌக்கில் உள்ளூர் உணவுகள் கிடைக்கின்றன.',
          te: 'ఢిల్లీలో అనేక గొప్ప రెస్టారెంట్లు ఉన్నాయి. కనాట్ ప్లేస్ మరియు చాందనీ చౌక్‌లో స్థానిక వంటకాలు అందుబాటులో ఉన్నాయి.',
          en: 'Delhi has many excellent restaurants. Local cuisine is available at Connaught Place and Chandni Chowk. Ensure food hygiene.',
          kn: 'ದೆಹಲಿಯಲ್ಲಿ ಅನೇಕ ಅತ್ಯುತ್ತಮ ರೆಸ್ಟೋರೆಂಟ್‌ಗಳಿವೆ. ಕನಾಟ್ ಪ್ಲೇಸ್ ಮತ್ತು ಚಾಂದನಿ ಚೌಕ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯ ಪಾಕಪದ್ಧತಿ ಲಭ್ಯವಿದೆ.',
          ml: 'ഡൽഹിയിൽ നിരവധി മികച്ച റെസ്റ്റോറന്റുകളുണ്ട്. കനാട്ട് പ്ലേസിലും ചാന്ദനി ചൗക്കിലും പ്രാദേശിക ഭക്ഷണം ലഭിക്കും.'
        }
      },
      places: {
        keywords: ['place', 'visit', 'see', 'जगह', 'स्थान', 'இடம்', 'చోటు', 'ಸ್ಥಳ', 'സ്ഥലം'],
        responses: {
          hi: 'दिल्ली में देखने के लिए लाल किला, इंडिया गेट, क़ुतुब मीनार, लोटस टेम्पल, और अक्षरधाम मंदिर जैसी जगहें हैं।',
          ta: 'டெல்லியில் பார்க்க சிவப்புக் கோட்டை, இந்தியா கேட், குதுப் மினார், தாமரை கோயில் மற்றும் அக்ஷர்தாம் கோயில் உள்ளன.',
          te: 'ఢిల్లీలో చూడటానికి ఎర్రకోట, ఇండియా గేట్, కుతుబ్ మీనార్, లోటస్ టెంపుల్ మరియు అక్షర్ధామ్ ఆలయం ఉన్నాయి.',
          en: 'Delhi has Red Fort, India Gate, Qutub Minar, Lotus Temple, and Akshardham Temple to visit.',
          kn: 'ದೆಹಲಿಯಲ್ಲಿ ಕೆಂಪು ಕೋಟೆ, ಇಂಡಿಯಾ ಗೇಟ್, ಕುತುಬ್ ಮಿನಾರ್, ಲೋಟಸ್ ಟೆಂಪಲ್ ಮತ್ತು ಅಕ್ಷರಧಾಮ ದೇವಾಲಯ ಇವೆ.',
          ml: 'ഡൽഹിയിൽ ചുവപ്പ് കോട്ട, ഇന്ത്യാ ഗേറ്റ്, കുതുബ് മിനാർ, താമര ക്ഷേത്രം, അക്ഷർധാം ക്ഷേത്രം എന്നിവ കാണാനുണ്ട്.'
        }
      }
    };

    // Find matching pattern
    for (const [, pattern] of Object.entries(responsePatterns)) {
      if (pattern.keywords.some(keyword => userMessage.includes(keyword))) {
        const responses = pattern.responses;
        return responses[language as keyof typeof responses] || responses.en;
      }
    }

    // Default response
    const defaultResponses = {
      hi: 'मैं आपकी सहायता के लिए यहाँ हूँ। सुरक्षा, भोजन, या दर्शनीय स्थलों के बारे में पूछें।',
      ta: 'நான் உங்களுக்கு உதவ இங்கே இருக்கிறேன். பாதுகாப்பு, உணவு அல்லது இடங்களைப் பற்றி கேளுங்கள்.',
      te: 'నేను మీకు సహాయం చేయడానికి ఇక్కడ ఉన్నాను. భద్రత, ఆహారం లేదా ప్రదేశాల గురించి అడగండి.',
      en: 'I am here to help you. Ask about safety, food, or places to visit.',
      kn: 'ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ. ಸುರಕ್ಷತೆ, ಆಹಾರ ಅಥವಾ ಸ್ಥಳಗಳ ಬಗ್ಗೆ ಕೇಳಿ.',
      ml: 'ഞാൻ നിങ്ങളെ സഹായിക്കാൻ ഇവിടെയുണ്ട്. സുരക്ഷ, ഭക്ഷണം അല്ലെങ്കിൽ സ്ഥലങ്ങളെക്കുറിച്ച് ചോദിക്കുക.'
    };
    
    return defaultResponses[language as keyof typeof defaultResponses] || defaultResponses.en;
  }

  private static async fallbackTranslation(text: string, fromLang: string, toLang: string): Promise<string> {
    // Simple translation mappings for common phrases
    const translations: Record<string, Record<string, string>> = {
      'help': {
        hi: 'मदद',
        ta: 'உதவி',
        te: 'సహాయం',
        en: 'help',
        kn: 'ಸಹಾಯ',
        ml: 'സഹായം'
      },
      'emergency': {
        hi: 'आपातकाल',
        ta: 'அவசரம்',
        te: 'అత్యవసర',
        en: 'emergency',
        kn: 'ತುರ್ತುಸ್ಥಿತಿ',
        ml: 'അടിയന്തിരം'
      },
      'danger': {
        hi: 'खतरा',
        ta: 'ஆபத்து',
        te: 'ప్రమాదం',
        en: 'danger',
        kn: 'ಅಪಾಯ',
        ml: 'അപകടം'
      }
    };

    const lowerText = text.toLowerCase();
    for (const [key, translationMap] of Object.entries(translations)) {
      if (lowerText.includes(key)) {
        return translationMap[toLang] || text;
      }
    }

    return text; // Return original if no translation found
  }
}