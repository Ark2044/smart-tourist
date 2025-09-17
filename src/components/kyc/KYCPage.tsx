"use client";

import { useState } from 'react';
import { KYCForm } from '@/components/kyc/KYCForm';
import { DigitalIDCard } from '@/components/kyc/DigitalIDCard';
import { TouristKYC, DigitalTouristID } from '@/types';
import { BlockchainService } from '@/lib/api/services';
import { toast } from 'sonner';

interface KYCPageProps {
  onCompleted: (digitalId: DigitalTouristID) => void;
}

export function KYCPage({ onCompleted }: KYCPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [digitalId, setDigitalId] = useState<DigitalTouristID | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { 
      id: 1, 
      title: 'Identity Verification', 
      description: 'Secure neural scanning process',
      icon: '🧬',
      status: 'active'
    },
    { 
      id: 2, 
      title: 'Quantum Processing', 
      description: 'Blockchain verification protocol',
      icon: '⚛️',
      status: 'pending'
    },
    { 
      id: 3, 
      title: 'Neural Integration', 
      description: 'Digital identity matrix creation',
      icon: '🧠',
      status: 'pending'
    },
    { 
      id: 4, 
      title: 'System Activation', 
      description: 'Welcome to the neural network',
      icon: '🚀',
      status: 'pending'
    }
  ];

  const handleKYCSubmit = async (kycData: TouristKYC) => {
    setIsLoading(true);
    
    try {
      // Step 1: Processing
      setCurrentStep(2);
      toast.info('Initiating quantum verification...');
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Step 2: Blockchain processing
      setCurrentStep(3);
      toast.info('Creating neural identity matrix...');
      
      const generatedId = await BlockchainService.issueDigitalID(kycData);
      
      // Step 3: Completion
      setCurrentStep(4);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setDigitalId(generatedId);
      toast.success('Neural identity successfully integrated!');
      
    } catch (error) {
      console.error('KYC Processing failed:', error);
      toast.error('Neural verification failed. Please try again.');
      setCurrentStep(1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProceedToDashboard = () => {
    if (digitalId) {
      onCompleted(digitalId);
    }
  };

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className="page-content-with-navbar bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 min-h-full flex flex-col">
        {/* Header */}
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🧬</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold neural-heading mb-2">
                Neural Identity Matrix
              </h1>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Advanced quantum-secured digital identity verification for the next generation of intelligent tourism
              </p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/30 via-cyan-500/30 to-purple-500/30"></div>
            <div 
              className="absolute top-8 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-1000 ease-out"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>

            {/* Step Indicators */}
            <div className="relative flex justify-between">
              {steps.map((step) => {
                const status = getStepStatus(step.id);
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <div 
                      className={`
                        w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all duration-500 transform
                        ${status === 'completed' 
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 scale-110' 
                          : status === 'active' 
                            ? 'bg-gradient-to-r from-purple-500 to-cyan-500 scale-110 animate-pulse' 
                            : 'bg-gray-700 scale-100'
                        }
                      `}
                    >
                      {status === 'completed' ? '✅' : step.icon}
                    </div>
                    <div className="text-center">
                      <h3 className={`font-semibold mb-1 ${
                        status === 'active' ? 'text-cyan-400' : 
                        status === 'completed' ? 'text-emerald-400' : 'text-gray-400'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-gray-500 text-sm max-w-32">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-4xl mx-auto px-6 pb-12">
          {!digitalId ? (
            <div className="neural-dashboard-card">
              {currentStep === 1 && (
                <div className="animate-fade-in-up">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold neural-subheading mb-4">
                      Biometric Identity Verification
                    </h2>
                    <p className="text-gray-400">
                      Secure your digital identity with our advanced neural verification system
                    </p>
                  </div>
                  <KYCForm onSubmit={handleKYCSubmit} isLoading={isLoading} />
                </div>
              )}

              {(currentStep === 2 || currentStep === 3) && (
                <div className="text-center py-16 animate-fade-in-up">
                  <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <h2 className="text-3xl font-bold neural-subheading mb-4">
                    {currentStep === 2 ? 'Quantum Processing Active' : 'Creating Neural Matrix'}
                  </h2>
                  <p className="text-gray-400 text-lg mb-8">
                    {currentStep === 2 
                      ? 'Your identity is being verified through quantum blockchain protocols...' 
                      : 'Integrating your digital identity into the neural network...'
                    }
                  </p>
                  <div className="flex justify-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce animation-delay-200"></div>
                    <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce animation-delay-400"></div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="animate-fade-in-up">
              <div className="text-center mb-8">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-4xl">🎉</span>
                </div>
                <h1 className="text-4xl font-bold neural-heading mb-4">
                  Neural Integration Complete!
                </h1>
                <p className="text-gray-300 text-lg">
                  Your quantum-secured digital identity is now active in the neural network
                </p>
              </div>
              <DigitalIDCard 
                digitalId={digitalId} 
                onProceedToDashboard={handleProceedToDashboard}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-center items-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span>Neural Network Active</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span>Quantum Secured</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span>Blockchain Verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}