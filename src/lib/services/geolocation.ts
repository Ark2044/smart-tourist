import { TouristLocation, GeofenceZone } from '@/types';

export interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export interface GeofenceArea {
  id: string;
  name: string;
  center: { lat: number; lng: number };
  radius: number; // in meters
  type: 'safe' | 'alert' | 'restricted';
}

// Real geofence areas for Delhi/NCR tourist zones
export const DELHI_GEOFENCES: GeofenceArea[] = [
  {
    id: 'red_fort',
    name: 'Red Fort Safe Zone',
    center: { lat: 28.6562, lng: 77.2410 },
    radius: 500,
    type: 'safe'
  },
  {
    id: 'india_gate',
    name: 'India Gate Safe Zone',
    center: { lat: 28.6129, lng: 77.2295 },
    radius: 800,
    type: 'safe'
  },
  {
    id: 'connaught_place',
    name: 'Connaught Place Commercial Zone',
    center: { lat: 28.6315, lng: 77.2167 },
    radius: 600,
    type: 'safe'
  },
  {
    id: 'qutub_minar',
    name: 'Qutub Minar Heritage Zone',
    center: { lat: 28.5245, lng: 77.1855 },
    radius: 400,
    type: 'safe'
  },
  {
    id: 'construction_zone',
    name: 'Metro Construction Zone',
    center: { lat: 28.6115, lng: 77.2285 },
    radius: 200,
    type: 'alert'
  },
  {
    id: 'old_delhi_narrow',
    name: 'Old Delhi Narrow Streets',
    center: { lat: 28.6506, lng: 77.2334 },
    radius: 300,
    type: 'alert'
  }
];

export class GeolocationService {
  private static instance: GeolocationService;
  private watchId: number | null = null;
  private currentPosition: GeolocationPosition | null = null;
  private listeners: ((location: TouristLocation) => void)[] = [];
  private errorListeners: ((error: GeolocationPositionError) => void)[] = [];

  // Delhi tourist zones for geofencing
  private readonly touristZones: GeofenceZone[] = [
    {
      id: 'red_fort',
      name: 'Red Fort (Lal Qila)',
      type: 'safe',
      coordinates: [[28.6562, 77.2410], [28.6570, 77.2410], [28.6570, 77.2420], [28.6562, 77.2420]],
      description: 'UNESCO World Heritage Site - Safe tourist zone with security',
      severity: 'low'
    },
    {
      id: 'india_gate',
      name: 'India Gate',
      type: 'safe',
      coordinates: [[28.6129, 77.2295], [28.6139, 77.2295], [28.6139, 77.2305], [28.6129, 77.2305]],
      description: 'Memorial monument - Safe area with regular patrols',
      severity: 'low'
    },
    {
      id: 'connaught_place',
      name: 'Connaught Place',
      type: 'alert',
      coordinates: [[28.6304, 77.2177], [28.6324, 77.2177], [28.6324, 77.2197], [28.6304, 77.2197]],
      description: 'Busy commercial area - Watch for pickpockets',
      severity: 'medium'
    },
    {
      id: 'chandni_chowk',
      name: 'Chandni Chowk Market',
      type: 'alert',
      coordinates: [[28.6506, 77.2280], [28.6526, 77.2280], [28.6526, 77.2300], [28.6506, 77.2300]],
      description: 'Crowded market - High pickpocket risk, stay vigilant',
      severity: 'medium'
    },
    {
      id: 'old_delhi_restricted',
      name: 'Old Delhi Construction Zone',
      type: 'restricted',
      coordinates: [[28.6540, 77.2250], [28.6550, 77.2250], [28.6550, 77.2260], [28.6540, 77.2260]],
      description: 'Construction area - Entry prohibited for safety',
      severity: 'high'
    }
  ];

  private constructor() {}

  static getInstance(): GeolocationService {
    if (!GeolocationService.instance) {
      GeolocationService.instance = new GeolocationService();
    }
    return GeolocationService.instance;
  }

  /**
   * Check if geolocation is supported by the browser
   */
  static isSupported(): boolean {
    return 'geolocation' in navigator;
  }

