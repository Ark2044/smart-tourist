"use client";

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChatMessage } from '@/types';
import { SarvamAIService } from '@/lib/api/services';
import { speechService } from '@/lib/services/speech';
import { StorageServiceFactory } from '@/lib/services/storage';
import { toast } from 'sonner';

interface ChatAssistantProps {
  language: string;
  touristId: string;
}

export function ChatAssistant({ language, touristId }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      type: 'assistant',
      content: getWelcomeMessage(language),
      language,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Log tourist ID for demo purposes
  console.log('Chat assistant for tourist:', touristId);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    loadChatHistory();
    checkMicrophonePermission();
  }, [touristId]);

  const checkMicrophonePermission = async () => {
    try {
      await speechService.requestMicrophonePermission();
      setHasPermission(true);
    } catch (error) {
      console.error('Error checking microphone permission:', error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const storageService = await StorageServiceFactory.getInstance();
      const history = await storageService.getChatHistory(10); // Load last 10 messages
      
      if (history.length > 0) {
        setMessages(prev => [prev[0], ...history]); // Keep welcome message first
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const saveChatMessage = async (message: ChatMessage) => {
    try {
      const storageService = await StorageServiceFactory.getInstance();
      await storageService.saveChatMessage(message);
    } catch (error) {
      console.error('Error saving chat message:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (content: string, isVoice = false) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      content,
      language,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Save user message
    await saveChatMessage(userMessage);

    try {
      // Get response from Sarvam AI
      const response = await SarvamAIService.chatCompletion([
        { content, role: 'user' }
      ], language);

      const assistantMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        type: 'assistant',
        content: response,
        language,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Save assistant message
      await saveChatMessage(assistantMessage);

      // Convert response to speech if voice input was used
      if (isVoice) {
        try {
          await speechService.speak(response, { language });
        } catch (error) {
          console.error('TTS error:', error);
        }
      }

    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const startVoiceInput = async () => {
    if (!hasPermission) {
      toast.error('Microphone permission required for voice input.');
      return;
    }

    try {
      setIsListening(true);
      
      const transcript = await speechService.startListening({
        language,
        continuous: false,
        interimResults: false
      });

      if (transcript.trim()) {
        await sendMessage(transcript, true);
      }

    } catch (error) {
      console.error('Error with voice input:', error);
      toast.error('Voice input failed. Please try again.');
    } finally {
      setIsListening(false);
    }
  };

  const stopVoiceInput = () => {
    speechService.stopListening();
    setIsListening(false);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const quickQuestions = getQuickQuestions(language);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">🤖 AI Travel Assistant</CardTitle>
        <p className="text-sm text-gray-600">
          Ask questions about safety, local attractions, or get help in {language.toUpperCase()}
        </p>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Quick Questions */}
        <div className="px-4 pb-3 border-b">
          <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => sendMessage(question)}
                className="text-xs h-7"
                disabled={isLoading}
              >
                {question}
              </Button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto max-h-96 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs opacity-70">
                    {formatTime(message.timestamp)}
                  </span>
                  {message.audioUrl && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 ml-2"
                      onClick={() => {
                        // In a real app, this would play the audio
                        toast.info('Audio playback would start here');
                      }}
                    >
                      🔊
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm text-gray-600">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t p-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex space-x-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={getInputPlaceholder(language)}
                disabled={isLoading || isListening}
                className="flex-1"
              />
              <Button 
                type="submit" 
                disabled={isLoading || !inputMessage.trim() || isListening}
                size="sm"
              >
                Send
              </Button>
            </div>
            
            <div className="flex justify-between items-center">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={isListening ? stopVoiceInput : startVoiceInput}
                disabled={isLoading}
                className="flex items-center space-x-1"
              >
                <span>{isListening ? '🛑' : '🎤'}</span>
                <span className="text-xs">
                  {isListening ? 'Stop' : 'Voice'}
                </span>
              </Button>
              
              <span className="text-xs text-gray-500">
                Language: {language.toUpperCase()}
              </span>
            </div>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

function getWelcomeMessage(language: string): string {
  const messages = {
    en: 'Hello! I\'m your AI travel assistant. Ask me about safety, local attractions, restaurants, or anything else you need help with during your visit.',
    hi: 'नमस्ते! मैं आपका AI यात्रा सहायक हूँ। सुरक्षा, स्थानीय आकर्षण, रेस्तराँ या आपकी यात्रा के दौरान किसी भी सहायता के बारे में पूछें।',
    ta: 'வணக்கம்! நான் உங்கள் AI பயண உதவியாளர். பாதுகாப்பு, உள்ளூர் இடங்கள், உணவகங்கள் அல்லது உங்கள் விஜயத்தின் போது தேவையான எதையும் கேளுங்கள்.',
    te: 'నమస్కారం! నేను మీ AI ప్రయాణ సహాయకుడను. భద్రత, స్థానిక ఆకర్షణలు, రెస్టారెంట్లు లేదా మీ సందర్శన సమయంలో అవసరమైన ఏదైనా గురించి అడగండి।',
    kn: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಪ್ರಯಾಣ ಸಹಾಯಕ. ಸುರಕ್ಷತೆ, ಸ್ಥಳೀಯ ಆಕರ್ಷಣೆಗಳು, ರೆಸ್ಟೋರೆಂಟ್‌ಗಳು ಅಥವಾ ನಿಮ್ಮ ಭೇಟಿಯ ಸಮಯದಲ್ಲಿ ಅಗತ್ಯವಿರುವ ಯಾವುದಾದರೂ ಬಗ್ಗೆ ಕೇಳಿ.',
    ml: 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ AI യാത്രാ സഹായകനാണ്. സുരക്ഷ, പ്രാദേശിക ആകർഷണങ്ങൾ, റെസ്റ്റോറന്റുകൾ അല്ലെങ്കിൽ നിങ്ങളുടെ സന്ദർശന സമയത്ത് ആവശ്യമുള്ള എന്തും കുറിച്ച് ചോദിക്കുക.'
  };
  return messages[language as keyof typeof messages] || messages.en;
}

function getInputPlaceholder(language: string): string {
  const placeholders = {
    en: 'Type your question...',
    hi: 'अपना प्रश्न टाइप करें...',
    ta: 'உங்கள் கேள்வியை டைப் செய்யுங்கள்...',
    te: 'మీ ప్రశ్నను టైప్ చేయండి...',
    kn: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...',
    ml: 'നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക...'
  };
  return placeholders[language as keyof typeof placeholders] || placeholders.en;
}

function getQuickQuestions(language: string): string[] {
  const questions = {
    en: ['Is this area safe?', 'Best restaurants nearby?', 'Emergency contacts?'],
    hi: ['क्या यह क्षेत्र सुरक्षित है?', 'पास के अच्छे रेस्तराँ?', 'आपातकालीन संपर्क?'],
    ta: ['இந்த பகுதி பாதுகாப்பானதா?', 'அருகில் சிறந்த உணவகங்கள்?', 'அவசர தொடர்புகள்?'],
    te: ['ఈ ప్రాంతం సురక్షితమా?', 'దగ్గరలో మంచి రెస్టారెంట్లు?', 'అత్యవసర పరిచయాలు?'],
    kn: ['ಈ ಪ್ರದೇಶ ಸುರಕ್ಷಿತವೇ?', 'ಹತ್ತಿರದ ಉತ್ತಮ ರೆಸ್ಟೋರೆಂಟ್‌ಗಳು?', 'ತುರ್ತು ಸಂಪರ್ಕಗಳು?'],
    ml: ['ഈ പ്രദേശം സുരക്ഷിതമാണോ?', 'അടുത്തുള്ള മികച്ച റെസ്റ്റോറന്റുകൾ?', 'അടിയന്തിര കോൺടാക്റ്റുകൾ?']
  };
  return questions[language as keyof typeof questions] || questions.en;
}