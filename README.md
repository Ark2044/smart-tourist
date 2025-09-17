# 🌟 Smart Tourist Platform

A fully functional, web-based demo showcasing **Sarvam AI-powered multilingual, voice, and chat capabilities** for tourist safety and assistance in India.

![Smart Tourist Platform](https://img.shields.io/badge/Platform-Smart%20Tourist-blue)
![Next.js](https://img.shields.io/badge/Next.js-15.5.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38B2AC)
![Sarvam AI](https://img.shields.io/badge/Sarvam%20AI-Powered-orange)

## 🚀 Live Demo Features

### 🆔 Digital Tourist ID Generation
- **KYC Form**: Simple form for tourist registration (Aadhaar/Passport)
- **Blockchain Simulation**: Mock blockchain issuance API with visual confirmation
- **Digital ID Display**: Blockchain-verified ID with validity timer and QR code
- **Expiry Management**: Real-time countdown and validity status

### 🗺️ Tourist Dashboard with Interactive Map
- **Live Location Tracking**: Browser geolocation API integration
- **Geofenced Safety Zones**: Safe, Alert, and Restricted zones using Leaflet maps
- **Real-time Alerts**: Auto-triggered notifications for zone violations
- **Safety Status**: Dynamic safety indicators based on current location

### 🚨 Advanced Panic Button with Voice Activation
- **Manual Panic Button**: Emergency assistance with one click
- **Voice Commands**: Sarvam Speech-to-Text API integration
- **Multilingual Support**: Voice commands in Hindi, Tamil, Telugu, Kannada, Malayalam, English
- **Location Sharing**: Automatic location broadcast during emergencies
- **Audio Transcription**: Voice-to-text conversion for emergency context

### 🤖 AI-Powered Chatbot Assistant
- **Sarvam Chat API**: Context-aware responses in multiple languages
- **Tourist Queries**: Safety information, restaurant recommendations, local attractions
- **Voice Input/Output**: Speech-to-text input and text-to-speech responses
- **Quick Questions**: Pre-configured common tourist queries

### 🚔 Authority Command Center
- **Real-time Tourist Tracking**: Live map showing all tourist locations
- **Alert Management**: Active alerts with acknowledgment and resolution
- **Tourist Clusters**: Visual representation of tourist density
- **Response Dashboard**: Emergency response coordination

### 🌐 Multilingual UI Support
- **6 Languages**: English, Hindi, Tamil, Telugu, Kannada, Malayalam
- **Dynamic Translation**: Sarvam Translation API integration
- **Native Language Display**: Local script support for all Indian languages
- **Language Switching**: Real-time UI language updates

### 🔒 Incident Evidence Vault
- **Blockchain Security**: All incidents recorded with transaction hashes
- **Digital Evidence**: Audio recordings, transcripts, photos
- **Audit Trail**: Complete incident history with verification
- **Filtering System**: Filter by incident type and status

## 🛠️ Tech Stack

### Frontend
- **Next.js 15.5.3** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4.0** - Utility-first styling
- **Shadcn/UI** - Beautiful, accessible components
- **Redux Toolkit** - State management
- **Leaflet** - Interactive maps
- **React Hook Form** - Form handling

### AI & APIs
- **Sarvam AI APIs**:
  - Speech-to-Text (Multilingual voice recognition)
  - Chat Completions (Contextual AI responses)
  - Text-to-Speech (Voice output)
  - Translation (UI localization)

### Maps & Location
- **Leaflet** - Open-source mapping library
- **Browser Geolocation API** - Real-time location tracking
- **Geofencing Logic** - Custom zone detection algorithms

### State Management
- **Redux Toolkit** - Global state management
- **Real-time Updates** - Simulated WebSocket-like updates
- **Persistent Storage** - Local state persistence

## 🎯 Demo Flow & User Journey

### 1. **Tourist Registration**
```
KYC Form → Blockchain Processing → Digital ID Generation → QR Code Creation
```

### 2. **Tourist Experience**
```
Dashboard Access → Location Tracking → Zone Monitoring → AI Assistant → Emergency Features
```

### 3. **Emergency Scenario**
```
Panic Trigger → Voice Recognition → Location Broadcast → Authority Alert → Response Coordination
```

### 4. **Authority Response**
```
Alert Reception → Tourist Tracking → Response Dispatch → Incident Documentation → Evidence Storage
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser with geolocation support

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smart-tourist-platform.git
   cd smart-tourist-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup** (Optional - Demo works with mock APIs)
   ```bash
   cp .env.example .env.local
   ```
   Add your Sarvam AI API key:
   ```
   NEXT_PUBLIC_SARVAM_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open the application**
   Navigate to `http://localhost:3000`

## 📱 Demo Script & Navigation

### **Complete Demo Walkthrough**

1. **🆔 Start with KYC Registration**
   - Fill out the tourist information form
   - Select Aadhaar or Passport as document type
   - Submit and watch blockchain processing simulation
   - Receive Digital Tourist ID with QR code

2. **🗺️ Explore Tourist Dashboard**
   - View real-time location on interactive map
   - Click "Start Tracking" for live GPS tracking
   - Use "Demo Movement" to simulate zone transitions
   - Observe automatic zone alerts (Safe → Alert → Restricted)

3. **🚨 Test Emergency Features**
   - Try manual panic button
   - Test voice commands: Say "Help" or "मदद" in supported languages
   - Watch real-time alert generation
   - See location broadcast to authorities

4. **🤖 Interact with AI Assistant**
   - Ask safety questions: "Is this area safe?"
   - Request recommendations: "Best restaurants nearby?"
   - Try voice input in different languages
   - Experience multilingual responses

5. **🌐 Test Language Features**
   - Use language selector (top-right corner)
   - Switch between English, Hindi, Tamil, Telugu, Kannada, Malayalam
   - Observe UI translation and voice command language adaptation

6. **🚔 Switch to Authority View**
   - Click "Authority View" button
   - Monitor real-time tourist locations
   - Manage active alerts and emergencies
   - Explore incident evidence vault

7. **🔒 Evidence Management**
   - Browse incident history
   - View blockchain transaction hashes
   - Examine digital evidence (audio, transcripts, photos)
   - Verify incidents on mock blockchain

## 🔧 Architecture & Components

### **Core Components Structure**
```
src/
├── components/
│   ├── kyc/                    # KYC and Digital ID
│   │   ├── KYCForm.tsx
│   │   ├── DigitalIDCard.tsx
│   │   └── KYCPage.tsx
│   ├── tourist/                # Tourist Experience
│   │   ├── TouristDashboard.tsx
│   │   ├── TouristMap.tsx
│   │   ├── PanicButton.tsx
│   │   └── ChatAssistant.tsx
│   ├── authority/              # Authority Dashboard
│   │   ├── AuthorityDashboard.tsx
│   │   ├── AuthorityMap.tsx
│   │   ├── AlertsList.tsx
│   │   └── IncidentEvidenceVault.tsx
│   ├── common/                 # Shared Components
│   │   └── LanguageSelector.tsx
│   └── ui/                     # Shadcn UI Components
├── lib/
│   ├── api/                    # API Services
│   │   └── services.ts         # Sarvam AI Mock Services
│   ├── store/                  # Redux Store
│   │   ├── index.ts
│   │   ├── appSlice.ts
│   │   └── hooks.ts
│   └── i18n/                   # Internationalization
│       └── translations.ts
├── types/                      # TypeScript Definitions
└── app/                        # Next.js App Router
```

## 🌟 Key Innovations Showcased

### **1. Sarvam AI Integration**
- **Speech-to-Text**: Real-time voice command recognition in 6 Indian languages
- **Chat Completions**: Context-aware tourist assistance
- **Text-to-Speech**: Audio responses for accessibility
- **Translation**: Dynamic UI language switching

### **2. Blockchain-Inspired Security**
- Mock blockchain transaction generation for digital IDs
- Incident evidence with cryptographic hashes
- Immutable audit trail simulation
- Verification links to blockchain explorers

### **3. Advanced Geofencing**
- Real-time location monitoring
- Dynamic zone classification (Safe/Alert/Restricted)
- Automatic alert generation on zone violations
- GPS accuracy optimization for tourist safety

### **4. Multilingual Voice Commands**
Emergency trigger words in all supported languages:
- **English**: "Help", "Emergency", "Danger"
- **Hindi**: "मदद", "सहायता", "खतरा"
- **Tamil**: "உதவி", "ஆபத்து", "அவசரம்"
- **Telugu**: "సహాయం", "ప్రమాదం", "అత్యవసరం"
- **Kannada**: "ಸಹಾಯ", "ಅಪಾಯ", "ತುರ್ತು"
- **Malayalam**: "സഹായം", "അപകടം", "അടിയന്തിരം"

## 🔮 Future Enhancements

### **Immediate Roadmap**
- [ ] Real Sarvam AI API integration (currently using mocks)
- [ ] WebSocket implementation for true real-time updates
- [ ] PWA features for offline functionality
- [ ] Push notifications for mobile devices

### **Advanced Features**
- [ ] Actual blockchain integration (Ethereum/Polygon)
- [ ] Computer vision for automated threat detection
- [ ] ML-based risk assessment algorithms
- [ ] Integration with local emergency services
- [ ] Wearable device compatibility
- [ ] Advanced analytics dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Sarvam AI** for powerful multilingual AI capabilities
- **Leaflet** for excellent mapping functionality
- **Shadcn/UI** for beautiful component library
- **Next.js** for the robust React framework
- **Tailwind CSS** for efficient styling

## 📞 Support & Contact

For questions, suggestions, or support:
- 📧 Email: support@smart-tourist-platform.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/smart-tourist-platform/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/smart-tourist-platform/discussions)

---

**Built with ❤️ for tourist safety in India**

*This demo showcases the future of AI-powered tourist assistance and safety management.*
