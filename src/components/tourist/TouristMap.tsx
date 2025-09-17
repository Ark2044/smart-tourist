"use client";

import { useEffect, useRef, useState } from 'react';
import { GeofenceZone, TouristLocation } from '@/types';
import { geolocationService } from '@/lib/services/geolocation';
import { toast } from 'sonner';


// Mock geofence zones for Indian tourist destinations (removed - now using real service)

interface TouristMapProps {
  onLocationChange: (location: TouristLocation) => void;
  touristId: string;
  className?: string;
}

export function TouristMap({ onLocationChange, touristId, className = "" }: TouristMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [geofenceZones, setGeofenceZones] = useState<GeofenceZone[]>([]);
  const [L, setL] = useState<any>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  useEffect(() => {
    // Dynamically import Leaflet only on client side
    import('leaflet').then((leaflet) => {
      setL(leaflet.default);
      setIsMapReady(true);
    });
    
    // Import CSS separately
    if (typeof window !== 'undefined') {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
  }, []);

  // Load real geofence zones on component mount
  useEffect(() => {
    const loadZones = async () => {
      try {
        const zones = await geolocationService.getGeofenceZones();
        setGeofenceZones(zones);
      } catch (error) {
        console.error('Error loading geofence zones:', error);
        setGeofenceZones([]);
      }
    };

    loadZones();
  }, []);

  useEffect(() => {
    if (!L || !isMapReady || !mapRef.current) return;

    // Initialize map centered on Delhi (example location)
    const map = L.map(mapRef.current).setView([28.6139, 77.2090], 15);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Custom icons (moved to geofence rendering section)

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, [L, isMapReady]);

  // Render geofence zones when they are loaded
  useEffect(() => {
    if (!mapInstanceRef.current || geofenceZones.length === 0) return;

    // Add geofence zones
    geofenceZones.forEach(zone => {
      const coordinates = zone.coordinates.map(coord => [coord[0], coord[1]] as [number, number]);
      
      const color = zone.type === 'safe' ? '#10b981' : 
                   zone.type === 'restricted' ? '#ef4444' : '#f59e0b';
      
      const polygon = L.polygon(coordinates, {
        color,
        fillColor: color,
        fillOpacity: 0.2,
        weight: 2
      }).addTo(mapInstanceRef.current!);

      polygon.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">${zone.name}</h3>
          <p class="text-sm">${zone.description}</p>
          <span class="inline-block px-2 py-1 text-xs rounded" 
                style="background-color: ${color}; color: white;">
            ${zone.type.toUpperCase()}
          </span>
        </div>
      `);

      // Add zone center marker
      const center = coordinates.reduce(
        (acc, coord) => [acc[0] + coord[0], acc[1] + coord[1]], 
        [0, 0]
      ).map(sum => sum / coordinates.length) as [number, number];

      // Create icons locally
      const safeIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: #10b981; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px;">✓</div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      const restrictedIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: #ef4444; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px;">⚠</div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      const alertIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: #f59e0b; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px;">!</div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      const icon = zone.type === 'safe' ? safeIcon :
                  zone.type === 'restricted' ? restrictedIcon : alertIcon;

      L.marker(center, { icon }).addTo(mapInstanceRef.current!);
    });
  }, [geofenceZones, L]);

  const checkGeofence = (lat: number, lng: number): GeofenceZone | null => {
    try {
      return geolocationService.checkGeofence(lat, lng);
    } catch (error) {
      console.error('Error checking geofence:', error);
      return null;
    }
  };

  const updateUserLocation = (lat: number, lng: number) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing user marker
    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current);
    }

    // Create user marker
    const userIcon = L.divIcon({
      className: 'user-location-icon',
      html: `<div style="background-color: #3b82f6; border: 3px solid white; border-radius: 50%; width: 24px; height: 24px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    userMarkerRef.current = L.marker([lat, lng], { icon: userIcon }).addTo(map);
    userMarkerRef.current.bindPopup(`
      <div class="p-2">
        <h3 class="font-bold">Your Location</h3>
        <p class="text-sm">Lat: ${lat.toFixed(6)}</p>
        <p class="text-sm">Lng: ${lng.toFixed(6)}</p>
      </div>
    `);

    // Check geofencing
    const currentZone = checkGeofence(lat, lng);
    const isInSafeZone = currentZone?.type === 'safe';

    // Alert if entering restricted zone
    if (currentZone?.type === 'restricted') {
      toast.error(`⚠️ Restricted Area: ${currentZone.name}`, {
        description: currentZone.description,
        duration: 5000,
      });
    } else if (currentZone?.type === 'alert') {
      toast.warning(`⚠️ Alert Zone: ${currentZone.name}`, {
        description: currentZone.description,
        duration: 4000,
      });
    } else if (currentZone?.type === 'safe') {
      toast.success(`✅ Safe Zone: ${currentZone.name}`, {
        description: currentZone.description,
        duration: 3000,
      });
    }

    const locationData: TouristLocation = {
      touristId,
      lat,
      lng,
      timestamp: new Date(),
      isInSafeZone,
      currentZone: currentZone || undefined
    };

    setCurrentLocation({ lat, lng });
    onLocationChange(locationData);
  };

  const startLocationTracking = () => {
    if ('geolocation' in navigator) {
      setIsTracking(true);
      
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          updateUserLocation(latitude, longitude);
          
          // Center map on user location
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setView([latitude, longitude], 16);
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          toast.error('Unable to access your location. Please enable location services.');
          setIsTracking(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 30000
        }
      );

      return () => {
        navigator.geolocation.clearWatch(watchId);
        setIsTracking(false);
      };
    } else {
      toast.error('Geolocation is not supported by this browser.');
    }
  };

  const simulateMovement = () => {
    // For demo purposes, simulate movement through different zones
    const demoLocations = [
      { lat: 28.6135, lng: 77.2300, name: 'Starting Point' },
      { lat: 28.6145, lng: 77.2300, name: 'Moving to Safe Zone' },
      { lat: 28.6115, lng: 77.2285, name: 'Entering Restricted Zone' },
      { lat: 28.6160, lng: 77.2320, name: 'Back to Safe Zone' },
    ];

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < demoLocations.length) {
        const location = demoLocations[currentIndex];
        updateUserLocation(location.lat, location.lng);
        
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([location.lat, location.lng], 16);
        }
        
        toast.info(`📍 Demo Movement: ${location.name}`);
        currentIndex++;
      } else {
        clearInterval(interval);
        toast.success('Demo movement completed!');
      }
    }, 3000);
  };

  return (
    <div className={`relative ${className}`}>
      <div ref={mapRef} className="w-full h-full min-h-[400px] rounded-lg" />
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 space-y-2">
        <button
          onClick={startLocationTracking}
          disabled={isTracking}
          className="bg-blue-600 text-white px-3 py-2 rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50 text-sm"
        >
          {isTracking ? 'Tracking...' : 'Start Tracking'}
        </button>
        
        <button
          onClick={simulateMovement}
          className="bg-purple-600 text-white px-3 py-2 rounded-lg shadow-md hover:bg-purple-700 text-sm block w-full"
        >
          Demo Movement
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md text-sm">
        <h4 className="font-bold mb-2">Zone Legend</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Safe Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Alert Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Restricted Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>Your Location</span>
          </div>
        </div>
      </div>

      {/* Current Location Info */}
      {currentLocation && (
        <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md text-sm max-w-xs">
          <h4 className="font-bold">Current Location</h4>
          <p>Lat: {currentLocation.lat.toFixed(6)}</p>
          <p>Lng: {currentLocation.lng.toFixed(6)}</p>
        </div>
      )}
    </div>
  );
}