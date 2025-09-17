"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DigitalTouristID } from '@/types';
import { QRCodeSVG } from 'qrcode.react';

interface DigitalIDCardProps {
  digitalId: DigitalTouristID;
  onProceedToDashboard: () => void;
}

export function DigitalIDCard({ digitalId, onProceedToDashboard }: DigitalIDCardProps) {
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(digitalId.expiresAt).getTime();
      const difference = expiry - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      } else {
        setTimeRemaining('Expired');
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [digitalId.expiresAt]);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isValid = timeRemaining !== 'Expired' && digitalId.isValid;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card className={`border-2 ${isValid ? 'border-green-500' : 'border-red-500'}`}>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-center">
            🇮🇳 Digital Tourist ID
          </CardTitle>
          <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
            isValid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {isValid ? '✅ VALID' : '❌ EXPIRED/INVALID'}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tourist Information */}
            <div className="md:col-span-2 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-600">Name:</span>
                  <p className="text-lg font-medium">
                    {digitalId.touristInfo.firstName} {digitalId.touristInfo.lastName}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">ID Number:</span>
                  <p className="font-mono text-sm">{digitalId.id}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Nationality:</span>
                  <p>{digitalId.touristInfo.nationality}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Document:</span>
                  <p className="uppercase">{digitalId.touristInfo.documentType}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Email:</span>
                  <p className="text-sm">{digitalId.touristInfo.email}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Phone:</span>
                  <p>{digitalId.touristInfo.phone}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Emergency Contact:</span>
                  <p className="text-sm">{digitalId.touristInfo.emergencyContact}</p>
                  <p className="text-xs text-gray-500">{digitalId.touristInfo.emergencyPhone}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-600">Blockchain TX:</span>
                  <p className="font-mono text-xs text-blue-600 truncate">
                    {digitalId.blockchainTxHash}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-600">Issued:</span>
                    <p>{formatDate(digitalId.issuedAt)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Expires:</span>
                    <p>{formatDate(digitalId.expiresAt)}</p>
                  </div>
                </div>
                <div className="mt-2">
                  <span className="font-semibold text-gray-600">Time Remaining:</span>
                  <p className={`text-lg font-mono ${isValid ? 'text-green-600' : 'text-red-600'}`}>
                    {timeRemaining}
                  </p>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <QRCodeSVG
                  value={digitalId.qrCode}
                  size={150}
                  level="M"
                  includeMargin={true}
                />
              </div>
              <p className="text-xs text-gray-500 text-center">
                Scan for verification
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between items-center">
              <p className="text-xs text-gray-500">
                Powered by Smart Tourist Platform • Blockchain Verified
              </p>
              <Button 
                onClick={onProceedToDashboard}
                disabled={!isValid}
                className="px-6"
              >
                Access Tourist Dashboard →
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Verification Info */}
      <Card className="bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🔒</span>
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">Blockchain Verified</h3>
              <p className="text-sm text-blue-700">
                Your digital identity is secured on the blockchain with transaction hash: 
                <span className="font-mono ml-1">{digitalId.blockchainTxHash.slice(0, 20)}...</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}