import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { InstructorSidebar } from '../components/layout/InstructorSidebar';
import { FileUpload } from '../components/file/FileUpload';
import { FileList } from '../components/file/FileList';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

interface Resource {
  id: string;
  name: string;
  type: 'pdf' | 'video' | 'document' | 'image';
  url: string;
  size: number;
  uploadedAt: Date;
  uploadedBy: string;
  description: string;
}

// Mock data - replace with API calls
const mockResources: Resource[] = [
  {
    id: '1',
    name: 'React Fundamentals.pdf',
    type: 'pdf',
    url: '#',
    size: 2048576, // 2MB
    uploadedAt: new Date('2024-01-15'),
    uploadedBy: 'John Instructor',
    description: 'Complete guide to React fundamentals including components, props, and state',
  },
  {
    id: '2',
    name: 'JavaScript ES6+ Features.mp4',
    type: 'video',
    url: '#',
    size: 52428800, // 50MB
    uploadedAt: new Date('2024-01-10'),
    uploadedBy: 'John Instructor',
    description: 'Video tutorial covering modern JavaScript features and best practices',
  },
  {
    id: '3',
    name: 'Component Lifecycle.docx',
    type: 'document',
    url: '#',
    size: 102400, // 100KB
    uploadedAt: new Date('2024-01-08'),
    uploadedBy: 'John Instructor',
    description: 'Detailed explanation of React component lifecycle methods',
  },
];

export const InstructorResources: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<File[]>([]);
  const [uploadDescription, setUploadDescription] = useState('');

  const handleFileSelect = (files: File[]) => {
    setUploadingFiles(files);
  };

  const handleUpload = async () => {
    if (uploadingFiles.length === 0) return;

    // Simulate upload process
    setShowUploadForm(false);

    // In a real app, you'd upload files to your server here
    const newResources: Resource[] = uploadingFiles.map((file, index) => ({
      id: Date.now().toString() + index,
      name: file.name,
      type: getFileType(file.name) as 'pdf' | 'video' | 'document' | 'image',
      url: '#', // Would be the actual URL from server
      size: file.size,
      uploadedAt: new Date(),
      uploadedBy: 'John Instructor', // Would be current user
      description: uploadDescription || '',
    }));

    setResources(prev => [...newResources, ...prev]);
    setUploadingFiles([]);
    setUploadDescription('');
  };

  const handleDownload = (resource: any) => {
    // In a real app, this would trigger a download from the server
    console.log('Downloading:', resource.name);
    // For demo, create a fake download
    const link = document.createElement('a');
    link.href = resource.url;
    link.download = resource.name;
    link.click();
  };

  const handleDelete = (resourceId: string) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      setResources(prev => prev.filter(r => r.id !== resourceId));
    }
  };

  const handleEdit = (resource: any) => {
    // In a real app, this would open an edit modal
    console.log('Editing:', resource);
  };

  const getFileType = (filename: string): string => {
    const extension = filename.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return 'pdf';
      case 'mp4':
      case 'avi':
      case 'mov':
        return 'video';
      case 'doc':
      case 'docx':
        return 'document';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'image';
      default:
        return 'document';
    }
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Class Resources</h1>
            <p className="mt-2 text-gray-600">Upload and manage study materials for your students</p>
          </div>

          <Button onClick={() => setShowUploadForm(!showUploadForm)}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Upload Resources
          </Button>
        </div>

        {/* Upload Form */}
        {showUploadForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Upload New Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <FileUpload
                onFileSelect={handleFileSelect}
                multiple={true}
                maxFiles={10}
                maxSizeMB={100}
              />

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Description (Optional)
                </label>
                <textarea
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Add a description for these resources..."
                  maxLength={500}
                />
                <p className="text-sm text-gray-500">
                  {uploadDescription.length}/500 characters
                </p>
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowUploadForm(false);
                    setUploadingFiles([]);
                    setUploadDescription('');
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={uploadingFiles.length === 0}
                >
                  Upload Resources
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resources List */}
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <FileList
              files={resources}
              onDownload={handleDownload}
              onDelete={handleDelete}
              onEdit={handleEdit}
              canEdit={true}
            />
          </CardContent>
        </Card>

        {/* Resource Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Files</p>
                  <p className="text-2xl font-semibold text-gray-900">{resources.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h4a1 1 0 011 1v2m4 0H9l-.5 16h12L17 4z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Size</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {(resources.reduce((total, file) => total + (file.size || 0), 0) / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Downloads</p>
                  <p className="text-2xl font-semibold text-gray-900">1,247</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};
