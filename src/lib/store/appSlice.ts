import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DigitalTouristID, PanicAlert, TouristLocation } from '@/types';
import { SupportedLanguage } from '@/lib/i18n/translations';

interface AppState {
  // User state
  digitalId: DigitalTouristID | null;
  currentLanguage: SupportedLanguage;
  viewMode: 'tourist' | 'authority' | 'kyc' | 'incident-vault';
  
  // Location and safety
  currentLocation: TouristLocation | null;
  isLocationTracking: boolean;
  
  // Alerts and incidents
  alerts: PanicAlert[];
  touristLocations: TouristLocation[];
  
  // UI state
  isLoading: boolean;
  error: string | null;
}

const initialState: AppState = {
  digitalId: null,
  currentLanguage: 'en',
  viewMode: 'kyc',
  currentLocation: null,
  isLocationTracking: false,
  alerts: [],
  touristLocations: [],
  isLoading: false,
  error: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    // User actions
    setDigitalId: (state, action: PayloadAction<DigitalTouristID>) => {
      state.digitalId = action.payload;
    },
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.currentLanguage = action.payload;
    },
    setViewMode: (state, action: PayloadAction<'tourist' | 'authority' | 'kyc' | 'incident-vault'>) => {
      state.viewMode = action.payload;
    },
    
    // Location actions
    setCurrentLocation: (state, action: PayloadAction<TouristLocation>) => {
      state.currentLocation = action.payload;
    },
    setLocationTracking: (state, action: PayloadAction<boolean>) => {
      state.isLocationTracking = action.payload;
    },
    updateTouristLocation: (state, action: PayloadAction<TouristLocation>) => {
      const index = state.touristLocations.findIndex(
        loc => loc.touristId === action.payload.touristId
      );
      if (index >= 0) {
        state.touristLocations[index] = action.payload;
      } else {
        state.touristLocations.push(action.payload);
      }
    },
    
    // Alert actions
    addAlert: (state, action: PayloadAction<PanicAlert>) => {
      state.alerts.unshift(action.payload);
    },
    updateAlert: (state, action: PayloadAction<{ id: string; status: PanicAlert['status']; responderId?: string }>) => {
      const alert = state.alerts.find(a => a.id === action.payload.id);
      if (alert) {
        alert.status = action.payload.status;
        if (action.payload.responderId) {
          alert.responderId = action.payload.responderId;
        }
      }
    },
    removeAlert: (state, action: PayloadAction<string>) => {
      state.alerts = state.alerts.filter(alert => alert.id !== action.payload);
    },
    
    // UI actions
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setDigitalId,
  setLanguage,
  setViewMode,
  setCurrentLocation,
  setLocationTracking,
  updateTouristLocation,
  addAlert,
  updateAlert,
  removeAlert,
  setLoading,
  setError,
  clearError,
} = appSlice.actions;

export default appSlice.reducer;