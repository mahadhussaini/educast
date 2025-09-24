import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, getTimeUntilClass, isClassLive } from '../utils';

// Mock data - replace with API calls
const mockEnrolledClasses = [
  {
    id: '1',
    title: 'Introduction to React',
    instructor: 'John Instructor',
    description: 'Learn the fundamentals of React development including components, state, and props.',
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 90,
    maxStudents: 30,
    enrolledStudents: 25,
    status: 'scheduled',
    progress: 75, // percentage
    lastAccessed: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    nextClass: new Date(Date.now() + 2 * 60 * 60 * 1000),
    totalClasses: 12,
    completedClasses: 9,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.8,
    category: 'Frontend Development',
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    instructor: 'Sarah Developer',
    description: 'Deep dive into TypeScript advanced features, generics, and type system design.',
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    duration: 120,
    maxStudents: 25,
    enrolledStudents: 18,
    status: 'scheduled',
    progress: 45,
    lastAccessed: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    nextClass: new Date(Date.now() + 24 * 60 * 60 * 1000),
    totalClasses: 10,
    completedClasses: 4,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.6,
    category: 'Programming Languages',
  },
  {
    id: '3',
    title: 'WebRTC Fundamentals',
    instructor: 'Mike Engineer',
    description: 'Master real-time communication with WebRTC, peer-to-peer connections, and media streaming.',
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // day after tomorrow
    duration: 60,
    maxStudents: 20,
    enrolledStudents: 15,
    status: 'scheduled',
    progress: 20,
    lastAccessed: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    nextClass: new Date(Date.now() + 48 * 60 * 60 * 1000),
    totalClasses: 8,
    completedClasses: 1,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.9,
    category: 'Web Development',
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    instructor: 'Alex Backend',
    description: 'Build scalable server-side applications with Node.js, Express, and modern backend patterns.',
    scheduledAt: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    duration: 75,
    maxStudents: 35,
    enrolledStudents: 22,
    status: 'scheduled',
    progress: 60,
    lastAccessed: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    nextClass: new Date(Date.now() + 72 * 60 * 60 * 1000),
    totalClasses: 15,
    completedClasses: 9,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.7,
    category: 'Backend Development',
  },
];

const mockCompletedClasses = [
  {
    id: '5',
    title: 'JavaScript Fundamentals',
    instructor: 'Emma JS',
    completedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    grade: '95%',
    certificateId: 'CERT-2024-001',
    duration: 60,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.8,
    category: 'Programming',
  },
  {
    id: '6',
    title: 'CSS Advanced Techniques',
    instructor: 'Lisa Designer',
    completedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
    grade: '88%',
    certificateId: 'CERT-2024-002',
    duration: 45,
    thumbnail: '/api/placeholder/300/200',
    rating: 4.5,
    category: 'Design',
  },
];

