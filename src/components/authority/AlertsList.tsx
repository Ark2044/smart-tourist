"use client";

import { Button } from '@/components/ui/button';
import { PanicAlert } from '@/types';

interface AlertsListProps {
  alerts: PanicAlert[];
  onAlertAction: (alertId: string, action: 'acknowledge' | 'resolve') => void;
  onAlertSelect: (alert: PanicAlert) => void;
  selectedAlert: PanicAlert | null;
}

export function AlertsList({ 
  alerts, 
  onAlertAction, 
  onAlertSelect, 
  selectedAlert 
}: AlertsListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800 border-red-200';
      case 'acknowledged': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🚨';
      case 'acknowledged': return '📋';
      case 'resolved': return '✅';
      default: return '❓';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'voice': return '🎤';
      case 'manual': return '🔴';
      case 'zone_entry': return '⚠️';
      default: return '🚨';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

  const sortedAlerts = [...alerts].sort((a, b) => {
    // Sort by status priority first (active > acknowledged > resolved)
    const statusPriority = { active: 3, acknowledged: 2, resolved: 1 };
    const aPriority = statusPriority[a.status as keyof typeof statusPriority] || 0;
    const bPriority = statusPriority[b.status as keyof typeof statusPriority] || 0;
    
    if (aPriority !== bPriority) return bPriority - aPriority;
    
    // Then sort by timestamp (newest first)
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  return (
    <div className="h-96 overflow-y-auto">
      {sortedAlerts.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <span className="text-4xl mb-2 block">🎯</span>
            <p>No alerts to display</p>
            <p className="text-sm">All tourists are safe</p>
          </div>
        </div>
      ) : (
        <div className="space-y-2 p-4">
          {sortedAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`border rounded-lg p-3 cursor-pointer transition-all hover:shadow-md ${
                selectedAlert?.id === alert.id 
                  ? 'ring-2 ring-blue-500 bg-blue-50' 
                  : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => onAlertSelect(alert)}
            >
              {/* Alert Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getTypeIcon(alert.type)}</span>
                  <span className="font-medium text-sm">
                    Tourist {alert.touristId.slice(-6)}
                  </span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(alert.status)}`}>
                  {getStatusIcon(alert.status)} {alert.status.toUpperCase()}
                </div>
              </div>

              {/* Alert Details */}
              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">{alert.type.toUpperCase()}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{formatTime(alert.timestamp)}</span>
                </div>
                
                <div className="text-gray-600">
                  <span>Location:</span>
                  <p className="text-xs mt-1 text-gray-800">
                    {alert.location.address || `${alert.location.lat.toFixed(4)}, ${alert.location.lng.toFixed(4)}`}
                  </p>
                </div>

                {alert.audioTranscript && (
                  <div className="mt-2 p-2 bg-gray-100 rounded text-xs">
                    <span className="font-medium">Voice: </span>
                    <span className="italic">&ldquo;{alert.audioTranscript}&rdquo;</span>
                  </div>
                )}

                {alert.message && (
                  <div className="text-xs text-gray-600">
                    {alert.message}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 mt-3">
                {alert.status === 'active' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAlertAction(alert.id, 'acknowledge');
                    }}
                    className="text-xs bg-yellow-600 text-white border-yellow-600 hover:bg-yellow-700"
                  >
                    📋 Acknowledge
                  </Button>
                )}
                
                {alert.status !== 'resolved' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAlertAction(alert.id, 'resolve');
                    }}
                    className="text-xs bg-green-600 text-white border-green-600 hover:bg-green-700"
                  >
                    ✅ Resolve
                  </Button>
                )}

                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAlertSelect(alert);
                  }}
                  className="text-xs"
                >
                  👁️ Details
                </Button>
              </div>

              {/* Responder Info */}
              {alert.responderId && (
                <div className="mt-2 text-xs text-gray-500">
                  Responder: {alert.responderId}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}