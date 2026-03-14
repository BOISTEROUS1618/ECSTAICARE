'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { 
  ArrowLeft, 
  TestTube, 
  Clock, 
  MapPin, 
  Calendar as CalendarIcon,
  User,
  Phone,
  Home,
  Truck,
  CheckCircle,
  AlertCircle,
  Heart,
  Droplets,
  Zap,
  Shield,
  Activity,
  FileText,
  CreditCard,
  Star,
  Timer
} from 'lucide-react';

interface TestCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  tests: Test[];
  color: string;
}

interface Test {
  id: string;
  name: string;
  description: string;
  price: number;
  preparationTime: string;
  fastingRequired: boolean;
  sampleType: string;
  reportTime: string;
  popular: boolean;
}

interface TestBookingProps {
  onBack: () => void;
}

const testCategories: TestCategory[] = [
  {
    id: 'blood',
    name: 'Blood Tests',
    description: 'Complete blood work and analysis',
    icon: <Droplets className="w-5 h-5" />,
    color: 'text-red-600',
    tests: [
      {
        id: 'cbc',
        name: 'Complete Blood Count (CBC)',
        description: 'Complete analysis of blood cells, hemoglobin, and hematocrit',
        price: 45,
        preparationTime: 'No special preparation needed',
        fastingRequired: false,
        sampleType: 'Blood',
        reportTime: '4-6 hours',
        popular: true
      },
      {
        id: 'lipid',
        name: 'Lipid Profile',
        description: 'Cholesterol, triglycerides, HDL, LDL analysis',
        price: 65,
        preparationTime: '12 hours fasting required',
        fastingRequired: true,
        sampleType: 'Blood',
        reportTime: '6-8 hours',
        popular: true
      },
      {
        id: 'liver',
        name: 'Liver Function Test',
        description: 'Comprehensive liver enzyme and function analysis',
        price: 55,
        preparationTime: '8 hours fasting preferred',
        fastingRequired: false,
        sampleType: 'Blood',
        reportTime: '6-8 hours',
        popular: false
      }
    ]
  },
  {
    id: 'diabetes',
    name: 'Diabetes Tests',
    description: 'Blood sugar and diabetes monitoring',
    icon: <Activity className="w-5 h-5" />,
    color: 'text-blue-600',
    tests: [
      {
        id: 'glucose',
        name: 'Fasting Blood Glucose',
        description: 'Blood sugar level after overnight fasting',
        price: 25,
        preparationTime: '8-12 hours fasting required',
        fastingRequired: true,
        sampleType: 'Blood',
        reportTime: '2-4 hours',
        popular: true
      },
      {
        id: 'hba1c',
        name: 'HbA1c (Glycated Hemoglobin)',
        description: 'Average blood sugar over 2-3 months',
        price: 40,
        preparationTime: 'No fasting required',
        fastingRequired: false,
        sampleType: 'Blood',
        reportTime: '4-6 hours',
        popular: true
      }
    ]
  },
  {
    id: 'cardiac',
    name: 'Heart Health',
    description: 'Cardiovascular risk assessment',
    icon: <Heart className="w-5 h-5" />,
    color: 'text-pink-600',
    tests: [
      {
        id: 'troponin',
        name: 'Troponin I',
        description: 'Heart muscle damage marker',
        price: 75,
        preparationTime: 'No special preparation needed',
        fastingRequired: false,
        sampleType: 'Blood',
        reportTime: '2-4 hours',
        popular: false
      },
      {
        id: 'bnp',
        name: 'BNP (B-type Natriuretic Peptide)',
        description: 'Heart failure diagnostic marker',
        price: 85,
        preparationTime: 'No special preparation needed',
        fastingRequired: false,
        sampleType: 'Blood',
        reportTime: '4-6 hours',
        popular: false
      }
    ]
  },
  {
    id: 'urine',
    name: 'Urine Tests',
    description: 'Kidney function and urinalysis',
    icon: <TestTube className="w-5 h-5" />,
    color: 'text-yellow-600',
    tests: [
      {
        id: 'urinalysis',
        name: 'Complete Urinalysis',
        description: 'Comprehensive urine examination',
        price: 35,
        preparationTime: 'First morning sample preferred',
        fastingRequired: false,
        sampleType: 'Urine',
        reportTime: '4-6 hours',
        popular: true
      },
      {
        id: 'microalbumin',
        name: 'Microalbumin',
        description: 'Early kidney damage detection',
        price: 45,
        preparationTime: 'No special preparation needed',
        fastingRequired: false,
        sampleType: 'Urine',
        reportTime: '6-8 hours',
        popular: false
      }
    ]
  }
];

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM'
];