export const StudentMyClasses: React.FC = () => {
  const [enrolledClasses, setEnrolledClasses] = useState(mockEnrolledClasses);
  const [completedClasses, setCompletedClasses] = useState(mockCompletedClasses);
  const [activeTab, setActiveTab] = useState<'enrolled' | 'completed'>('enrolled');
  const [filter, setFilter] = useState<'all' | 'in-progress' | 'upcoming'>('all');
  const [sortBy, setSortBy] = useState<'title' | 'progress' | 'next-class' | 'rating'>('title');

  const filteredEnrolledClasses = enrolledClasses
    .filter(cls => {
      switch (filter) {
        case 'in-progress':
          return cls.progress > 0 && cls.progress < 100;
        case 'upcoming':
          return cls.progress === 0;
        default:
          return true;
      }
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'progress':
          return b.progress - a.progress;
        case 'next-class':
          return a.nextClass.getTime() - b.nextClass.getTime();
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'text-blue-600 bg-blue-100';
      case 'live':
        return 'text-green-600 bg-green-100';
      case 'completed':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 50) return 'text-blue-600';
    if (progress >= 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  const joinClass = (classId: string) => {
    console.log('Joining class:', classId);
    // Navigate to live class or show join modal
  };

  const continueClass = (classId: string) => {
    console.log('Continuing class:', classId);
    // Navigate to class materials or next lesson
  };

  const viewCertificate = (certificateId: string) => {
    console.log('Viewing certificate:', certificateId);
    // Navigate to certificate page or download
  };

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
            <p className="mt-2 text-gray-600">Manage your enrolled and completed courses</p>
          </div>

          <Link to="/student/classes">
            <Button>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Browse More Classes
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{enrolledClasses.length}</p>
                <p className="text-sm text-gray-600 mt-1">Enrolled Classes</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{completedClasses.length}</p>
                <p className="text-sm text-gray-600 mt-1">Completed</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">
                  {enrolledClasses.filter(c => c.progress > 0).length}
                </p>
                <p className="text-sm text-gray-600 mt-1">In Progress</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">
                  {Math.round(enrolledClasses.reduce((acc, c) => acc + c.rating, 0) / enrolledClasses.length * 10) / 10}
                </p>
                <p className="text-sm text-gray-600 mt-1">Avg Rating</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('enrolled')}
                className={cn(
                  'py-2 px-1 border-b-2 font-medium text-sm',
                  activeTab === 'enrolled'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
              >
                Enrolled ({enrolledClasses.length})
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={cn(
                  'py-2 px-1 border-b-2 font-medium text-sm',
                  activeTab === 'completed'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
              >
                Completed ({completedClasses.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Filters and Sort */}
        {activeTab === 'enrolled' && (
          <Card className="mb-8">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filter by Status
                  </label>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as typeof filter)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="all">All Classes</option>
                    <option value="in-progress">In Progress</option>
                    <option value="upcoming">Upcoming</option>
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
                    <option value="title">Course Title</option>
                    <option value="progress">Progress</option>
                    <option value="next-class">Next Class</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Class Lists */}
        {activeTab === 'enrolled' ? (
          <div className="space-y-6">
            {filteredEnrolledClasses.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No classes found</h3>
                  <p className="text-gray-500 mb-4">
                    {filter === 'all' ? 'You haven\'t enrolled in any classes yet.' : `No ${filter.replace('-', ' ')} classes found.`}
                  </p>
                  <Link to="/student/classes">
                    <Button>Browse Classes</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredEnrolledClasses.map((course) => (
                  <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    {/* Course Header */}
                    <div className="p-6 pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                            <span className={cn('px-2 py-1 text-xs rounded-full', getStatusColor(course.status))}>
                              {course.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
                          <p className="text-sm text-gray-700 line-clamp-2">{course.description}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progress</span>
                          <span className={cn('font-medium', getProgressColor(course.progress))}>
                            {course.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={cn(
                              'h-2 rounded-full transition-all duration-300',
                              course.progress >= 80 ? 'bg-green-600' :
                              course.progress >= 50 ? 'bg-blue-600' :
                              course.progress >= 20 ? 'bg-yellow-600' : 'bg-red-600'
                            )}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {course.completedClasses} of {course.totalClasses} classes completed
                        </p>
                      </div>

                      {/* Class Info */}
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                        <div>
                          <span className="font-medium">Next Class:</span>
                          <p>{formatDateTime(course.nextClass)}</p>
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span>
                          <p>{course.duration} min</p>
                        </div>
                        <div>
                          <span className="font-medium">Enrollment:</span>
                          <p>{course.enrolledStudents}/{course.maxStudents}</p>
                        </div>
                        <div>
                          <span className="font-medium">Rating:</span>
                          <p>{course.rating}/5.0</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        {isClassLive(course.nextClass, 60) ? (
                          <Button
                            onClick={() => joinClass(course.id)}
                            className="flex-1"
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            Join Live
                          </Button>
                        ) : (
                          <Button
                            onClick={() => continueClass(course.id)}
                            variant="outline"
                            className="flex-1"
                          >
                            Continue Learning
                          </Button>
                        )}

                        <Button variant="outline">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Completed Classes */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {completedClasses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Completed
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
                      <p className="text-sm text-gray-700 line-clamp-2">
                        Completed on {formatDateTime(course.completedAt)}
                      </p>
                    </div>
                  </div>

                  {/* Grade and Certificate */}
                  <div className="bg-green-50 p-3 rounded-lg mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-800 font-medium">Final Grade</p>
                        <p className="text-lg font-bold text-green-600">{course.grade}</p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => viewCertificate(course.certificateId)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        View Certificate
                      </Button>
                    </div>
                  </div>

                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="font-medium">Duration:</span>
                      <p>{course.duration} min</p>
                    </div>
                    <div>
                      <span className="font-medium">Rating:</span>
                      <p>{course.rating}/5.0</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <Button variant="outline" className="flex-1">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Materials
                    </Button>

                    <Button variant="outline">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};
