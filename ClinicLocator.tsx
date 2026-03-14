'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  MapPin, 
  Search, 
  Filter, 
  Navigation, 
  Star,
  Clock,
  Phone,
  Globe,
  Shield,
  Heart,
  Stethoscope,
  Eye,
  Brain,
  Bone,
  Baby,
  Siren,
  Car,
  Map,
  List,
  Navigation as Directions,
  Info,
  AlertCircle,
  CheckCircle,
  Building,
  Users,
  CreditCard,
  Calendar,
  Activity
} from 'lucide-react';

interface Clinic {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance: number;
  phoneNumber: string;
  email?: string;
  website?: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
  facilities: string[];
  insuranceAccepted: string[];
  workingHours: string;
  emergencyServices: boolean;
  verified: boolean;
  image?: string;
  doctorCount: number;
  waitTime: string;
}

interface ClinicLocatorProps {
  onBack: () => void;
}

const specialtyFilters = [
  { value: 'general', label: 'General Medicine', icon: <Stethoscope className="w-4 h-4" /> },
  { value: 'cardiology', label: 'Cardiology', icon: <Heart className="w-4 h-4" /> },
  { value: 'neurology', label: 'Neurology', icon: <Brain className="w-4 h-4" /> },
  { value: 'orthopedics', label: 'Orthopedics', icon: <Bone className="w-4 h-4" /> },
  { value: 'pediatrics', label: 'Pediatrics', icon: <Baby className="w-4 h-4" /> },
  { value: 'ophthalmology', label: 'Ophthalmology', icon: <Eye className="w-4 h-4" /> },
  { value: 'emergency', label: 'Emergency', icon: <Siren className="w-4 h-4" /> }
];

const facilityFilters = [
  'Emergency Room',
  'Pharmacy',
  'Laboratory',
  'Radiology',
  'ICU',
  'Surgery',
  'Parking',
  'Wheelchair Access',
  'Ambulance',
  'Blood Bank'
];

const insuranceFilters = [
  'Blue Cross Blue Shield',
  'Aetna',
  'Cigna',
  'UnitedHealthcare',
  'Kaiser Permanente',
  'Humana',
  'Medicare',
  'Medicaid'
];

