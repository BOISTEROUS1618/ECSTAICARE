'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowLeft, 
  User, 
  Save, 
  Edit, 
  Camera,
  Bell,
  Shield,
  Heart,
  Activity,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Settings,
  Lock,
  Download,
  Upload,
  Trash2,
  Plus,
  Minus,
  Info,
  Eye,
  EyeOff,
  Smartphone,
  Globe,
  Volume2,
  VolumeX,
  Moon,
  Sun
} from 'lucide-react';

interface UserProfileProps {
  onBack: () => void;
}

interface UserData {
  id: string;
  email: string;
  name: string;
  phone: string;
  dateOfBirth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  bloodType: string;
  allergies: string[];
  chronicConditions: string[];
  profilePicture?: string;
}

interface HealthMetrics {
  height: string;
  weight: string;
  bloodPressure: string;
  heartRate: string;
  bloodSugar: string;
  cholesterol: string;
}

interface NotificationSettings {
  appointmentReminders: boolean;
  medicationReminders: boolean;
  testResultNotifications: boolean;
  healthTips: boolean;
  emergencyAlerts: boolean;
  promotionalEmails: boolean;
}

interface PrivacySettings {
  shareDataWithDoctors: boolean;
  shareDataForResearch: boolean;
  allowDataAnalytics: boolean;
  twoFactorAuth: boolean;
  biometricLogin: boolean;
}

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const commonAllergies = [
  'Penicillin', 'Aspirin', 'Ibuprofen', 'Peanuts', 'Shellfish', 
  'Eggs', 'Milk', 'Soy', 'Wheat', 'Tree nuts', 'Latex', 'Dust mites'
];

const commonConditions = [
  'Diabetes', 'Hypertension', 'Asthma', 'Heart Disease', 'Arthritis',
  'High Cholesterol', 'Thyroid Disease', 'Depression', 'Anxiety', 'Obesity'
];

