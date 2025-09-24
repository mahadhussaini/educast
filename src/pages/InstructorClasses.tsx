import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { InstructorSidebar } from '../components/layout/InstructorSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, formatDuration, getTimeUntilClass, isClassLive } from '../utils';

// Mock data - replace with API calls
const mockClasses = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React development',
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 90,
    maxStudents: 30,
    enrolledStudents: 25,
    status: 'scheduled',
    tags: ['React', 'Frontend', 'JavaScript'],
    meetingLink: null,
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    description: 'Deep dive into TypeScript features and best practices',
    scheduledAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    duration: 120,
    maxStudents: 25,
    enrolledStudents: 18,
    status: 'completed',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    meetingLink: null,
  },
  {
    id: '3',
    title: 'WebRTC Fundamentals',
    description: 'Building real-time communication applications',
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    duration: 60,
    maxStudents: 20,
    enrolledStudents: 15,
    status: 'scheduled',
    tags: ['WebRTC', 'Real-time', 'Video'],
    meetingLink: null,
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    description: 'Build scalable server-side applications with Node.js',
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // day after tomorrow
    duration: 75,
    maxStudents: 35,
    enrolledStudents: 22,
    status: 'scheduled',
    tags: ['Node.js', 'Backend', 'JavaScript'],
    meetingLink: null,
  },
];

export const InstructorClasses: React.FC = () => {
  const [classes, setClasses] = useState(mockClasses);
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'live' | 'completed'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClasses = classes.filter(cls => {
    const matchesFilter = filter === 'all' || cls.status === filter;
    const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'Scheduled';
      case 'live':
        return 'Live Now';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  const startClass = async (classId: string) => {
    // In a real app, this would generate a meeting link and start the live session
    console.log('Starting class:', classId);
    // Update class status to live
    setClasses(prev => prev.map(cls =>
      cls.id === classId
        ? { ...cls, status: 'live', meetingLink: `/live/${classId}` }
        : cls
    ));
  };

  const endClass = async (classId: string) => {
    console.log('Ending class:', classId);
    setClasses(prev => prev.map(cls =>
      cls.id === classId
        ? { ...cls, status: 'completed', meetingLink: null }
        : cls
    ));
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
            <p className="mt-2 text-gray-600">Manage your live classes and view student enrollment</p>
          </div>
          <Link to="/instructor/classes/create">
            <Button>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Class
            </Button>
          </Link>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search classes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'scheduled', 'live', 'completed'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={cn(
                      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      filter === status
                        ? 'bg-primary-100 text-primary-700 border-2 border-primary-500'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    )}
                  >
                    {status === 'all' ? 'All Classes' : getStatusText(status)}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Classes List */}
        <div className="space-y-6">
          {filteredClasses.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No classes found</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm ? 'Try adjusting your search terms.' : 'Create your first class to get started.'}
                </p>
                {!searchTerm && (
                  <Link to="/instructor/classes/create">
                    <Button>Create Your First Class</Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredClasses.map((classItem) => (
              <Card key={classItem.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 mb-4 lg:mb-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{classItem.title}</h3>
                          <p className="text-gray-600 mt-1 line-clamp-2">{classItem.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>{formatDateTime(classItem.scheduledAt)}</span>
                            <span>{formatDuration(classItem.duration)}</span>
                            <span>{classItem.enrolledStudents}/{classItem.maxStudents} students</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {classItem.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="ml-4 flex flex-col items-end space-y-2">
                          <span className={cn('px-3 py-1 text-sm rounded-full', getStatusColor(classItem.status))}>
                            {getStatusText(classItem.status)}
                          </span>
                          {classItem.status === 'scheduled' && (
                            <span className="text-xs text-gray-500">
                              {getTimeUntilClass(classItem.scheduledAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 lg:ml-6">
                      {classItem.status === 'scheduled' && isClassLive(classItem.scheduledAt, classItem.duration) && (
                        <Button
                          onClick={() => startClass(classItem.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Start Live Class
                        </Button>
                      )}

                      {classItem.status === 'live' && (
                        <Button
                          onClick={() => endClass(classItem.id)}
                          variant="outline"
                          className="border-red-300 text-red-700 hover:bg-red-50"
                        >
                          End Class
                        </Button>
                      )}

                      <Button variant="outline">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </Button>

                      <Button variant="outline">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};