// Mock data for demonstration
const mockClinics: Clinic[] = [
  {
    id: '1',
    name: 'City Medical Center',
    address: '123 Main Street, Downtown, NY 10001',
    latitude: 40.7128,
    longitude: -74.0060,
    distance: 0.5,
    phoneNumber: '+1 (555) 123-4567',
    email: 'info@citymedical.com',
    website: 'www.citymedical.com',
    rating: 4.8,
    reviewCount: 1234,
    specialties: ['General Medicine', 'Cardiology', 'Emergency', 'Surgery'],
    facilities: ['Emergency Room', 'Pharmacy', 'Laboratory', 'Radiology', 'ICU', 'Parking'],
    insuranceAccepted: ['Blue Cross Blue Shield', 'Aetna', 'Cigna', 'Medicare'],
    workingHours: '24/7 Emergency • Outpatient: 7 AM - 10 PM',
    emergencyServices: true,
    verified: true,
    doctorCount: 45,
    waitTime: '15-30 min'
  },
  {
    id: '2',
    name: 'Heart Care Clinic',
    address: '456 Oak Avenue, Midtown, NY 10002',
    latitude: 40.7589,
    longitude: -73.9851,
    distance: 1.2,
    phoneNumber: '+1 (555) 234-5678',
    email: 'appointments@heartcare.com',
    website: 'www.heartcare.com',
    rating: 4.9,
    reviewCount: 567,
    specialties: ['Cardiology', 'Vascular Surgery', 'Cardiac Surgery'],
    facilities: ['Laboratory', 'Radiology', 'Surgery', 'Parking', 'Wheelchair Access'],
    insuranceAccepted: ['Blue Cross Blue Shield', 'UnitedHealthcare', 'Kaiser Permanente'],
    workingHours: 'Mon-Fri: 8 AM - 6 PM • Sat: 9 AM - 2 PM',
    emergencyServices: false,
    verified: true,
    doctorCount: 12,
    waitTime: '20-45 min'
  },
  {
    id: '3',
    name: 'Children\'s Health Center',
    address: '789 Pine Street, Southside, NY 10003',
    latitude: 40.6892,
    longitude: -74.0445,
    distance: 2.3,
    phoneNumber: '+1 (555) 345-6789',
    email: 'info@kidshealth.com',
    website: 'www.kidshealth.com',
    rating: 4.7,
    reviewCount: 890,
    specialties: ['Pediatrics', 'Pediatric Surgery', 'Neonatology'],
    facilities: ['Pharmacy', 'Laboratory', 'Radiology', 'Pediatric ICU', 'Parking'],
    insuranceAccepted: ['Aetna', 'Cigna', 'Medicaid', 'Medicare'],
    workingHours: 'Mon-Sun: 7 AM - 8 PM',
    emergencyServices: true,
    verified: true,
    doctorCount: 28,
    waitTime: '10-25 min'
  },
  {
    id: '4',
    name: 'Neuro Care Institute',
    address: '321 Elm Street, Uptown, NY 10004',
    latitude: 40.7831,
    longitude: -73.9712,
    distance: 3.1,
    phoneNumber: '+1 (555) 456-7890',
    email: 'contact@neurocare.com',
    website: 'www.neurocare.com',
    rating: 4.6,
    reviewCount: 445,
    specialties: ['Neurology', 'Neurosurgery', 'Stroke Center'],
    facilities: ['Laboratory', 'Radiology', 'Surgery', 'ICU', 'Parking', 'Wheelchair Access'],
    insuranceAccepted: ['Blue Cross Blue Shield', 'UnitedHealthcare', 'Humana'],
    workingHours: 'Mon-Fri: 7 AM - 9 PM • Sat-Sun: 8 AM - 4 PM',
    emergencyServices: true,
    verified: true,
    doctorCount: 18,
    waitTime: '30-60 min'
  },
  {
    id: '5',
    name: 'Community Health Clinic',
    address: '654 Maple Avenue, Westside, NY 10005',
    latitude: 40.7282,
    longitude: -74.0776,
    distance: 4.5,
    phoneNumber: '+1 (555) 567-8901',
    email: 'info@communityhealth.org',
    rating: 4.3,
    reviewCount: 234,
    specialties: ['General Medicine', 'Family Medicine', 'Preventive Care'],
    facilities: ['Pharmacy', 'Laboratory', 'Vaccination Center', 'Parking'],
    insuranceAccepted: ['Medicaid', 'Medicare', 'Sliding Scale'],
    workingHours: 'Mon-Fri: 8 AM - 5 PM • Sat: 9 AM - 1 PM',
    emergencyServices: false,
    verified: false,
    doctorCount: 8,
    waitTime: '45-90 min'
  }
];

