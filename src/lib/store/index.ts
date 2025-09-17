import { configureStore } from '@reduxjs/toolkit';
import appReducer from './appSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['app/setDigitalId', 'app/addAlert', 'app/updateTouristLocation', 'app/setCurrentLocation'],
        ignoredPaths: ['app.digitalId.issuedAt', 'app.digitalId.expiresAt', 'app.alerts', 'app.currentLocation', 'app.touristLocations'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;