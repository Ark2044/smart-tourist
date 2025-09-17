"use client";

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { setDigitalId, setViewMode, addAlert, updateAlert } from '@/lib/store/appSlice';
import { Button } from '@/components/ui/button';

// Components
import { KYCPage } from '@/components/kyc/KYCPage';
import { TouristDashboard } from '@/components/tourist/TouristDashboard';
import { AuthorityDashboard } from '@/components/authority/AuthorityDashboard';
import { IncidentEvidenceVault } from '@/components/authority/IncidentEvidenceVault';
import { Toaster } from '@/components/ui/sonner';

// Types
import { DigitalTouristID, PanicAlert } from '@/types';

function SmartTouristApp() {
  const dispatch = useAppDispatch();
  const { digitalId, viewMode, currentLanguage } = useAppSelector((state) => state.app);

  useEffect(() => {
    // Initialize app with demo data if needed
    console.log('Smart Tourist App initialized');
  }, []);

  const handleKYCCompleted = (digitalTouristId: DigitalTouristID) => {
    dispatch(setDigitalId(digitalTouristId));
    dispatch(setViewMode('tourist'));
  };

  const handlePanicAlert = (alert: PanicAlert) => {
    dispatch(addAlert(alert));
  };

  const handleAlertAction = (alertId: string, action: 'acknowledge' | 'resolve') => {
    dispatch(updateAlert({ 
      id: alertId, 
      status: action === 'acknowledge' ? 'acknowledged' : 'resolved',
      responderId: 'demo_officer'
    }));
    console.log('Alert action:', action, 'for alert:', alertId);
  };

  const switchToTourist = () => {
    dispatch(setViewMode('tourist'));
  };

  const switchToAuthority = () => {
    dispatch(setViewMode('authority'));
  };

  return (
    <div className="page-content-with-navbar bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Main Content */}
      {viewMode === 'kyc' && (
        <KYCPage onCompleted={handleKYCCompleted} />
      )}

      {viewMode === 'tourist' && digitalId && (
        <TouristDashboard
          digitalId={digitalId}
          language={currentLanguage}
          onPanicAlert={handlePanicAlert}
          onSwitchToAuthority={switchToAuthority}
        />
      )}

      {viewMode === 'tourist' && !digitalId && (
        <div className="flex items-center justify-center min-h-full py-20">
          <div className="neural-glass-card text-center max-w-md mx-auto">
            <h2 className="text-2xl font-bold neural-heading mb-4">Welcome to Smart Tourist</h2>
            <p className="text-gray-300 mb-6">Please complete your digital identity verification to access the platform</p>
            <Button 
              onClick={() => dispatch(setViewMode('kyc'))}
              className="neural-btn-primary"
            >
              Start KYC Verification
            </Button>
          </div>
        </div>
      )}

      {viewMode === 'authority' && (
        <AuthorityDashboard
          onSwitchToTourist={switchToTourist}
          onAlertAction={handleAlertAction}
        />
      )}

      {viewMode === 'incident-vault' && (
        <div className="container mx-auto px-4">
          <IncidentEvidenceVault />
        </div>
      )}

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}

export default SmartTouristApp;