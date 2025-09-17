"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { TouristMap } from './TouristMap';
import { PanicButton } from './PanicButton';
import { ChatAssistant } from './ChatAssistant';
import { DigitalTouristID, TouristLocation, PanicAlert } from '@/types';

interface TouristDashboardProps {
  digitalId: DigitalTouristID;
  language: string;
  onPanicAlert?: (alert: PanicAlert) => void;
  onSwitchToAuthority?: () => void;
}

export function TouristDashboard({ 
  digitalId, 
  language, 
  onPanicAlert,
  onSwitchToAuthority 
}: TouristDashboardProps) {
  const [currentLocation, setCurrentLocation] = useState<TouristLocation | undefined>();
  const [safetyStatus, setSafetyStatus] = useState<'safe' | 'alert' | 'danger'>('safe');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLocationChange = (location: TouristLocation) => {
    setCurrentLocation(location);
    
    // Update safety status based on current zone
    if (location.currentZone) {
      const newStatus = location.currentZone.type === 'safe' ? 'safe' :
                       location.currentZone.type === 'alert' ? 'alert' : 'danger';
      setSafetyStatus(newStatus);
    } else {
      setSafetyStatus('safe');
    }
  };

  const handlePanicTriggered = (alert: PanicAlert) => {
    console.log('Panic alert triggered:', alert);
    onPanicAlert?.(alert);
    
    // Update safety status to danger
    setSafetyStatus('danger');
  };

  const getSafetyStatusStyles = () => {
    switch (safetyStatus) {
      case 'safe': 
        return {
          bg: 'from-emerald-500/20 to-teal-500/20',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          glow: 'neural-glow-cyan'
        };
      case 'alert': 
        return {
          bg: 'from-yellow-500/20 to-orange-500/20',
          border: 'border-yellow-500/30',
          text: 'text-yellow-400',
          glow: 'neural-glow-pink'
        };
      case 'danger': 
        return {
          bg: 'from-red-500/20 to-pink-500/20',
          border: 'border-red-500/30',
          text: 'text-red-400',
          glow: 'neural-glow-purple'
        };
      default: 
        return {
          bg: 'from-gray-500/20 to-slate-500/20',
          border: 'border-gray-500/30',
          text: 'text-gray-400',
          glow: ''
        };
    }
  };

  const getSafetyStatusIcon = () => {
    switch (safetyStatus) {
      case 'safe': return '🛡️';
      case 'alert': return '⚠️';
      case 'danger': return '🚨';
      default: return '❓';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const isIdValid = digitalId.isValid && new Date() < new Date(digitalId.expiresAt);
  const statusStyles = getSafetyStatusStyles();

  const quickActions = [
    { icon: '🗺️', label: 'Explore', action: () => {}, color: 'from-blue-500 to-cyan-500' },
    { icon: '🍽️', label: 'Dining', action: () => {}, color: 'from-orange-500 to-red-500' },
    { icon: '🎭', label: 'Events', action: () => {}, color: 'from-purple-500 to-pink-500' },
    { icon: '🚕', label: 'Transport', action: () => {}, color: 'from-green-500 to-teal-500' },
  ];

  const safetyMetrics = [
    { label: 'Zone Safety', value: safetyStatus === 'safe' ? '95%' : safetyStatus === 'alert' ? '70%' : '35%', icon: '🛡️' },
    { label: 'Response Time', value: '2.3min', icon: '⚡' },
    { label: 'Network Signal', value: '98%', icon: '📶' },
    { label: 'Battery Level', value: '87%', icon: '🔋' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 min-h-full">
      {/* Floating Header */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🧠</span>
                </div>
                <div className="absolute inset-0 w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur opacity-50 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold neural-heading">
                  Neural Command Center
                </h1>
                <p className="text-gray-400 font-medium">
                  Welcome back, {digitalId.touristInfo.firstName}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* ID Status */}
              <div className={`px-4 py-2 rounded-2xl text-sm font-medium border backdrop-blur-lg ${
                isIdValid 
                  ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' 
                  : 'bg-red-500/20 border-red-500/30 text-red-400'
              }`}>
                {isIdValid ? '🛡️ Quantum Secured' : '❌ Access Expired'}
              </div>
              
              {/* Authority Switch */}
              {onSwitchToAuthority && (
                <Button
                  onClick={onSwitchToAuthority}
                  className="neural-btn-secondary"
                >
                  <span className="mr-2">🚔</span>
                  Authority Matrix
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Safety Status Hero */}
        <div className={`neural-dashboard-card mb-8 border-2 ${statusStyles.border} ${statusStyles.glow}`}>
          <div className={`absolute inset-0 bg-gradient-to-r ${statusStyles.bg} rounded-3xl opacity-50`}></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="text-6xl animate-float">{getSafetyStatusIcon()}</div>
              <div>
                <h2 className={`text-3xl font-bold ${statusStyles.text} mb-2`}>
                  Neural Status: {safetyStatus.toUpperCase()}
                </h2>
                {currentLocation && (
                  <p className="text-gray-300 text-lg">
                    {currentLocation.currentZone 
                      ? `Sector: ${currentLocation.currentZone.name} • ${currentLocation.currentZone.type.toUpperCase()}`
                      : 'Neural tracking active • All systems operational'
                    }
                  </p>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-mono text-white font-bold">
                {formatTime(currentTime)}
              </div>
              {currentLocation && (
                <div className="text-gray-400 text-sm font-mono mt-2">
                  LAT: {currentLocation.lat.toFixed(6)}<br/>
                  LON: {currentLocation.lng.toFixed(6)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action, index) => (
            <div 
              key={action.label}
              className={`opacity-0-start animate-fade-in-up animate-delay-${(index + 1) * 100} neural-feature-card cursor-pointer group hover-card-lift neural-interactive`}
              onClick={action.action}
            >
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${action.color} rounded-2xl flex items-center justify-center text-2xl hover-icon-bounce neural-pulse`}>
                  {action.icon}
                </div>
                <h3 className="text-white font-semibold group-hover:text-neural-gradient">
                  {action.label}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Safety Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {safetyMetrics.map((metric, index) => (
            <div 
              key={metric.label}
              className={`opacity-0-start animate-scale-in animate-delay-${(index + 1) * 150} neural-dashboard-card text-center hover-card-lift neural-interactive group`}
            >
              <div className="text-3xl mb-2 hover-icon-bounce neural-data-flow">{metric.icon}</div>
              <div className="text-2xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors duration-300">{metric.value}</div>
              <div className="text-gray-400 text-sm">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Neural Map */}
          <div className="xl:col-span-8 opacity-0-start animate-fade-in-left animate-delay-700">
            <div className="neural-dashboard-card h-full">
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-2xl hover-icon-spin">🌐</span>
                <h3 className="text-2xl font-bold neural-subheading">
                  Quantum Location Matrix
                </h3>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <TouristMap
                  touristId={digitalId.id}
                  onLocationChange={handleLocationChange}
                  className="h-96"
                />
              </div>
            </div>
          </div>

          {/* Control Panel */}
          <div className="xl:col-span-4 space-y-6 opacity-0-start animate-fade-in-right animate-delay-1000">
            {/* Emergency Control */}
            <div className="neural-dashboard-card hover-card-lift">
              <PanicButton
                touristId={digitalId.id}
                currentLocation={currentLocation}
                onPanicTriggered={handlePanicTriggered}
                language={language}
              />
            </div>

            {/* Digital Identity */}
            <div className="neural-dashboard-card hover-card-lift">
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-2xl hover-icon-bounce">🆔</span>
                <h3 className="text-xl font-bold neural-subheading">
                  Quantum Identity
                </h3>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Name:</span>
                    <span className="text-white font-medium">
                      {digitalId.touristInfo.firstName} {digitalId.touristInfo.lastName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Neural ID:</span>
                    <span className="text-cyan-400 font-mono text-xs">
                      {digitalId.id.slice(0, 12)}...
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Origin:</span>
                    <span className="text-white">{digitalId.touristInfo.nationality}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Valid Until:</span>
                    <span className="text-emerald-400 text-xs">
                      {new Date(digitalId.expiresAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Protocol:</span>
                    <span className="text-purple-400 uppercase text-xs">{language}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <span>🔒</span>
                    <span>Quantum Encrypted</span>
                    <span className="text-cyan-400 font-mono">
                      {digitalId.blockchainTxHash.slice(0, 8)}...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Neural Assistant */}
          <div className="xl:col-span-12 opacity-0-start animate-slide-in-up animate-delay-1000">
            <div className="neural-dashboard-card hover-card-lift">
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-2xl hover-icon-bounce">🤖</span>
                <h3 className="text-2xl font-bold neural-subheading">
                  Neural Assistant Interface
                </h3>
              </div>
              <ChatAssistant
                language={language}
                touristId={digitalId.id}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}