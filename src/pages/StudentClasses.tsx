import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, formatDuration, getTimeUntilClass, isClassLive } from '../utils';

// Mock data - replace with API calls
const mockClasses = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React development with hands-on projects and real-world examples.',
    instructor: 'John Instructor',
    instructorId: '1',
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 90,
    maxStudents: 30,
    enrolledStudents: 25,
    status: 'scheduled',
    tags: ['React', 'Frontend', 'JavaScript'],
    price: 29.99,
    rating: 4.8,
    reviewCount: 156,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    description: 'Master TypeScript with advanced concepts, generics, and enterprise-level patterns.',
    instructor: 'Sarah Developer',
    instructorId: '2',
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    duration: 120,
    maxStudents: 25,
    enrolledStudents: 18,
    status: 'scheduled',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    price: 39.99,
    rating: 4.9,
    reviewCount: 89,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
  },
  {
    id: '3',
    title: 'WebRTC Fundamentals',
    description: 'Build real-time communication applications with WebRTC technology.',
    instructor: 'Mike Engineer',
    instructorId: '3',
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // day after tomorrow
    duration: 60,
    maxStudents: 20,
    enrolledStudents: 12,
    status: 'scheduled',
    tags: ['WebRTC', 'Real-time', 'Video'],
    price: 34.99,
    rating: 4.7,
    reviewCount: 67,
    thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=250&fit=crop',
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    description: 'Build scalable server-side applications with Node.js and Express.',
    instructor: 'Alex Backend',
    instructorId: '4',
    scheduledAt: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    duration: 75,
    maxStudents: 35,
    enrolledStudents: 22,
    status: 'scheduled',
    tags: ['Node.js', 'Backend', 'JavaScript'],
    price: 44.99,
    rating: 4.6,
    reviewCount: 134,
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
  },
  {
    id: '5',
    title: 'Python Data Science',
    description: 'Learn data analysis, visualization, and machine learning with Python.',
    instructor: 'Data Expert',
    instructorId: '5',
    scheduledAt: new Date(Date.now() + 96 * 60 * 60 * 1000), // 4 days from now
    duration: 90,
    maxStudents: 40,
    enrolledStudents: 28,
    status: 'scheduled',
    tags: ['Python', 'Data Science', 'ML'],
    price: 49.99,
    rating: 4.8,
    reviewCount: 203,
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
  },
  {
    id: '6',
    title: 'UI/UX Design Principles',
    description: 'Master the fundamentals of user interface and user experience design.',
    instructor: 'Design Pro',
    instructorId: '6',
    scheduledAt: new Date(Date.now() + 120 * 60 * 60 * 1000), // 5 days from now
    duration: 60,
    maxStudents: 25,
    enrolledStudents: 19,
    status: 'scheduled',
    tags: ['UI/UX', 'Design', 'Figma'],
    price: 39.99,
    rating: 4.9,
    reviewCount: 178,
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop',
  },
];

export const StudentClasses: React.FC = () => {
  const [classes, setClasses] = useState(mockClasses);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'rating' | 'popularity'>('date');
  const [enrolledClasses, setEnrolledClasses] = useState<string[]>(['1']); // Mock enrolled classes

  // Get all unique tags
  const allTags = Array.from(new Set(classes.flatMap(cls => cls.tags)));

  // Filter and sort classes
  const filteredClasses = classes
    .filter(cls => {
      const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cls.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cls.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cls.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesTag = selectedTag === 'all' || cls.tags.includes(selectedTag);

      return matchesSearch && matchesTag && cls.status === 'scheduled';
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'popularity':
          return b.enrolledStudents - a.enrolledStudents;
        default:
          return 0;
      }
    });

  const enrollInClass = async (classId: string) => {
    // In a real app, this would make an API call to enroll the student
    console.log('Enrolling in class:', classId);
    setEnrolledClasses(prev => [...prev, classId]);

    // Update enrolled count
    setClasses(prev => prev.map(cls =>
      cls.id === classId
        ? { ...cls, enrolledStudents: cls.enrolledStudents + 1 }
        : cls
    ));
  };

  const isEnrolled = (classId: string) => enrolledClasses.includes(classId);
  const isClassFull = (classItem: typeof mockClasses[0]) => classItem.enrolledStudents >= classItem.maxStudents;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={cn(
          'w-4 h-4',
          i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
        )}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Browse Classes</h1>
          <p className="mt-2 text-gray-600">Discover and enroll in live classes taught by expert instructors</p>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="lg:col-span-2">
                <input
                  type="text"
                  placeholder="Search classes, instructors, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Tag Filter */}
              <div>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Topics</option>
                  {allTags.map(tag => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="date">Sort by Date</option>
                  <option value="price">Sort by Price</option>
                  <option value="rating">Sort by Rating</option>
                  <option value="popularity">Sort by Popularity</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Classes Grid */}
        {filteredClasses.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No classes found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or browse different topics.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((classItem) => (
              <Card key={classItem.id} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={classItem.thumbnail}
                    alt={classItem.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-white bg-opacity-90 text-gray-900 text-xs font-medium rounded">
                      ${classItem.price}
                    </span>
                  </div>
                  {isEnrolled(classItem.id) && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                        Enrolled
                      </span>
                    </div>
                  )}
                </div>

                <CardContent className="p-4">
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                      {classItem.title}
                    </h3>
                    <p className="text-sm text-gray-600">by {classItem.instructor}</p>
                  </div>

                  <p className="text-sm text-gray-700 mb-3 line-clamp-3">
                    {classItem.description}
                  </p>

                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex items-center">
                      {renderStars(classItem.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {classItem.rating} ({classItem.reviewCount} reviews)
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>{formatDateTime(classItem.scheduledAt)}</span>
                    <span>{formatDuration(classItem.duration)}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {classItem.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      {classItem.enrolledStudents}/{classItem.maxStudents} enrolled
                    </div>

                    {isEnrolled(classItem.id) ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled
                        className="bg-green-50 border-green-300 text-green-700"
                      >
                        Enrolled
                      </Button>
                    ) : isClassFull(classItem) ? (
                      <Button size="sm" disabled>
                        Class Full
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => enrollInClass(classItem.id)}
                      >
                        Enroll Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Load More - Placeholder for pagination */}
        {filteredClasses.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline">
              Load More Classes
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};
