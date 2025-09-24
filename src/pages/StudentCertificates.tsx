import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { CertificateCard } from '../components/certificates/CertificateCard';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn } from '../utils';

// Mock data - replace with API calls
const mockCertificates = [
  {
    id: '1',
    classTitle: 'Introduction to React',
    instructorName: 'John Instructor',
    completionDate: new Date('2024-01-15'),
    grade: '95',
    certificateId: 'CERT-2024-001',
    skills: ['React Fundamentals', 'Component Architecture', 'State Management', 'JSX', 'Props & Events'],
  },
  {
    id: '2',
    classTitle: 'Advanced TypeScript',
    instructorName: 'Sarah Developer',
    completionDate: new Date('2024-02-20'),
    grade: '92',
    certificateId: 'CERT-2024-002',
    skills: ['TypeScript Types', 'Interfaces', 'Generics', 'Advanced Types', 'Type Guards'],
  },
  {
    id: '3',
    classTitle: 'WebRTC Fundamentals',
    instructorName: 'Mike Engineer',
    completionDate: new Date('2024-03-10'),
    grade: '88',
    certificateId: 'CERT-2024-003',
    skills: ['WebRTC API', 'Peer Connections', 'Media Streams', 'Signaling', 'Real-time Communication'],
  },
];

export const StudentCertificates: React.FC = () => {
  const [certificates, setCertificates] = useState(mockCertificates);
  const [filter, setFilter] = useState<'all' | 'recent' | 'grade'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'grade' | 'title'>('date');

  const filteredCertificates = certificates.filter(certificate => {
    if (filter === 'recent') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return certificate.completionDate >= thirtyDaysAgo;
    }
    if (filter === 'grade') {
      return parseFloat(certificate.grade) >= 90;
    }
    return true;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.completionDate).getTime() - new Date(a.completionDate).getTime();
      case 'grade':
        return parseFloat(b.grade) - parseFloat(a.grade);
      case 'title':
        return a.classTitle.localeCompare(b.classTitle);
      default:
        return 0;
    }
  });

  const downloadCertificate = async (certificate: any) => {
    // In a real app, this would generate and download a PDF certificate
    console.log('Downloading certificate:', certificate.certificateId);

    // Simulate download
    const link = document.createElement('a');
    link.href = '#'; // Would be the actual certificate URL
    link.download = `Certificate-${certificate.classTitle.replace(/\s+/g, '-')}.pdf`;
    link.click();
  };

  const shareCertificate = async (certificate: any) => {
    // In a real app, this would open sharing options
    console.log('Sharing certificate:', certificate.certificateId);

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Certificate: ${certificate.classTitle}`,
          text: `I completed ${certificate.classTitle} with a grade of ${certificate.grade}%!`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      const text = `I earned a certificate for completing "${certificate.classTitle}" with a grade of ${certificate.grade}%! Certificate ID: ${certificate.certificateId}`;
      navigator.clipboard.writeText(text);
      // Show success toast (would be implemented)
    }
  };

  const totalCertificates = certificates.length;
  const averageGrade = certificates.length > 0
    ? (certificates.reduce((sum, cert) => sum + parseFloat(cert.grade), 0) / certificates.length).toFixed(1)
    : 0;
  const highAchievements = certificates.filter(cert => parseFloat(cert.grade) >= 90).length;

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
          <p className="mt-2 text-gray-600">View and download certificates for your completed courses</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary-600">{totalCertificates}</p>
                <p className="text-sm text-gray-600 mt-1">Total Certificates</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{averageGrade}%</p>
                <p className="text-sm text-gray-600 mt-1">Average Grade</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-yellow-600">{highAchievements}</p>
                <p className="text-sm text-gray-600 mt-1">High Achievements (90%+)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Controls */}
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter Certificates
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as typeof filter)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Certificates</option>
                  <option value="recent">Completed in Last 30 Days</option>
                  <option value="grade">High Achievements (90%+)</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sort by
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="date">Completion Date</option>
                  <option value="grade">Grade</option>
                  <option value="title">Course Title</option>
                </select>
              </div>

              <div className="flex items-end">
                <Button variant="outline">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificates Grid */}
        {filteredCertificates.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates found</h3>
              <p className="text-gray-500 mb-4">
                {filter === 'all'
                  ? 'Complete some courses to earn your first certificate!'
                  : `No certificates match your current filter.`
                }
              </p>
              {filter === 'all' && (
                <Button>
                  Browse Courses
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onDownload={downloadCertificate}
                onShare={shareCertificate}
              />
            ))}
          </div>
        )}

        {/* Achievement Summary */}
        {certificates.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Achievement Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{totalCertificates}</p>
                  <p className="text-sm text-gray-600">Courses Completed</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{highAchievements}</p>
                  <p className="text-sm text-gray-600">Excellence Awards</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{averageGrade}%</p>
                  <p className="text-sm text-gray-600">Average Performance</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {certificates.reduce((sum, cert) => sum + cert.skills.length, 0)}
                  </p>
                  <p className="text-sm text-gray-600">Skills Acquired</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};