  /**
   * Get current position once
   */
  async getCurrentPosition(options?: GeolocationOptions): Promise<TouristLocation> {
    return new Promise((resolve, reject) => {
      if (!GeolocationService.isSupported()) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      const defaultOptions: PositionOptions = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.currentPosition = position;
          const location = this.positionToTouristLocation(position);
          resolve(location);
        },
        (error) => {
          reject(this.handleGeolocationError(error));
        },
        { ...defaultOptions, ...options }
      );
    });
  }

  /**
   * Start watching position changes
   */
  startWatching(options?: GeolocationOptions): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!GeolocationService.isSupported()) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      if (this.watchId !== null) {
        this.stopWatching();
      }

      const defaultOptions: PositionOptions = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 30000
      };

      this.watchId = navigator.geolocation.watchPosition(
        (position) => {
          this.currentPosition = position;
          const location = this.positionToTouristLocation(position);
          this.notifyListeners(location);
          resolve();
        },
        (error) => {
          const errorObj = this.handleGeolocationError(error);
          this.notifyErrorListeners(error);
          reject(errorObj);
        },
        { ...defaultOptions, ...options }
      );
    });
  }

  /**
   * Stop watching position changes
   */
  stopWatching(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }

  /**
   * Add listener for location updates
   */
  addLocationListener(callback: (location: TouristLocation) => void): void {
    this.listeners.push(callback);
  }

  /**
   * Remove location listener
   */
  removeLocationListener(callback: (location: TouristLocation) => void): void {
    this.listeners = this.listeners.filter(listener => listener !== callback);
  }

  /**
   * Add listener for geolocation errors
   */
  addErrorListener(callback: (error: GeolocationPositionError) => void): void {
    this.errorListeners.push(callback);
  }

  /**
   * Remove error listener
   */
  removeErrorListener(callback: (error: GeolocationPositionError) => void): void {
    this.errorListeners = this.errorListeners.filter(listener => listener !== callback);
  }

  /**
   * Get current cached position
   */
  getCachedPosition(): TouristLocation | null {
    if (!this.currentPosition) return null;
    return this.positionToTouristLocation(this.currentPosition);
  }

  /**
   * Check if current location is in a safe zone
   */
  checkGeofenceStatus(location: TouristLocation): GeofenceArea | null {
    for (const fence of DELHI_GEOFENCES) {
      const distance = this.calculateDistance(
        location.lat,
        location.lng,
        fence.center.lat,
        fence.center.lng
      );

      if (distance <= fence.radius) {
        return fence;
      }
    }
    return null;
  }

  /**
   * Convert GeolocationPosition to TouristLocation
   */
  private positionToTouristLocation(position: GeolocationPosition): TouristLocation {
    const geofence = this.checkGeofenceStatus({
      touristId: '', // Will be set by caller
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      timestamp: new Date(position.timestamp),
      isInSafeZone: true // Will be updated below
    });

    return {
      touristId: '', // Will be set by caller
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      timestamp: new Date(position.timestamp),
      isInSafeZone: geofence ? geofence.type === 'safe' : false,
      accuracy: position.coords.accuracy,
      geofence: geofence || undefined
    };
  }

  /**
   * Calculate distance between two coordinates using Haversine formula
   */
  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lng2 - lng1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) *
      Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  /**
   * Handle geolocation errors
   */
  private handleGeolocationError(error: GeolocationPositionError): Error {
    let message = 'Unknown geolocation error';

    switch (error.code) {
      case error.PERMISSION_DENIED:
        message = 'Location access denied by user. Please enable location permissions.';
        break;
      case error.POSITION_UNAVAILABLE:
        message = 'Location information is unavailable. Please check your GPS/internet connection.';
        break;
      case error.TIMEOUT:
        message = 'Location request timed out. Please try again.';
        break;
    }

    return new Error(message);
  }

  /**
   * Notify all location listeners
   */
  private notifyListeners(location: TouristLocation): void {
    this.listeners.forEach(callback => {
      try {
        callback(location);
      } catch (error) {
        console.error('Error in location listener:', error);
      }
    });
  }

  /**
   * Notify all error listeners
   */
  private notifyErrorListeners(error: GeolocationPositionError): void {
    this.errorListeners.forEach(callback => {
      try {
        callback(error);
      } catch (error) {
        console.error('Error in error listener:', error);
      }
    });
  }

  /**
   * Get reverse geocoding (address from coordinates)
   * Using a free service for demonstration
   */
  async getAddressFromCoordinates(lat: number, lng: number): Promise<string> {
    try {
      // Using OpenStreetMap Nominatim API (free, no API key required)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'SmartTouristApp/1.0'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Geocoding service unavailable');
      }

      const data = await response.json();
      
      if (data.display_name) {
        return data.display_name;
      } else {
        return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
      }
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    }
  }

  /**
   * Get all available geofence zones
   */
  getGeofenceZones(): GeofenceZone[] {
    return this.touristZones;
  }

  /**
   * Check if coordinates are within any geofence zone
   */
  checkGeofence(lat: number, lng: number): GeofenceZone | null {
    for (const zone of this.touristZones) {
      if (this.isPointInPolygon([lat, lng], zone.coordinates)) {
        return zone;
      }
    }
    return null;
  }

  /**
   * Check if a point is inside a polygon using ray casting algorithm
   */
  private isPointInPolygon(point: [number, number], polygon: [number, number][]): boolean {
    const [x, y] = point;
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];

      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }

    return inside;
  }
}

// Export singleton instance
export const geolocationService = GeolocationService.getInstance();