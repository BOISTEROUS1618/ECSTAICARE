'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ArrowLeft, 
  FileText, 
  Search, 
  Download, 
  Share, 
  Calendar,
  Clock,
  User,
  Hospital,
  Pill,
  TestTube,
  Syringe,
  Heart,
  FileImage,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  AlertCircle,
  CheckCircle,
  Activity,
  TrendingUp,
  Bookmark
} from 'lucide-react';

interface MedicalRecord {
  id: string;
  title: string;
  description: string;
  category: 'CONSULTATION' | 'TEST_RESULT' | 'PRESCRIPTION' | 'VACCINATION' | 'SURGERY' | 'EMERGENCY' | 'CHECKUP' | 'OTHER';
  date: string;
  doctorName?: string;
  clinicName?: string;
  fileUrl?: string;
  createdAt: string;
  important: boolean;
}

interface Prescription {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  prescribedBy: string;
  prescribedDate: string;
  isActive: boolean;
  refillsLeft: number;
}

interface TestResult {
  id: string;
  testName: string;
  testType: string;
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'CANCELLED';
  results?: string;
  normalRange?: string;
  labName: string;
  reportUrl?: string;
}

interface MedicalLogbookProps {
  onBack: () => void;
}

// Mock data for demonstration
const mockMedicalRecords: MedicalRecord[] = [
  {
    id: '1',
    title: 'Annual Physical Checkup',
    description: 'Comprehensive physical examination with vitals check and blood work.',
    category: 'CHECKUP',
    date: '2024-06-15',
    doctorName: 'Dr. Sarah Johnson',
    clinicName: 'City Medical Center',
    fileUrl: '/reports/checkup-2024.pdf',
    createdAt: '2024-06-15T10:00:00Z',
    important: true
  },
  {
    id: '2',
    title: 'Blood Test Results',
    description: 'Complete Blood Count (CBC) and Lipid Profile results showing normal values.',
    category: 'TEST_RESULT',
    date: '2024-06-10',
    doctorName: 'Dr. Michael Chen',
    clinicName: 'LabCorp',
    fileUrl: '/reports/blood-test-june.pdf',
    createdAt: '2024-06-10T14:30:00Z',
    important: false
  },
  {
    id: '3',
    title: 'Flu Vaccination',
    description: 'Annual influenza vaccination administered.',
    category: 'VACCINATION',
    date: '2024-05-20',
    doctorName: 'Dr. Emily Rodriguez',
    clinicName: 'Community Health Center',
    fileUrl: '/reports/flu-vaccine-2024.pdf',
    createdAt: '2024-05-20T09:15:00Z',
    important: false
  },
  {
    id: '4',
    title: 'Cardiology Consultation',
    description: 'Follow-up consultation for chest pain. EKG normal, recommended lifestyle changes.',
    category: 'CONSULTATION',
    date: '2024-05-15',
    doctorName: 'Dr. Robert Kim',
    clinicName: 'Heart Care Clinic',
    fileUrl: '/reports/cardiology-consult.pdf',
    createdAt: '2024-05-15T11:45:00Z',
    important: true
  }
];

const mockPrescriptions: Prescription[] = [
  {
    id: '1',
    medicationName: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    duration: '30 days',
    instructions: 'Take with food in the morning',
    prescribedBy: 'Dr. Sarah Johnson',
    prescribedDate: '2024-06-15',
    isActive: true,
    refillsLeft: 2
  },
  {
    id: '2',
    medicationName: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    duration: '90 days',
    instructions: 'Take with meals',
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: '2024-05-01',
    isActive: true,
    refillsLeft: 1
  },
  {
    id: '3',
    medicationName: 'Ibuprofen',
    dosage: '400mg',
    frequency: 'As needed',
    duration: '7 days',
    instructions: 'Take with food, maximum 3 times daily',
    prescribedBy: 'Dr. Emily Rodriguez',
    prescribedDate: '2024-04-20',
    isActive: false,
    refillsLeft: 0
  }
];

