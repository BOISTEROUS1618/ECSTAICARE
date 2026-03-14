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
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Clock, 
  Calendar,
  Phone,
  Mail,
  User,
  Stethoscope,
  GraduationCap,
  Award,
  Heart,
  Eye,
  Brain,
  Bone,
  Baby,
  Shield,
  Map,
  Grid
} from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experience: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  profilePicture?: string;
  bio?: string;
  languages: string[];
  availableSlots: string[];
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phoneNumber?: string;
  email?: string;
  verified: boolean;
  clinics: Array<{
    name: string;
    address: string;
    distance?: number;
  }>;
}

interface DoctorFinderProps {
  onBack: () => void;
}

const specializations = [
  { value: 'general', label: 'General Physician', icon: <Stethoscope className="w-4 h-4" /> },
  { value: 'cardiology', label: 'Cardiology', icon: <Heart className="w-4 h-4" /> },
  { value: 'dermatology', label: 'Dermatology', icon: <User className="w-4 h-4" /> },
  { value: 'neurology', label: 'Neurology', icon: <Brain className="w-4 h-4" /> },
  { value: 'orthopedics', label: 'Orthopedics', icon: <Bone className="w-4 h-4" /> },
  { value: 'pediatrics', label: 'Pediatrics', icon: <Baby className="w-4 h-4" /> },
  { value: 'ophthalmology', label: 'Ophthalmology', icon: <Eye className="w-4 h-4" /> },
  { value: 'psychiatry', label: 'Psychiatry', icon: <Brain className="w-4 h-4" /> }
];

// Mock data for demonstration
const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    qualification: 'MD, DM Cardiology',
    experience: 15,
    rating: 4.8,
    reviewCount: 234,
    consultationFee: 150,
    bio: 'Experienced cardiologist specializing in interventional cardiology and heart disease prevention.',
    languages: ['English', 'Spanish'],
    availableSlots: ['10:00 AM', '2:00 PM', '4:00 PM'],
    gender: 'FEMALE',
    phoneNumber: '+1 (555) 123-4567',
    email: 'dr.sarah@healthcenter.com',
    verified: true,
    clinics: [
      { name: 'City Medical Center', address: '123 Main St, Downtown', distance: 2.5 },
      { name: 'Heart Care Clinic', address: '456 Oak Ave, Midtown', distance: 3.2 }
    ]
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurology',
    qualification: 'MD, DNB Neurology',
    experience: 12,
    rating: 4.7,
    reviewCount: 189,
    consultationFee: 180,
    bio: 'Neurologist with expertise in stroke treatment and neurological disorders.',
    languages: ['English', 'Mandarin'],
    availableSlots: ['9:00 AM', '11:00 AM', '3:00 PM'],
    gender: 'MALE',
    phoneNumber: '+1 (555) 234-5678',
    email: 'dr.chen@neurocenter.com',
    verified: true,
    clinics: [
      { name: 'Neuro Care Institute', address: '789 Pine St, Uptown', distance: 1.8 }
    ]
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    qualification: 'MD, DCH Pediatrics',
    experience: 8,
    rating: 4.9,
    reviewCount: 312,
    consultationFee: 120,
    bio: 'Pediatrician focused on child health and development with a gentle approach.',
    languages: ['English', 'Spanish', 'Portuguese'],
    availableSlots: ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM'],
    gender: 'FEMALE',
    phoneNumber: '+1 (555) 345-6789',
    email: 'dr.rodriguez@kidshealthcenter.com',
    verified: true,
    clinics: [
      { name: 'Children\'s Health Center', address: '321 Elm St, Southside', distance: 4.1 }
    ]
  }
];

