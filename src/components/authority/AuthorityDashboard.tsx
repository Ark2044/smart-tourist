"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PanicAlert, TouristLocation } from '@/types';
import { AuthorityMap } from './AuthorityMap'
import { AlertsList } from './AlertsList';
import { StorageServiceFactory } from '@/lib/services/storage';
import { toast } from 'sonner';

interface AuthorityDashboardProps {
  onSwitchToTourist?: () => void;
  onAlertAction?: (alertId: string, action: 'acknowledge' | 'resolve') => void;
}

export function AuthorityDashboard({ onSwitchToTourist, onAlertAction }: AuthorityDashboardProps) {
  const [alerts, setAlerts] = useState<PanicAlert[]>([]);
  const [touristLocations, setTouristLocations] = useState<TouristLocation[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<PanicAlert | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    loadData();
    
    // Set up periodic refresh every 30 seconds
    const interval = setInterval(loadData, 30000);
    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    
    return () => {
      clearInterval(interval);
      clearInterval(timeInterval);
    };
  }, []);

  const loadData = async () => {
    try {
      const storageService = await StorageServiceFactory.getInstance();
      
      // Load alerts and locations from real storage
      const [alertsData, locationsData] = await Promise.all([
        storageService.getAlerts(),
        storageService.getLocations()
      ]);

      setAlerts(alertsData);
      setTouristLocations(locationsData);
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAlertAction = async (alertId: string, action: 'acknowledge' | 'resolve') => {
    try {
      const storageService = await StorageServiceFactory.getInstance();
      
      // Update alert status
      const alert = alerts.find(a => a.id === alertId);
      if (alert) {
        const updatedAlert = {
          ...alert,
          status: action === 'acknowledge' ? 'acknowledged' as const : 'resolved' as const,
          responderId: 'officer_' + Date.now() // Simple responder ID
        };

        await storageService.saveAlert(updatedAlert);
        
        // Update local state
        setAlerts(prev => prev.map(a => a.id === alertId ? updatedAlert : a));
        
        toast.success(`Alert ${action}d successfully`);
      }

      // Call parent handler if provided
      onAlertAction?.(alertId, action);
      
    } catch (error) {
      console.error('Error updating alert:', error);
      toast.error(`Failed to ${action} alert`);
    }
  };

  const getStats = () => {
    const activeAlerts = alerts.filter(a => a.status === 'active').length;
    const acknowledgedAlerts = alerts.filter(a => a.status === 'acknowledged').length;
    const resolvedToday = alerts.filter(a => 
      a.status === 'resolved' && 
      a.timestamp.toDateString() === new Date().toDateString()
    ).length;

    return {
      totalTourists: touristLocations.length,
      activeAlerts,
      acknowledgedAlerts,
      resolvedToday,
      averageResponseTime: '2.3',
      networkHealth: 98,
      onlineOfficers: 12
    };
  };

  const stats = getStats();
  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const urgentAlerts = alerts.filter(alert => alert.status === 'active' && (alert.type === 'manual' || alert.type === 'voice' || alert.type === 'zone_entry'));

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 min-h-full flex items-center justify-center py-20">
        <div className="neural-dashboard-card">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h3 className="text-xl font-bold text-white mb-2">Initializing Command Center</h3>
            <p className="text-gray-400">Connecting to neural network...</p>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      label: 'Neural Connections', 
      value: stats.totalTourists, 
      icon: '🧠', 
      color: 'from-cyan-500 to-blue-500',
      unit: ''
    },
    { 
      label: 'Critical Alerts', 
      value: stats.activeAlerts, 
      icon: '🚨', 
      color: 'from-red-500 to-pink-500',
      unit: '',
      pulse: urgentAlerts.length > 0
    },
    { 
      label: 'Processing', 
      value: stats.acknowledgedAlerts, 
      icon: '⚡', 
      color: 'from-yellow-500 to-orange-500',
      unit: ''
    },
    { 
      label: 'Resolved Today', 
      value: stats.resolvedToday, 
      icon: '✅', 
      color: 'from-emerald-500 to-teal-500',
      unit: ''
    },
    { 
      label: 'Response Time', 
      value: stats.averageResponseTime, 
      icon: '⏱️', 
      color: 'from-purple-500 to-indigo-500',
      unit: 'min'
    },
    { 
      label: 'Network Health', 
      value: stats.networkHealth, 
      icon: '📶', 
      color: 'from-green-500 to-emerald-500',
      unit: '%'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 min-h-full">
      {/* Command Center Header */}
      <div className="border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🚔</span>
                </div>
                <div className="absolute inset-0 w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-50 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold neural-heading">
                  Authority Command Matrix
                </h1>
                <p className="text-cyan-400 font-medium">
                  Neural Tourist Safety Monitoring System
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* System Status */}
              <div className="hidden lg:flex items-center space-x-4 neural-dashboard-card px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-emerald-400 text-sm font-medium">System Online</span>
                </div>
                <div className="text-gray-400 text-sm">|</div>
                <div className="text-white text-sm font-mono">
                  {stats.onlineOfficers} Officers Active
                </div>
              </div>

              {/* Real-time Clock */}
              <div className="text-right">
                <div className="text-2xl font-mono text-white font-bold">
                  {formatTime(currentTime)}
                </div>
                <div className="text-cyan-400 text-sm">
                  COMMAND CENTER TIME
                </div>
              </div>
              
              {/* Tourist View Switch */}
              {onSwitchToTourist && (
                <Button
                  onClick={onSwitchToTourist}
                  className="neural-btn-secondary"
                >
                  <span className="mr-2">👤</span>
                  Tourist Matrix
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Critical Alert Banner */}
        {urgentAlerts.length > 0 && (
          <div className="neural-dashboard-card mb-8 border-2 border-red-500/50 neural-glow-purple">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-3xl animate-pulse"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl animate-bounce">🚨</div>
                <div>
                  <h3 className="text-2xl font-bold text-red-400">
                    CRITICAL EMERGENCY DETECTED
                  </h3>
                  <p className="text-gray-300">
                    {urgentAlerts.length} urgent alert{urgentAlerts.length !== 1 ? 's' : ''} requiring immediate response
                  </p>
                </div>
              </div>
              <Button className="neural-btn-primary bg-gradient-to-r from-red-500 to-pink-500">
                <span className="mr-2">⚡</span>
                Respond Now
              </Button>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {statCards.map((stat, index) => (
            <div 
              key={stat.label}
              className={`neural-dashboard-card text-center ${stat.pulse ? 'animate-pulse' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value}{stat.unit}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Command Interface */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Neural Map Interface */}
          <div className="xl:col-span-8">
            <div className="neural-dashboard-card h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🌐</span>
                  <h3 className="text-2xl font-bold neural-subheading">
                    Live Neural Map
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span>Safe Zone</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span>Alert Zone</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                    <span>Emergency</span>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <AuthorityMap
                  alerts={alerts}
                  touristLocations={touristLocations}
                  onAlertSelect={setSelectedAlert}
                  className="h-96"
                />
              </div>
            </div>
          </div>

          {/* Alert Management Panel */}
          <div className="xl:col-span-4">
            <div className="neural-dashboard-card h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🚨</span>
                  <h3 className="text-xl font-bold neural-subheading">
                    Alert Control ({activeAlerts.length})
                  </h3>
                </div>
                <Button 
                  onClick={loadData}
                  className="neural-btn-secondary text-sm px-3 py-1"
                >
                  <span className="mr-1">🔄</span>
                  Sync
                </Button>
              </div>
              <div className="h-96 overflow-y-auto scrollbar-hide">
                <AlertsList
                  alerts={alerts}
                  onAlertAction={handleAlertAction}
                  selectedAlert={selectedAlert}
                  onAlertSelect={setSelectedAlert}
                />
              </div>
            </div>
          </div>
        </div>

        {/* No Data State */}
        {alerts.length === 0 && touristLocations.length === 0 && (
          <div className="neural-dashboard-card mt-8 text-center">
            <div className="text-gray-400 mb-6">
              <span className="text-6xl">🌐</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Neural Network Standby</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Command center initialized and monitoring. Tourist neural connections and emergency protocols 
              will appear here when the network becomes active.
            </p>
            <div className="mt-6 flex justify-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span>Network Online</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span>Monitoring Active</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span>Neural Ready</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}