const mockTestResults: TestResult[] = [
  {
    id: '1',
    testName: 'Complete Blood Count (CBC)',
    testType: 'BLOOD_TEST',
    date: '2024-06-10',
    status: 'COMPLETED',
    results: 'All values within normal range',
    normalRange: 'WBC: 4.5-11.0, RBC: 4.0-5.5, Hemoglobin: 12-16',
    labName: 'LabCorp',
    reportUrl: '/reports/cbc-june-2024.pdf'
  },
  {
    id: '2',
    testName: 'Lipid Profile',
    testType: 'BLOOD_TEST',
    date: '2024-06-10',
    status: 'COMPLETED',
    results: 'Total cholesterol: 185 mg/dL, LDL: 110 mg/dL, HDL: 55 mg/dL',
    normalRange: 'Total: <200, LDL: <100, HDL: >40',
    labName: 'LabCorp',
    reportUrl: '/reports/lipid-june-2024.pdf'
  },
  {
    id: '3',
    testName: 'Chest X-Ray',
    testType: 'IMAGING',
    date: '2024-05-15',
    status: 'COMPLETED',
    results: 'Normal chest X-ray, no abnormalities detected',
    labName: 'City Medical Center',
    reportUrl: '/reports/chest-xray-may.pdf'
  },
  {
    id: '4',
    testName: 'HbA1c',
    testType: 'BLOOD_TEST',
    date: '2024-07-05',
    status: 'PENDING',
    labName: 'Quest Diagnostics'
  }
];

const categoryIcons = {
  'CONSULTATION': <User className="w-4 h-4" />,
  'TEST_RESULT': <TestTube className="w-4 h-4" />,
  'PRESCRIPTION': <Pill className="w-4 h-4" />,
  'VACCINATION': <Syringe className="w-4 h-4" />,
  'SURGERY': <Heart className="w-4 h-4" />,
  'EMERGENCY': <AlertCircle className="w-4 h-4" />,
  'CHECKUP': <CheckCircle className="w-4 h-4" />,
  'OTHER': <FileText className="w-4 h-4" />
};

const categoryColors = {
  'CONSULTATION': 'bg-blue-100 text-blue-800 border-blue-200',
  'TEST_RESULT': 'bg-green-100 text-green-800 border-green-200',
  'PRESCRIPTION': 'bg-purple-100 text-purple-800 border-purple-200',
  'VACCINATION': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'SURGERY': 'bg-red-100 text-red-800 border-red-200',
  'EMERGENCY': 'bg-red-100 text-red-800 border-red-200',
  'CHECKUP': 'bg-green-100 text-green-800 border-green-200',
  'OTHER': 'bg-gray-100 text-gray-800 border-gray-200'
};

