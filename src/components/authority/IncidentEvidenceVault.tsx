"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { IncidentRecord } from '@/types';

// Mock incident records for demonstration
const MOCK_INCIDENTS: IncidentRecord[] = [
  {
    id: 'incident_001',
    touristId: 'tourist_1672891234567',
    type: 'panic',
    timestamp: new Date('2024-01-15T14:30:00'),
    location: { lat: 28.6115, lng: 77.2285 },
    evidence: {
      audioUrl: 'https://example.com/audio/panic_001.wav',
      transcript: 'मदद करो! मैं खतरे में हूं!',
      photos: ['evidence_001_photo1.jpg', 'evidence_001_photo2.jpg']
    },
    blockchainTxHash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
    status: 'resolved'
  },
  {
    id: 'incident_002',
    touristId: 'tourist_1672891234890',
    type: 'zone_violation',
    timestamp: new Date('2024-01-15T16:45:00'),
    location: { lat: 28.6120, lng: 77.2290 },
    evidence: {
      transcript: 'Automatic zone violation detected - entered restricted construction area'
    },
    blockchainTxHash: '0x2b3c4d5e6f7890ab1234567890abcdef1234567890abcdef1234567890abcdef',
    status: 'investigating'
  },
  {
    id: 'incident_003',
    touristId: 'tourist_1672891235123',
    type: 'emergency',
    timestamp: new Date('2024-01-14T11:20:00'),
    location: { lat: 28.6155, lng: 77.2315 },
    evidence: {
      audioUrl: 'https://example.com/audio/emergency_003.wav',
      transcript: 'Medical emergency - help needed',
      photos: ['evidence_003_photo1.jpg']
    },
    blockchainTxHash: '0x3c4d5e6f7890ab121234567890abcdef1234567890abcdef1234567890abcdef',
    status: 'resolved'
  }
];

export function IncidentEvidenceVault() {
  const [selectedIncident, setSelectedIncident] = useState<IncidentRecord | null>(null);
  const [filter, setFilter] = useState<'all' | 'panic' | 'zone_violation' | 'emergency'>('all');

  const filteredIncidents = MOCK_INCIDENTS.filter(incident => 
    filter === 'all' || incident.type === filter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recorded': return 'bg-blue-100 text-blue-800';
      case 'investigating': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'panic': return '🚨';
      case 'zone_violation': return '⚠️';
      case 'emergency': return '🏥';
      default: return '📋';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const verifyOnBlockchain = (txHash: string) => {
    // Simulate blockchain verification
    window.open(`https://etherscan.io/tx/${txHash}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🔒</span>
            <span>Incident Evidence Vault</span>
            <span className="text-sm font-normal text-gray-500">
              Blockchain-Secured Digital Evidence
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filter Buttons */}
          <div className="flex space-x-2 mb-6">
            {(['all', 'panic', 'zone_violation', 'emergency'] as const).map((filterType) => (
              <Button
                key={filterType}
                variant={filter === filterType ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterType)}
                className="capitalize"
              >
                {filterType === 'all' ? 'All Incidents' : filterType.replace('_', ' ')}
              </Button>
            ))}
          </div>

          {/* Incidents List */}
          <div className="space-y-4">
            {filteredIncidents.map((incident) => (
              <Card
                key={incident.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedIncident?.id === incident.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedIncident(incident)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getTypeIcon(incident.type)}</span>
                      <div>
                        <h3 className="font-semibold">
                          Incident {incident.id.slice(-3)}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Tourist: {incident.touristId.slice(-6)}
                        </p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(incident.status)}`}>
                      {incident.status.toUpperCase()}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-600">Type:</span>
                      <p className="capitalize">{incident.type.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-600">Date:</span>
                      <p>{formatDate(incident.timestamp)}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-600">Location:</span>
                      <p>{incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>🔗</span>
                        <span>Blockchain TX:</span>
                        <span className="font-mono">
                          {incident.blockchainTxHash.slice(0, 10)}...{incident.blockchainTxHash.slice(-8)}
                        </span>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          verifyOnBlockchain(incident.blockchainTxHash);
                        }}
                        className="text-xs"
                      >
                        🔍 Verify
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed View */}
      {selectedIncident && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>🔍 Incident Evidence Details</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedIncident(null)}
              >
                ✕ Close
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div>
                <h4 className="font-semibold mb-3">Incident Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">ID:</span>
                    <span className="font-mono">{selectedIncident.id}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">Tourist ID:</span>
                    <span className="font-mono">{selectedIncident.touristId}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">Type:</span>
                    <span className="capitalize">{selectedIncident.type.replace('_', ' ')}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">Status:</span>
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(selectedIncident.status)}`}>
                      {selectedIncident.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">Timestamp:</span>
                    <span>{selectedIncident.timestamp.toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="font-medium text-gray-600">Location:</span>
                    <span>{selectedIncident.location.lat.toFixed(6)}, {selectedIncident.location.lng.toFixed(6)}</span>
                  </div>
                </div>
              </div>

              {/* Evidence */}
              <div>
                <h4 className="font-semibold mb-3">Digital Evidence</h4>
                <div className="space-y-3">
                  {selectedIncident.evidence.transcript && (
                    <div className="bg-gray-50 p-3 rounded">
                      <span className="font-medium text-gray-600">Transcript:</span>
                      <p className="mt-1 italic">&ldquo;{selectedIncident.evidence.transcript}&rdquo;</p>
                    </div>
                  )}
                  
                  {selectedIncident.evidence.audioUrl && (
                    <div className="bg-blue-50 p-3 rounded">
                      <span className="font-medium text-gray-600">Audio Evidence:</span>
                      <div className="mt-2">
                        <Button size="sm" variant="outline" className="text-xs">
                          🎵 Play Audio Recording
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {selectedIncident.evidence.photos && selectedIncident.evidence.photos.length > 0 && (
                    <div className="bg-green-50 p-3 rounded">
                      <span className="font-medium text-gray-600">Photo Evidence:</span>
                      <div className="mt-2 space-y-1">
                        {selectedIncident.evidence.photos.map((photo, index) => (
                          <div key={index} className="flex items-center space-x-2 text-xs">
                            <span>📸</span>
                            <span>{photo}</span>
                            <Button size="sm" variant="ghost" className="h-6 text-xs">
                              View
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Blockchain Verification */}
            <div className="mt-6 pt-6 border-t">
              <h4 className="font-semibold mb-3">🔗 Blockchain Verification</h4>
              <div className="bg-indigo-50 p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">Transaction Hash:</span>
                    <p className="font-mono text-xs break-all mt-1">
                      {selectedIncident.blockchainTxHash}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Verification Status:</span>
                    <p className="text-green-600 font-medium mt-1">✅ Verified on Blockchain</p>
                  </div>
                </div>
                <div className="mt-4 flex space-x-2">
                  <Button
                    size="sm"
                    onClick={() => verifyOnBlockchain(selectedIncident.blockchainTxHash)}
                    className="bg-indigo-600 hover:bg-indigo-700"
                  >
                    🔍 View on Blockchain Explorer
                  </Button>
                  <Button size="sm" variant="outline">
                    📋 Copy Transaction Hash
                  </Button>
                  <Button size="sm" variant="outline">
                    📄 Generate Report
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}