export function TestBooking({ onBack }: TestBookingProps): JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<string>('blood');
  const [selectedTests, setSelectedTests] = useState<Test[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    phone: '',
    address: '',
    alternatePhone: ''
  });
  const [step, setStep] = useState<'selection' | 'scheduling' | 'confirmation'>('selection');

  const handleTestSelection = (test: Test): void => {
    setSelectedTests(prev => {
      const exists = prev.find(t => t.id === test.id);
      if (exists) {
        return prev.filter(t => t.id !== test.id);
      } else {
        return [...prev, test];
      }
    });
  };

  const getTotalPrice = (): number => {
    return selectedTests.reduce((total, test) => total + test.price, 0);
  };

  const handleProceedToScheduling = (): void => {
    if (selectedTests.length > 0) {
      setStep('scheduling');
    }
  };

  const handleBookTest = (): void => {
    if (selectedDate && selectedTime && patientInfo.name && patientInfo.phone && patientInfo.address) {
      setStep('confirmation');
    }
  };

  const renderTestSelection = (): JSX.Element => (
    <div className="space-y-6">
      {/* Test Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-4">
          {testCategories.map((category) => (
            <TabsTrigger key={category.id} value={category.id} className="text-sm">
              <div className="flex items-center space-x-1">
                <span className={category.color}>{category.icon}</span>
                <span className="hidden sm:inline">{category.name}</span>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {testCategories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <span className={category.color}>{category.icon}</span>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {category.name}
                    </CardTitle>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {category.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.tests.map((test) => {
                    const isSelected = selectedTests.some(t => t.id === test.id);
                    return (
                      <Card 
                        key={test.id}
                        className={`cursor-pointer transition-all duration-200 ${
                          isSelected 
                            ? 'ring-2 ring-blue-500 bg-blue-50' 
                            : 'hover:shadow-md border-gray-200'
                        }`}
                        onClick={() => handleTestSelection(test)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h3 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                  {test.name}
                                </h3>
                                {test.popular && (
                                  <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                                    <Star className="w-3 h-3 mr-1" />
                                    {'Popular'}
                                  </Badge>
                                )}
                                {isSelected && (
                                  <CheckCircle className="w-5 h-5 text-blue-600" />
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
                                {test.description}
                              </p>
                              <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                                <div className="flex items-center space-x-1">
                                  <Timer className="w-3 h-3" />
                                  <span>{test.reportTime}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <TestTube className="w-3 h-3" />
                                  <span>{test.sampleType}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{test.preparationTime}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  {test.fastingRequired ? (
                                    <AlertCircle className="w-3 h-3 text-orange-500" />
                                  ) : (
                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                  )}
                                  <span>{test.fastingRequired ? 'Fasting required' : 'No fasting'}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                {'$'}{test.price}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Selected Tests Summary */}
      {selectedTests.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Selected Tests'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {selectedTests.map((test) => (
                <div key={test.id} className="flex items-center justify-between py-2 border-b border-blue-200 last:border-0">
                  <span className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {test.name}
                  </span>
                  <span className="text-sm font-bold text-gray-900">
                    {'$'}{test.price}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-blue-300">
                <span className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {'Total Amount'}
                </span>
                <span className="text-xl font-bold text-blue-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {'$'}{getTotalPrice()}
                </span>
              </div>
            </div>
            <Button 
              onClick={handleProceedToScheduling}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
            >
              {'Proceed to Schedule'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderScheduling = (): JSX.Element => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Patient Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Patient Information'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              {'Full Name'}
            </label>
            <Input
              value={patientInfo.name}
              onChange={(e) => setPatientInfo(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter patient name"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              {'Phone Number'}
            </label>
            <Input
              value={patientInfo.phone}
              onChange={(e) => setPatientInfo(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              {'Home Address'}
            </label>
            <Input
              value={patientInfo.address}
              onChange={(e) => setPatientInfo(prev => ({ ...prev, address: e.target.value }))}
              placeholder="Complete address for sample collection"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              {'Alternate Phone (Optional)'}
            </label>
            <Input
              value={patientInfo.alternatePhone}
              onChange={(e) => setPatientInfo(prev => ({ ...prev, alternatePhone: e.target.value }))}
              placeholder="Emergency contact number"
            />
          </div>
        </CardContent>
      </Card>

      {/* Date and Time Selection */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Select Date'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Select Time Slot'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTime(time)}
                  className="text-xs"
                >
                  {time}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={handleBookTest}
          disabled={!selectedDate || !selectedTime || !patientInfo.name || !patientInfo.phone || !patientInfo.address}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          {'Book Test Collection'}
        </Button>
      </div>
    </div>
  );

  const renderConfirmation = (): JSX.Element => (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-green-50 border-green-200">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {'Test Booking Confirmed!'}
          </CardTitle>
          <p className="text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
            {'Your home sample collection has been scheduled successfully'}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Booking Details */}
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h3 className="font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Booking Details'}
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">{'Booking ID:'}</span>
                <span className="font-medium">{'TB-2024-001234'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{'Date & Time:'}</span>
                <span className="font-medium">
                  {selectedDate?.toLocaleDateString()} at {selectedTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{'Patient:'}</span>
                <span className="font-medium">{patientInfo.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{'Total Amount:'}</span>
                <span className="font-bold text-green-600">{'$'}{getTotalPrice()}</span>
              </div>
            </div>
          </div>

          {/* What happens next */}
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h3 className="font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'What happens next?'}
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{'Technician Assignment'}</p>
                  <p className="text-xs text-gray-600">{'A certified technician will be assigned within 2 hours'}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{'Sample Collection'}</p>
                  <p className="text-xs text-gray-600">{'Technician will visit your address at the scheduled time'}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{'Report Ready'}</p>
                  <p className="text-xs text-gray-600">{'Results will be available in your health records'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button 
              onClick={() => setStep('selection')}
              variant="outline"
              className="flex-1"
            >
              {'Book Another Test'}
            </Button>
            <Button 
              onClick={onBack}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {'Back to Dashboard'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                {'Back'}
              </Button>
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 bg-purple-600 rounded-full">
                  <TestTube className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'Book Lab Test'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Home Sample Collection'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                <Home className="w-3 h-3 mr-1" />
                {'Home Service'}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 ${step === 'selection' ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'selection' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="text-sm font-medium">{'Select Tests'}</span>
          </div>
          <div className="flex-1 h-px bg-gray-300"></div>
          <div className={`flex items-center space-x-2 ${step === 'scheduling' ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'scheduling' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="text-sm font-medium">{'Schedule'}</span>
          </div>
          <div className="flex-1 h-px bg-gray-300"></div>
          <div className={`flex items-center space-x-2 ${step === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'confirmation' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <span className="text-sm font-medium">{'Confirmation'}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {step === 'selection' && renderTestSelection()}
        {step === 'scheduling' && renderScheduling()}
        {step === 'confirmation' && renderConfirmation()}
      </div>
    </div>
  );