export function MedicalLogbook({ onBack }: MedicalLogbookProps): JSX.Element {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<string>('records');
  const [records] = useState<MedicalRecord[]>(mockMedicalRecords);
  const [prescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [testResults] = useState<TestResult[]>(mockTestResults);

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.clinicName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'ALL' || record.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const filteredPrescriptions = prescriptions.filter(prescription => 
    prescription.medicationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.prescribedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTestResults = testResults.filter(test => 
    test.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.labName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownload = (fileUrl: string, fileName: string): void => {
    // In a real app, this would download the file
    console.log(`Downloading: ${fileName} from ${fileUrl}`);
  };

  const handleShare = (record: MedicalRecord): void => {
    // In a real app, this would open a sharing dialog
    console.log(`Sharing record: ${record.title}`);
  };

  const renderRecordsTab = (): JSX.Element => (
    <div className="space-y-4">
      {filteredRecords.map((record) => (
        <Card key={record.id} className={`hover:shadow-md transition-shadow ${record.important ? 'ring-2 ring-orange-200 bg-orange-50' : 'bg-white'}`}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <Badge className={`${categoryColors[record.category]} border`}>
                    {categoryIcons[record.category]}
                    <span className="ml-1 text-xs">{record.category.replace('_', ' ')}</span>
                  </Badge>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {record.title}
                    </CardTitle>
                    {record.important && (
                      <Bookmark className="w-4 h-4 text-orange-500 fill-current" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {record.description}
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(record.date).toLocaleDateString()}</span>
                    </div>
                    {record.doctorName && (
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{record.doctorName}</span>
                      </div>
                    )}
                    {record.clinicName && (
                      <div className="flex items-center space-x-1">
                        <Hospital className="w-3 h-3" />
                        <span>{record.clinicName}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare(record)}
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                >
                  <Share className="w-4 h-4" />
                </Button>
                {record.fileUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownload(record.fileUrl!, record.title)}
                    className="text-green-600 border-green-200 hover:bg-green-50"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );

  const renderPrescriptionsTab = (): JSX.Element => (
    <div className="space-y-4">
      {filteredPrescriptions.map((prescription) => (
        <Card key={prescription.id} className={`hover:shadow-md transition-shadow ${prescription.isActive ? 'bg-white' : 'bg-gray-50'}`}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${prescription.isActive ? 'bg-green-100' : 'bg-gray-200'}`}>
                    <Pill className={`w-6 h-6 ${prescription.isActive ? 'text-green-600' : 'text-gray-400'}`} />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {prescription.medicationName}
                    </CardTitle>
                    <Badge className={prescription.isActive ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-800 border-gray-200'}>
                      {prescription.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                    <div>
                      <span className="text-gray-600">Dosage: </span>
                      <span className="font-medium">{prescription.dosage}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Frequency: </span>
                      <span className="font-medium">{prescription.frequency}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Duration: </span>
                      <span className="font-medium">{prescription.duration}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Refills Left: </span>
                      <span className="font-medium">{prescription.refillsLeft}</span>
                    </div>
                  </div>
                  {prescription.instructions && (
                    <p className="text-sm text-gray-600 mt-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                      <span className="font-medium">Instructions: </span>
                      {prescription.instructions}
                    </p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{prescription.prescribedBy}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(prescription.prescribedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                {prescription.isActive && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-orange-600 border-orange-200 hover:bg-orange-50"
                  >
                    {'Refill'}
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );

  const renderTestsTab = (): JSX.Element => (
    <div className="space-y-4">
      {filteredTestResults.map((test) => (
        <Card key={test.id} className="hover:shadow-md transition-shadow bg-white">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    test.status === 'COMPLETED' ? 'bg-green-100' : 
                    test.status === 'PENDING' ? 'bg-yellow-100' : 'bg-red-100'
                  }`}>
                    <TestTube className={`w-6 h-6 ${
                      test.status === 'COMPLETED' ? 'text-green-600' : 
                      test.status === 'PENDING' ? 'text-yellow-600' : 'text-red-600'
                    }`} />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {test.testName}
                    </CardTitle>
                    <Badge className={`${
                      test.status === 'COMPLETED' ? 'bg-green-100 text-green-800 border-green-200' : 
                      test.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 
                      'bg-red-100 text-red-800 border-red-200'
                    } border`}>
                      {test.status}
                    </Badge>
                  </div>
                  {test.results && (
                    <p className="text-sm text-gray-600 mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                      <span className="font-medium">Results: </span>
                      {test.results}
                    </p>
                  )}
                  {test.normalRange && (
                    <p className="text-sm text-gray-600 mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                      <span className="font-medium">Normal Range: </span>
                      {test.normalRange}
                    </p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(test.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Hospital className="w-3 h-3" />
                      <span>{test.labName}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {test.reportUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownload(test.reportUrl!, test.testName)}
                    className="text-green-600 border-green-200 hover:bg-green-50"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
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
                <div className="flex items-center justify-center w-8 h-8 bg-orange-600 rounded-full">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'Medical Logbook'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Your Health Records & History'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="text-blue-600 border-blue-200 hover:bg-blue-50"
              >
                <Plus className="w-4 h-4 mr-1" />
                {'Add Record'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search and Filter */}
        <Card className="mb-6 bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search records, medications, or tests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-gray-600 border-gray-200 hover:bg-gray-50"
              >
                <Filter className="w-4 h-4 mr-1" />
                {'Filter'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="records">
              <FileText className="w-4 h-4 mr-2" />
              {'Records'}
            </TabsTrigger>
            <TabsTrigger value="prescriptions">
              <Pill className="w-4 h-4 mr-2" />
              {'Prescriptions'}
            </TabsTrigger>
            <TabsTrigger value="tests">
              <TestTube className="w-4 h-4 mr-2" />
              {'Test Results'}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="records" className="mt-6">
            <div className="space-y-4">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Records</p>
                        <p className="text-2xl font-bold text-gray-900">{records.length}</p>
                      </div>
                      <FileText className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">This Month</p>
                        <p className="text-2xl font-bold text-gray-900">3</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Important</p>
                        <p className="text-2xl font-bold text-gray-900">2</p>
                      </div>
                      <Bookmark className="w-8 h-8 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Last Updated</p>
                        <p className="text-2xl font-bold text-gray-900">2d</p>
                      </div>
                      <Clock className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>
              {renderRecordsTab()}
            </div>
          </TabsContent>

          <TabsContent value="prescriptions" className="mt-6">
            {renderPrescriptionsTab()}
          </TabsContent>

          <TabsContent value="tests" className="mt-6">
            {renderTestsTab()}
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {((activeTab === 'records' && filteredRecords.length === 0) ||
          (activeTab === 'prescriptions' && filteredPrescriptions.length === 0) ||
          (activeTab === 'tests' && filteredTestResults.length === 0)) && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {`No ${activeTab} found`}
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'Try adjusting your search terms or add new records'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