export function ClinicLocator({ onBack }: ClinicLocatorProps): JSX.Element {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('');
  const [selectedInsurance, setSelectedInsurance] = useState<string>('');
  const [maxDistance, setMaxDistance] = useState<string>('');
  const [emergencyOnly, setEmergencyOnly] = useState<boolean>(false);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('distance');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [clinics] = useState<Clinic[]>(mockClinics);
  const [filteredClinics, setFilteredClinics] = useState<Clinic[]>(mockClinics);

  useEffect(() => {
    let filtered = clinics;

    // Apply filters
    if (searchTerm) {
      filtered = filtered.filter(clinic => 
        clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        clinic.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        clinic.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedSpecialty) {
      filtered = filtered.filter(clinic => 
        clinic.specialties.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase()))
      );
    }

    if (selectedInsurance) {
      filtered = filtered.filter(clinic => 
        clinic.insuranceAccepted.includes(selectedInsurance)
      );
    }

    if (maxDistance) {
      const maxDist = parseFloat(maxDistance);
      filtered = filtered.filter(clinic => clinic.distance <= maxDist);
    }

    if (emergencyOnly) {
      filtered = filtered.filter(clinic => clinic.emergencyServices);
    }

    if (verifiedOnly) {
      filtered = filtered.filter(clinic => clinic.verified);
    }

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return a.distance - b.distance;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredClinics(filtered);
  }, [searchTerm, selectedSpecialty, selectedInsurance, maxDistance, emergencyOnly, verifiedOnly, sortBy, clinics]);

  const handleGetDirections = (clinic: Clinic): void => {
    // In a real app, this would open maps with directions
    console.log(`Getting directions to: ${clinic.name}`);
  };

  const handleCallClinic = (phoneNumber: string): void => {
    // In a real app, this would initiate a phone call
    console.log(`Calling: ${phoneNumber}`);
  };

  const ClinicCard = ({ clinic }: { clinic: Clinic }): JSX.Element => (
    <Card className="hover:shadow-lg transition-shadow bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {clinic.name}
              </CardTitle>
              {clinic.verified && (
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <Shield className="w-3 h-3 mr-1" />
                  {'Verified'}
                </Badge>
              )}
              {clinic.emergencyServices && (
                <Badge className="bg-red-100 text-red-800 border-red-200">
                  <Siren className="w-3 h-3 mr-1" />
                  {'Emergency'}
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium">{clinic.rating}</span>
                <span className="text-xs text-gray-500">({clinic.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{clinic.distance} km away</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
              {clinic.address}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{clinic.doctorCount} doctors</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>Wait: {clinic.waitTime}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleGetDirections(clinic)}
              className="text-blue-600 border-blue-200 hover:bg-blue-50 mb-2"
            >
              <Directions className="w-4 h-4 mr-1" />
              {'Directions'}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Specialties */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">Specialties:</p>
            <div className="flex flex-wrap gap-1">
              {clinic.specialties.slice(0, 3).map((specialty) => (
                <Badge key={specialty} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
              {clinic.specialties.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{clinic.specialties.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* Facilities */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">Facilities:</p>
            <div className="flex flex-wrap gap-1">
              {clinic.facilities.slice(0, 4).map((facility) => (
                <Badge key={facility} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                  {facility}
                </Badge>
              ))}
              {clinic.facilities.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{clinic.facilities.length - 4} more
                </Badge>
              )}
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{clinic.workingHours}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2 border-t border-gray-200">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCallClinic(clinic.phoneNumber)}
              className="flex-1 text-green-600 border-green-200 hover:bg-green-50"
            >
              <Phone className="w-4 h-4 mr-1" />
              {'Call'}
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              <Calendar className="w-4 h-4 mr-1" />
              {'Book Appointment'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderListView = (): JSX.Element => (
    <div className="space-y-4">
      {filteredClinics.map((clinic) => (
        <ClinicCard key={clinic.id} clinic={clinic} />
      ))}
    </div>
  );

  const renderMapView = (): JSX.Element => (
    <div className="bg-white rounded-lg p-8 text-center">
      <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
        {'Interactive Map Coming Soon'}
      </h3>
      <p className="text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
        {'We\'re working on an interactive map view to help you visualize clinic locations better.'}
      </p>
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
                <div className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'Find Clinics'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Locate Nearby Medical Facilities'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'map' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
              >
                <Map className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search and Filters */}
        <Card className="mb-6 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'Search Medical Facilities'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name, address, or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                  <SelectTrigger>
                    <SelectValue placeholder="Specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Specialties</SelectItem>
                    {specialtyFilters.map((specialty) => (
                      <SelectItem key={specialty.value} value={specialty.label}>
                        <div className="flex items-center space-x-2">
                          {specialty.icon}
                          <span>{specialty.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
                  <SelectTrigger>
                    <SelectValue placeholder="Insurance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Insurance</SelectItem>
                    {insuranceFilters.map((insurance) => (
                      <SelectItem key={insurance} value={insurance}>
                        {insurance}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={maxDistance} onValueChange={setMaxDistance}>
                  <SelectTrigger>
                    <SelectValue placeholder="Distance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Distance</SelectItem>
                    <SelectItem value="1">Within 1 km</SelectItem>
                    <SelectItem value="2">Within 2 km</SelectItem>
                    <SelectItem value="5">Within 5 km</SelectItem>
                    <SelectItem value="10">Within 10 km</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex space-x-2">
                  <Button
                    variant={emergencyOnly ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setEmergencyOnly(!emergencyOnly)}
                    className="flex-1"
                  >
                    <Siren className="w-4 h-4 mr-1" />
                    {'Emergency'}
                  </Button>
                  <Button
                    variant={verifiedOnly ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setVerifiedOnly(!verifiedOnly)}
                    className="flex-1"
                  >
                    <Shield className="w-4 h-4 mr-1" />
                    {'Verified'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
            {`Found ${filteredClinics.length} medical facilities`}
          </p>
          <div className="flex items-center space-x-2">
            <Navigation className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {'Current location: New York, NY'}
            </span>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'list' ? renderListView() : renderMapView()}

        {/* Empty State */}
        {filteredClinics.length === 0 && viewMode === 'list' && (
          <div className="text-center py-12">
            <Building className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'No medical facilities found'}
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'Try adjusting your search criteria or expanding your distance range'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
