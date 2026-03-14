'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  UserSearch, 
  TestTube, 
  FileText, 
  MapPin, 
  MessageSquare,
  Activity,
  Calendar,
  User,
  Settings,
  Shield,
  Heart,
  Clock,
  Star
} from 'lucide-react';
import { ChatInterface } from '@/components/ChatInterface';
import { DoctorFinder } from '@/components/DoctorFinder';
import { TestBooking } from '@/components/TestBooking';
import { MedicalLogbook } from '@/components/MedicalLogbook';
import { ClinicLocator } from '@/components/ClinicLocator';
import { UserProfile } from '@/components/UserProfile';

interface QuickActionCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  component: string;
}

const quickActions: QuickActionCard[] = [
  {
    id: 'symptoms',
    title: 'Check Symptoms',
    description: 'Ask AI about your symptoms & get instant medical guidance',
    icon: <Brain className="w-6 h-6" />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50 hover:bg-blue-100',
    component: 'chat'
  },
  {
    id: 'doctor',
    title: 'Find Doctor',
    description: 'Search specialists, read reviews & book appointments',
    icon: <UserSearch className="w-6 h-6" />,
    color: 'text-green-600',
    bgColor: 'bg-green-50 hover:bg-green-100',
    component: 'doctor'
  },
  {
    id: 'test',
    title: 'Book a Test',
    description: 'Schedule blood tests, scans & diagnostics at home',
    icon: <TestTube className="w-6 h-6" />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50 hover:bg-purple-100',
    component: 'test'
  },
  {
    id: 'records',
    title: 'View Health Records',
    description: 'Access prescriptions, reports & medical history',
    icon: <FileText className="w-6 h-6" />,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50 hover:bg-orange-100',
    component: 'records'
  },
  {
    id: 'clinic',
    title: 'Find Clinic',
    description: 'Locate nearby hospitals & medical centers',
    icon: <MapPin className="w-6 h-6" />,
    color: 'text-red-600',
    bgColor: 'bg-red-50 hover:bg-red-100',
    component: 'clinic'
  },
  {
    id: 'profile',
    title: 'My Profile',
    description: 'Manage your health profile & preferences',
    icon: <User className="w-6 h-6" />,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50 hover:bg-indigo-100',
    component: 'profile'
  }
];

export default function HealthCompanionApp(): JSX.Element {
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [userName] = useState<string>('Alex'); // In real app, this would come from auth

  const handleQuickAction = (component: string): void => {
    setActiveView(component);
  };

  const renderActiveView = (): JSX.Element => {
    switch (activeView) {
      case 'chat':
        return <ChatInterface onBack={() => setActiveView('dashboard')} />;
      case 'doctor':
        return <DoctorFinder onBack={() => setActiveView('dashboard')} />;
      case 'test':
        return <TestBooking onBack={() => setActiveView('dashboard')} />;
      case 'records':
        return <MedicalLogbook onBack={() => setActiveView('dashboard')} />;
      case 'clinic':
        return <ClinicLocator onBack={() => setActiveView('dashboard')} />;
      case 'profile':
        return <UserProfile onBack={() => setActiveView('dashboard')} />;
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = (): JSX.Element => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  AI Health Companion
                </h1>
                <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                  Your 24×7 Smart Medical Guide
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Shield className="w-3 h-3 mr-1" />
                {'HIPAA Compliant'}
              </Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setActiveView('profile')}
                className="border-blue-200 text-blue-600 hover:bg-blue-50"
              >
                <Settings className="w-4 h-4 mr-1" />
                {'Settings'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {`Hi ${userName}, how can I help you today?`}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Lato, sans-serif' }}>
            {'Get instant medical guidance, find doctors, book tests, and manage your health records all in one place'}
          </p>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {quickActions.map((action) => (
            <Card 
              key={action.id}
              className={`cursor-pointer transition-all duration-200 border-0 shadow-md hover:shadow-lg ${action.bgColor}`}
              onClick={() => handleQuickAction(action.component)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className={`${action.color}`}>
                    {action.icon}
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {action.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {action.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Active Appointments'}
                  </p>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'2'}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Pending Tests'}
                  </p>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'1'}
                  </p>
                </div>
                <TestTube className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Health Score'}
                  </p>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'85%'}
                  </p>
                </div>
                <Activity className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'AI Consultations'}
                  </p>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'12'}
                  </p>
                </div>
                <Brain className="w-8 h-8 text-indigo-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Recent Activity'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'AI Consultation completed'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {'2 hours ago'}
                  </p>
                </div>
                <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                  {'Completed'}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Appointment with Dr. Smith scheduled'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {'1 day ago'}
                  </p>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                  {'Scheduled'}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <TestTube className="w-5 h-5 text-purple-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Blood test results available'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {'3 days ago'}
                  </p>
                </div>
                <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">
                  {'View Results'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-blue-400" />
                <span className="text-lg font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {'AI Health Companion'}
                </span>
              </div>
              <p className="text-sm text-gray-400" style={{ fontFamily: 'Lato, sans-serif' }}>
                {'Your trusted 24×7 smart medical guide for better health management'}
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {'Features'}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400" style={{ fontFamily: 'Lato, sans-serif' }}>
                <li>{'AI Symptom Checker'}</li>
                <li>{'Doctor Finder'}</li>
                <li>{'Test Booking'}</li>
                <li>{'Health Records'}</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {'Support'}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400" style={{ fontFamily: 'Lato, sans-serif' }}>
                <li>{'24/7 AI Chat'}</li>
                <li>{'Emergency Services'}</li>
                <li>{'Help Center'}</li>
                <li>{'Contact Us'}</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {'Security'}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400" style={{ fontFamily: 'Lato, sans-serif' }}>
                <li>{'HIPAA Compliant'}</li>
                <li>{'End-to-End Encryption'}</li>
                <li>{'Privacy Policy'}</li>
                <li>{'Terms of Service'}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'© 2024 AI Health Companion. All rights reserved. Built with ❤️ for better health.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );

  return (
    <div>
      {renderActiveView()}
    </div>
  );
