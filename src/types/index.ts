export interface TouristKYC {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  documentType: 'aadhaar' | 'passport';
  documentNumber: string;
  dateOfBirth: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface DigitalTouristID {
  id: string;
  touristInfo: TouristKYC;
  blockchainTxHash: string;
  issuedAt: Date;
  expiresAt: Date;
  isValid: boolean;
  qrCode: string;
}

export interface GeofenceZone {
  id: string;
  name: string;
  type: 'safe' | 'restricted' | 'alert';
  coordinates: [number, number][];
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface PanicAlert {
  id: string;
  touristId: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  timestamp: Date;
  type: 'manual' | 'voice' | 'zone_entry';
  message?: string;
  audioTranscript?: string;
  status: 'active' | 'acknowledged' | 'resolved';
  responderId?: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  language: string;
  timestamp: Date;
  audioUrl?: string;
}

export interface TouristLocation {
  touristId: string;
  lat: number;
  lng: number;
  timestamp: Date;
  isInSafeZone: boolean;
  accuracy?: number;
  currentZone?: GeofenceZone;
  geofence?: {
    id: string;
    name: string;
    type: 'safe' | 'alert' | 'restricted';
    center: { lat: number; lng: number };
    radius: number;
  };
}

export interface IncidentRecord {
  id: string;
  touristId: string;
  type: 'panic' | 'zone_violation' | 'emergency';
  timestamp: Date;
  location: {
    lat: number;
    lng: number;
  };
  evidence: {
    audioUrl?: string;
    transcript?: string;
    photos?: string[];
  };
  blockchainTxHash: string;
  status: 'recorded' | 'investigating' | 'resolved';
}

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'ml';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}