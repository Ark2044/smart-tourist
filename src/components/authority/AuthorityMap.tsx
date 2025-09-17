"use client";

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PanicAlert, TouristLocation, GeofenceZone } from '@/types';

// Same mock geofence zones as in TouristMap
const MOCK_ZONES: GeofenceZone[] = [
  {
    id: 'safe_1',
    name: 'Tourist Information Center',
    type: 'safe',
    coordinates: [[28.6129, 77.2295], [28.6139, 77.2295], [28.6139, 77.2305], [28.6129, 77.2305]],
    description: 'Official tourist information and help center',
    severity: 'low'
  },
  {
    id: 'safe_2',
    name: 'Heritage Walk Area',
    type: 'safe',
    coordinates: [[28.6140, 77.2290], [28.6160, 77.2290], [28.6160, 77.2320], [28.6140, 77.2320]],
    description: 'Guided heritage walk zone with security',
    severity: 'low'
  },
  {
    id: 'restricted_1',
    name: 'Construction Zone',
    type: 'restricted',
    coordinates: [[28.6110, 77.2280], [28.6120, 77.2280], [28.6120, 77.2290], [28.6110, 77.2290]],
    description: 'Active construction - entry prohibited',
    severity: 'high'
  },
  {
    id: 'alert_1',
    name: 'Crowded Market Area',
    type: 'alert',
    coordinates: [[28.6150, 77.2310], [28.6170, 77.2310], [28.6170, 77.2330], [28.6150, 77.2330]],
    description: 'High pickpocket risk - stay alert',
    severity: 'medium'
  }
];

interface AuthorityMapProps {
  touristLocations: TouristLocation[];
  alerts: PanicAlert[];
  onAlertSelect: (alert: PanicAlert) => void;
  className?: string;
}

export function AuthorityMap({ 
  touristLocations, 
  alerts, 
  onAlertSelect, 
  className = "" 
}: AuthorityMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map centered on Delhi
    const map = L.map(mapRef.current).setView([28.6139, 77.2090], 14);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add geofence zones
    MOCK_ZONES.forEach(zone => {
      const coordinates = zone.coordinates.map(coord => [coord[0], coord[1]] as [number, number]);
      
      const color = zone.type === 'safe' ? '#10b981' : 
                   zone.type === 'restricted' ? '#ef4444' : '#f59e0b';
      
      const polygon = L.polygon(coordinates, {
        color,
        fillColor: color,
        fillOpacity: 0.15,
        weight: 2
      }).addTo(map);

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
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    const markers = markersRef.current;

    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers.clear();

    // Add tourist location markers
    touristLocations.forEach(location => {
      const isInDanger = alerts.some(alert => 
        alert.touristId === location.touristId && alert.status === 'active'
      );

      const color = isInDanger ? '#ef4444' : location.isInSafeZone ? '#10b981' : '#f59e0b';
      const icon = isInDanger ? '🚨' : location.isInSafeZone ? '👤' : '⚠️';

      const marker = L.marker([location.lat, location.lng], {
        icon: L.divIcon({
          className: 'tourist-marker',
          html: `<div style="background-color: ${color}; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 14px; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">${icon}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        })
      }).addTo(map);

      marker.bindPopup(`
        <div class="p-3">
          <h3 class="font-bold">Tourist ${location.touristId.slice(-6)}</h3>
          <p class="text-sm">Status: ${isInDanger ? '🚨 EMERGENCY' : location.isInSafeZone ? '✅ Safe' : '⚠️ Alert'}</p>
          <p class="text-xs">Location: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}</p>
          <p class="text-xs">Updated: ${location.timestamp.toLocaleTimeString()}</p>
          ${isInDanger ? '<p class="text-xs text-red-600 font-bold">REQUIRES IMMEDIATE ATTENTION</p>' : ''}
        </div>
      `);

      markers.set(location.touristId, marker);
    });

    // Add alert markers
    alerts.forEach(alert => {
      if (alert.status === 'resolved') return;

      const color = alert.status === 'active' ? '#dc2626' : '#f59e0b';
      
      const alertMarker = L.marker([alert.location.lat, alert.location.lng], {
        icon: L.divIcon({
          className: 'alert-marker',
          html: `<div style="background-color: ${color}; color: white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 3px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.4); animation: pulse 2s infinite;">🚨</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20]
        })
      }).addTo(map);

      alertMarker.bindPopup(`
        <div class="p-3">
          <h3 class="font-bold text-red-600">PANIC ALERT</h3>
          <p class="text-sm"><strong>Tourist:</strong> ${alert.touristId.slice(-6)}</p>
          <p class="text-sm"><strong>Type:</strong> ${alert.type.toUpperCase()}</p>
          <p class="text-sm"><strong>Status:</strong> ${alert.status.toUpperCase()}</p>
          <p class="text-xs"><strong>Time:</strong> ${alert.timestamp.toLocaleTimeString()}</p>
          <p class="text-xs"><strong>Location:</strong> ${alert.location.address}</p>
          ${alert.audioTranscript ? `<p class="text-xs mt-2"><strong>Voice:</strong> "${alert.audioTranscript}"</p>` : ''}
          <button onclick="selectAlert('${alert.id}')" class="mt-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
            View Details
          </button>
        </div>
      `);

      alertMarker.on('click', () => {
        onAlertSelect(alert);
      });
    });

  }, [touristLocations, alerts, onAlertSelect]);

  return (
    <div className={`relative ${className}`}>
      <div ref={mapRef} className="w-full h-full min-h-[400px] rounded-lg" />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md text-sm">
        <h4 className="font-bold mb-2">Authority Map Legend</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Safe Tourist</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span>Alert Zone Tourist</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>Emergency Tourist</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-lg">🚨</span>
            <span>Active Alert</span>
          </div>
        </div>
      </div>

      {/* Real-time status */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md text-sm">
        <h4 className="font-bold">Live Status</h4>
        <p>👥 {touristLocations.length} Tourists</p>
        <p>🚨 {alerts.filter(a => a.status === 'active').length} Active Alerts</p>
        <p>⏱️ Updated: {new Date().toLocaleTimeString()}</p>
      </div>

      {/* CSS for pulsing animation */}
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}