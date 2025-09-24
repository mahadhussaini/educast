import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn } from '../utils';

// Mock data - replace with API calls
const mockResources = [
  {
    id: '1',
    title: 'React Components Cheat Sheet',
    description: 'Comprehensive guide to React component patterns and best practices',
    type: 'pdf',
    size: '2.4 MB',
    classTitle: 'Introduction to React',
    classId: '1',
    uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    downloads: 45,
    category: 'Documentation',
  },
  {
    id: '2',
    title: 'TypeScript Type Definitions',
    description: 'Collection of useful TypeScript type definitions and interfaces',
    type: 'typescript',
    size: '1.1 MB',
    classTitle: 'Advanced TypeScript',
    classId: '2',
    uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    downloads: 23,
    category: 'Code',
  },
  {
    id: '3',
    title: 'WebRTC Setup Guide',
    description: 'Step-by-step guide to setting up WebRTC peer-to-peer connections',
    type: 'pdf',
    size: '3.7 MB',
    classTitle: 'WebRTC Fundamentals',
    classId: '3',
    uploadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    downloads: 67,
    category: 'Tutorial',
  },
  {
    id: '4',
    title: 'Node.js Project Template',
    description: 'Complete Node.js project structure with Express and middleware',
    type: 'zip',
    size: '5.2 MB',
    classTitle: 'Node.js Backend Development',
    classId: '4',
    uploadedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    downloads: 89,
    category: 'Template',
  },
  {
    id: '5',
    title: 'Python Data Analysis Examples',
    description: 'Jupyter notebooks with data analysis examples using pandas and matplotlib',
    type: 'notebook',
    size: '8.1 MB',
    classTitle: 'Python Data Science',
    classId: '5',
    uploadedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    downloads: 156,
    category: 'Examples',
  },
  {
    id: '6',
    title: 'CSS Grid Layout Guide',
    description: 'Visual guide to CSS Grid layout with practical examples',
    type: 'pdf',
    size: '4.3 MB',
    classTitle: 'UI/UX Design Principles',
    classId: '6',
    uploadedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    downloads: 78,
    category: 'Design',
  },
  {
    id: '7',
    title: 'JavaScript ES6+ Features',
    description: 'Comprehensive overview of modern JavaScript features and syntax',
    type: 'pdf',
    size: '1.8 MB',
    classTitle: 'JavaScript Fundamentals',
    classId: '7',
    uploadedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    downloads: 234,
    category: 'Documentation',
  },
  {
    id: '8',
    title: 'React Testing Examples',
    description: 'Unit testing examples using Jest and React Testing Library',
    type: 'typescript',
    size: '2.7 MB',
    classTitle: 'Introduction to React',
    classId: '1',
    uploadedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    downloads: 92,
    category: 'Testing',
  },
];