export function DoctorFinder({ onBack }: DoctorFinderProps): JSX.Element {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('');
  const [selectedGender, setSelectedGender] = useState<string>('');
  const [maxDistance, setMaxDistance] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(mockDoctors);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    let filtered = doctors;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(doctor => 
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by specialization
    if (selectedSpecialization) {
      filtered = filtered.filter(doctor => 
        doctor.specialization.toLowerCase() === selectedSpecialization.toLowerCase()
      );
    }

    // Filter by gender
    if (selectedGender) {
      filtered = filtered.filter(doctor => doctor.gender === selectedGender);
    }

    // Filter by distance
    if (maxDistance) {
      const maxDist = parseFloat(maxDistance);
      filtered = filtered.filter(doctor => 
        doctor.clinics.some(clinic => (clinic.distance || 0) <= maxDist)
      );
    }

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'experience':
          return b.experience - a.experience;
        case 'fee':
          return a.consultationFee - b.consultationFee;
        case 'distance':
          return (a.clinics[0]?.distance || 0) - (b.clinics[0]?.distance || 0);
        default:
          return 0;
      }
    });

    setFilteredDoctors(filtered);
  }, [searchTerm, selectedSpecialization, selectedGender, maxDistance, sortBy, doctors]);

  const handleBookAppointment = (doctor: Doctor): void => {
    setSelectedDoctor(doctor);
  };

  const DoctorCard = ({ doctor }: { doctor: Doctor }): JSX.Element => (
    <Card key={doctor.id} className="hover:shadow-lg transition-shadow bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-start space-x-3">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {doctor.name}
              </CardTitle>
              {doctor.verified && (
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <Shield className="w-3 h-3 mr-1" />
                  {'Verified'}
                </Badge>
              )}
            </div>
            <p className="text-sm text-blue-600 font-medium" style={{ fontFamily: 'Lato, sans-serif' }}>
              {doctor.specialization}
            </p>
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium">{doctor.rating}</span>
                <span className="text-xs text-gray-500">({doctor.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{doctor.experience} years</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Award className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {doctor.qualification}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {doctor.clinics[0]?.name} - {doctor.clinics[0]?.distance}km away
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'Available: '} {doctor.availableSlots.slice(0, 2).join(', ')}
            </span>
          </div>

          <div className="flex flex-wrap gap-1">
            {doctor.languages.map((lang) => (
              <Badge key={lang} variant="outline" className="text-xs">
                {lang}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <div>
              <span className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {'$'}{doctor.consultationFee}
              </span>
              <span className="text-sm text-gray-600 ml-1">consultation</span>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedDoctor(doctor)}
                className="text-blue-600 border-blue-200 hover:bg-blue-50"
              >
                {'View Profile'}
              </Button>
              <Button
                size="sm"
                onClick={() => handleBookAppointment(doctor)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {'Book Now'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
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
                <div className="flex items-center justify-center w-8 h-8 bg-green-600 rounded-full">
                  <UserSearch className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'Find Doctor'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Search & Book Appointments'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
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
              {'Search Doctors'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger>
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Specializations</SelectItem>
                  {specializations.map((spec) => (
                    <SelectItem key={spec.value} value={spec.label}>
                      <div className="flex items-center space-x-2">
                        {spec.icon}
                        <span>{spec.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedGender} onValueChange={setSelectedGender}>
                <SelectTrigger>
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any Gender</SelectItem>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>

              <Select value={maxDistance} onValueChange={setMaxDistance}>
                <SelectTrigger>
                  <SelectValue placeholder="Distance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any Distance</SelectItem>
                  <SelectItem value="2">Within 2km</SelectItem>
                  <SelectItem value="5">Within 5km</SelectItem>
                  <SelectItem value="10">Within 10km</SelectItem>
                  <SelectItem value="20">Within 20km</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="experience">Experience</SelectItem>
                  <SelectItem value="fee">Consultation Fee</SelectItem>
                  <SelectItem value="distance">Distance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
            {`Found ${filteredDoctors.length} doctors`}
          </p>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {`${filteredDoctors.length} results`}
            </span>
          </div>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <UserSearch className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {'No doctors found'}
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'Try adjusting your search criteria or filters'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