export function UserProfile({ onBack }: UserProfileProps): JSX.Element {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('personal');
  
  // User data state
  const [userData, setUserData] = useState<UserData>({
    id: '1',
    email: 'alex.johnson@example.com',
    name: 'Alex Johnson',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    gender: 'OTHER',
    address: '123 Main Street, New York, NY 10001',
    emergencyContact: 'Sarah Johnson (Sister)',
    emergencyPhone: '+1 (555) 987-6543',
    bloodType: 'O+',
    allergies: ['Penicillin', 'Peanuts'],
    chronicConditions: ['Hypertension'],
    profilePicture: undefined
  });

  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>({
    height: '170 cm',
    weight: '70 kg',
    bloodPressure: '120/80 mmHg',
    heartRate: '72 bpm',
    bloodSugar: '95 mg/dL',
    cholesterol: '180 mg/dL'
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    appointmentReminders: true,
    medicationReminders: true,
    testResultNotifications: true,
    healthTips: false,
    emergencyAlerts: true,
    promotionalEmails: false
  });

  const [privacy, setPrivacy] = useState<PrivacySettings>({
    shareDataWithDoctors: true,
    shareDataForResearch: false,
    allowDataAnalytics: true,
    twoFactorAuth: false,
    biometricLogin: true
  });

  const handleSave = (): void => {
    // In a real app, this would save to the database
    setIsEditing(false);
    console.log('Profile saved:', userData);
  };

  const handleAddAllergy = (allergy: string): void => {
    if (!userData.allergies.includes(allergy)) {
      setUserData(prev => ({
        ...prev,
        allergies: [...prev.allergies, allergy]
      }));
    }
  };

  const handleRemoveAllergy = (allergy: string): void => {
    setUserData(prev => ({
      ...prev,
      allergies: prev.allergies.filter(a => a !== allergy)
    }));
  };

  const handleAddCondition = (condition: string): void => {
    if (!userData.chronicConditions.includes(condition)) {
      setUserData(prev => ({
        ...prev,
        chronicConditions: [...prev.chronicConditions, condition]
      }));
    }
  };

  const handleRemoveCondition = (condition: string): void => {
    setUserData(prev => ({
      ...prev,
      chronicConditions: prev.chronicConditions.filter(c => c !== condition)
    }));
  };

  const renderPersonalTab = (): JSX.Element => (
    <div className="space-y-6">
      {/* Profile Picture */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Profile Picture'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              {userData.profilePicture ? (
                <img 
                  src={userData.profilePicture} 
                  alt="Profile" 
                  className="w-20 h-20 rounded-full object-cover"
                />
              ) : (
                <User className="w-10 h-10 text-blue-600" />
              )}
            </div>
            <div className="space-y-2">
              <Button variant="outline" size="sm" disabled={!isEditing}>
                <Camera className="w-4 h-4 mr-1" />
                {'Change Photo'}
              </Button>
              <p className="text-xs text-gray-500">
                {'JPG, PNG or GIF. Max size 2MB.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Basic Information'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={userData.name}
                onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={userData.email}
                onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={userData.phone}
                onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                type="date"
                value={userData.dateOfBirth}
                onChange={(e) => setUserData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={userData.gender}
                onValueChange={(value: 'MALE' | 'FEMALE' | 'OTHER') => 
                  setUserData(prev => ({ ...prev, gender: value }))
                }
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="bloodType">Blood Type</Label>
              <Select
                value={userData.bloodType}
                onValueChange={(value) => setUserData(prev => ({ ...prev, bloodType: value }))}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bloodTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              value={userData.address}
              onChange={(e) => setUserData(prev => ({ ...prev, address: e.target.value }))}
              disabled={!isEditing}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Emergency Contact'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                value={userData.emergencyContact}
                onChange={(e) => setUserData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                disabled={!isEditing}
                placeholder="Name and relationship"
              />
            </div>
            <div>
              <Label htmlFor="emergencyPhone">Emergency Phone</Label>
              <Input
                id="emergencyPhone"
                value={userData.emergencyPhone}
                onChange={(e) => setUserData(prev => ({ ...prev, emergencyPhone: e.target.value }))}
                disabled={!isEditing}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderHealthTab = (): JSX.Element => (
    <div className="space-y-6">
      {/* Health Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Health Metrics'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(healthMetrics).map(([key, value]) => (
              <div key={key}>
                <Label htmlFor={key} className="capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </Label>
                <Input
                  id={key}
                  value={value}
                  onChange={(e) => setHealthMetrics(prev => ({ ...prev, [key]: e.target.value }))}
                  disabled={!isEditing}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Allergies */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Allergies'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {userData.allergies.map((allergy) => (
                <Badge key={allergy} className="bg-red-100 text-red-800 border-red-200">
                  {allergy}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveAllergy(allergy)}
                      className="ml-1 text-red-600 hover:text-red-800"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                  )}
                </Badge>
              ))}
            </div>
            {isEditing && (
              <div>
                <Label>Add Allergy</Label>
                <Select onValueChange={handleAddAllergy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an allergy" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonAllergies
                      .filter(allergy => !userData.allergies.includes(allergy))
                      .map((allergy) => (
                        <SelectItem key={allergy} value={allergy}>
                          {allergy}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Chronic Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Chronic Conditions'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {userData.chronicConditions.map((condition) => (
                <Badge key={condition} className="bg-yellow-100 text-yellow-800 border-yellow-200">
                  {condition}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveCondition(condition)}
                      className="ml-1 text-yellow-600 hover:text-yellow-800"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                  )}
                </Badge>
              ))}
            </div>
            {isEditing && (
              <div>
                <Label>Add Condition</Label>
                <Select onValueChange={handleAddCondition}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonConditions
                      .filter(condition => !userData.chronicConditions.includes(condition))
                      .map((condition) => (
                        <SelectItem key={condition} value={condition}>
                          {condition}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationsTab = (): JSX.Element => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Notification Preferences'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </Label>
                <p className="text-xs text-gray-500">
                  {key === 'appointmentReminders' && 'Get notified about upcoming appointments'}
                  {key === 'medicationReminders' && 'Reminders to take your medications'}
                  {key === 'testResultNotifications' && 'Alerts when test results are ready'}
                  {key === 'healthTips' && 'Daily health tips and wellness advice'}
                  {key === 'emergencyAlerts' && 'Critical health alerts and emergencies'}
                  {key === 'promotionalEmails' && 'Marketing emails and promotional content'}
                </p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, [key]: checked }))
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderPrivacyTab = (): JSX.Element => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Privacy & Security'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(privacy).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </Label>
                <p className="text-xs text-gray-500">
                  {key === 'shareDataWithDoctors' && 'Allow doctors to access your health data'}
                  {key === 'shareDataForResearch' && 'Anonymously contribute data for medical research'}
                  {key === 'allowDataAnalytics' && 'Enable analytics to improve app experience'}
                  {key === 'twoFactorAuth' && 'Require two-factor authentication for login'}
                  {key === 'biometricLogin' && 'Use fingerprint or face ID for quick access'}
                </p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) => 
                  setPrivacy(prev => ({ ...prev, [key]: checked }))
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {'Data Management'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50">
              <Download className="w-4 h-4 mr-2" />
              {'Export Data'}
            </Button>
            <Button variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
              <Upload className="w-4 h-4 mr-2" />
              {'Import Data'}
            </Button>
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" />
              {'Delete Account'}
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
                <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-full">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'Profile Settings'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Manage your health profile & preferences'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isEditing ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(false)}
                  >
                    {'Cancel'}
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Save className="w-4 h-4 mr-1" />
                    {'Save Changes'}
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  {'Edit Profile'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">
              <User className="w-4 h-4 mr-2" />
              {'Personal'}
            </TabsTrigger>
            <TabsTrigger value="health">
              <Heart className="w-4 h-4 mr-2" />
              {'Health'}
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="w-4 h-4 mr-2" />
              {'Notifications'}
            </TabsTrigger>
            <TabsTrigger value="privacy">
              <Shield className="w-4 h-4 mr-2" />
              {'Privacy'}
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="personal">
              {renderPersonalTab()}
            </TabsContent>

            <TabsContent value="health">
              {renderHealthTab()}
            </TabsContent>

            <TabsContent value="notifications">
              {renderNotificationsTab()}
            </TabsContent>

            <TabsContent value="privacy">
              {renderPrivacyTab()}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