export const StudentResources: React.FC = () => {
  const [resources, setResources] = useState(mockResources);
  const [filter, setFilter] = useState<'all' | 'recent' | 'popular' | 'type'>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.classTitle.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'all' || resource.type === selectedType;

    const matchesClass = selectedClass === 'all' || resource.classId === selectedClass;

    const matchesFilter = (() => {
      switch (filter) {
        case 'recent':
          const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
          return resource.uploadedAt >= sevenDaysAgo;
        case 'popular':
          return resource.downloads > 50;
        case 'type':
          return matchesType;
        default:
          return true;
      }
    })();

    return matchesSearch && matchesType && matchesClass && matchesFilter;
  });

  const uniqueClasses = Array.from(new Set(resources.map(r => r.classTitle))).sort();

  const resourceTypes = [
    { value: 'all', label: 'All Types', icon: '📁', count: resources.length },
    { value: 'pdf', label: 'PDF Documents', icon: '📄', count: resources.filter(r => r.type === 'pdf').length },
    { value: 'typescript', label: 'TypeScript', icon: '📘', count: resources.filter(r => r.type === 'typescript').length },
    { value: 'zip', label: 'Archives', icon: '📦', count: resources.filter(r => r.type === 'zip').length },
    { value: 'notebook', label: 'Notebooks', icon: '📓', count: resources.filter(r => r.type === 'notebook').length },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return '📄';
      case 'typescript':
        return '📘';
      case 'zip':
        return '📦';
      case 'notebook':
        return '📓';
      default:
        return '📄';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'text-red-600 bg-red-100';
      case 'typescript':
        return 'text-blue-600 bg-blue-100';
      case 'zip':
        return 'text-purple-600 bg-purple-100';
      case 'notebook':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const handleDownload = (resourceId: string) => {
    console.log('Downloading resource:', resourceId);
    // In a real app, this would trigger the download
    const resource = resources.find(r => r.id === resourceId);
    if (resource) {
      // Simulate download
      const link = document.createElement('a');
      link.href = '#'; // Would be the actual file URL
      link.download = `${resource.title}.${resource.type}`;
      link.click();

      // Update download count
      setResources(prev => prev.map(r =>
        r.id === resourceId
          ? { ...r, downloads: r.downloads + 1 }
          : r
      ));
    }
  };

  const handlePreview = (resourceId: string) => {
    console.log('Previewing resource:', resourceId);
    // In a real app, this would open a preview modal
  };

  const totalDownloads = resources.reduce((sum, r) => sum + r.downloads, 0);
  const totalSize = resources.reduce((sum, r) => {
    const sizeMB = parseFloat(r.size.replace(' MB', ''));
    return sum + sizeMB;
  }, 0);

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Resources</h1>
            <p className="mt-2 text-gray-600">Access course materials, downloads, and study resources</p>
          </div>

          <Button variant="outline">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Upload Request
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{resources.length}</p>
                <p className="text-sm text-gray-600 mt-1">Total Resources</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{totalDownloads}</p>
                <p className="text-sm text-gray-600 mt-1">Total Downloads</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{totalSize.toFixed(1)} MB</p>
                <p className="text-sm text-gray-600 mt-1">Total Size</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{uniqueClasses.length}</p>
                <p className="text-sm text-gray-600 mt-1">Classes</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Filter by Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as typeof filter)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Resources</option>
                  <option value="recent">Recently Added</option>
                  <option value="popular">Popular (50+ downloads)</option>
                  <option value="type">By Type</option>
                </select>
              </div>

              {/* Filter by Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {resourceTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.icon} {type.label} ({type.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter by Class */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Classes</option>
                  {uniqueClasses.map(classTitle => (
                    <option key={classTitle} value={classTitle}>
                      {classTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resources Grid */}
        {filteredResources.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || selectedType !== 'all' || selectedClass !== 'all'
                  ? 'Try adjusting your filters to find more resources.'
                  : 'No resources have been uploaded yet.'
                }
              </p>
              {(searchTerm || selectedType !== 'all' || selectedClass !== 'all') && (
                <Button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedType('all');
                    setSelectedClass('all');
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  {/* Resource Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">{getTypeIcon(resource.type)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{resource.title}</h3>
                        <p className="text-sm text-gray-600">{resource.classTitle}</p>
                      </div>
                    </div>
                    <span className={cn('px-2 py-1 text-xs rounded-full', getTypeColor(resource.type))}>
                      {resource.type.toUpperCase()}
                    </span>
                  </div>

                  {/* Resource Description */}
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{resource.description}</p>

                  {/* Resource Meta */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="font-medium">Size:</span>
                      <p>{resource.size}</p>
                    </div>
                    <div>
                      <span className="font-medium">Downloads:</span>
                      <p>{resource.downloads}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="font-medium">Category:</span>
                      <p>{resource.category}</p>
                    </div>
                  </div>

                  {/* Upload Date */}
                  <p className="text-xs text-gray-500 mb-4">
                    Uploaded {resource.uploadedAt.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button
                      onClick={() => handleDownload(resource.id)}
                      className="flex-1"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </Button>

                    <Button
                      onClick={() => handlePreview(resource.id)}
                      variant="outline"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Resource Categories Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Resource Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {resourceTypes.map((type) => (
                <div
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={cn(
                    'p-4 rounded-lg cursor-pointer transition-colors',
                    selectedType === type.value
                      ? 'bg-primary-50 border-2 border-primary-200'
                      : 'bg-gray-50 hover:bg-gray-100'
                  )}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{type.icon}</div>
                    <div className="font-medium text-gray-900 text-sm">{type.label}</div>
                    <div className="text-xs text-gray-500">{type.count} files</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};
