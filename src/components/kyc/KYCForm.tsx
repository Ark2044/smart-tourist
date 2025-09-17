"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TouristKYC } from '@/types';
import { toast } from 'sonner';

interface KYCFormProps {
  onSubmit: (kycData: TouristKYC) => void;
  isLoading?: boolean;
}

export function KYCForm({ onSubmit, isLoading = false }: KYCFormProps) {
  const [formData, setFormData] = useState<Partial<TouristKYC>>({
    documentType: 'aadhaar',
    nationality: 'India',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || 
        !formData.phone || !formData.documentNumber || !formData.dateOfBirth ||
        !formData.emergencyContact || !formData.emergencyPhone) {
      toast.error('Please fill in all required fields');
      return;
    }

    const kycData: TouristKYC = {
      id: `tourist_${Date.now()}`,
      firstName: formData.firstName!,
      lastName: formData.lastName!,
      email: formData.email!,
      phone: formData.phone!,
      nationality: formData.nationality!,
      documentType: formData.documentType!,
      documentNumber: formData.documentNumber!,
      dateOfBirth: formData.dateOfBirth!,
      emergencyContact: formData.emergencyContact!,
      emergencyPhone: formData.emergencyPhone!,
    };

    onSubmit(kycData);
  };

  const updateField = (field: keyof TouristKYC, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Tourist KYC Registration</CardTitle>
        <CardDescription>
          Please provide your details to generate your Digital Tourist ID
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName || ''}
                onChange={(e) => updateField('firstName', e.target.value)}
                placeholder="Enter first name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName || ''}
                onChange={(e) => updateField('lastName', e.target.value)}
                placeholder="Enter last name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nationality *</Label>
              <Select value={formData.nationality || 'India'} onValueChange={(value) => updateField('nationality', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="India">India</SelectItem>
                  <SelectItem value="USA">United States</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Document Type *</Label>
              <Select value={formData.documentType || 'aadhaar'} onValueChange={(value: 'aadhaar' | 'passport') => updateField('documentType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aadhaar">Aadhaar Card</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="documentNumber">
              {formData.documentType === 'aadhaar' ? 'Aadhaar Number' : 'Passport Number'} *
            </Label>
            <Input
              id="documentNumber"
              value={formData.documentNumber || ''}
              onChange={(e) => updateField('documentNumber', e.target.value)}
              placeholder={formData.documentType === 'aadhaar' ? 'Enter 12-digit Aadhaar number' : 'Enter passport number'}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Date of Birth *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth || ''}
              onChange={(e) => updateField('dateOfBirth', e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
              <Input
                id="emergencyContact"
                value={formData.emergencyContact || ''}
                onChange={(e) => updateField('emergencyContact', e.target.value)}
                placeholder="Enter emergency contact name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
              <Input
                id="emergencyPhone"
                type="tel"
                value={formData.emergencyPhone || ''}
                onChange={(e) => updateField('emergencyPhone', e.target.value)}
                placeholder="Enter emergency contact phone"
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Generating Digital ID...' : 'Generate Digital Tourist ID'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}