import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { InstructorSidebar } from '../components/layout/InstructorSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime } from '../utils';

// Mock data - replace with API calls
const mockAssignments = [
  {
    id: '1',
    title: 'React Components Exercise',
    description: 'Create reusable React components with proper TypeScript typing',
    classTitle: 'Introduction to React',
    classId: '1',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    maxScore: 100,
    submissions: 15,
    totalStudents: 25,
    status: 'active',
    allowLateSubmission: true,
    latePenalty: 5,
  },
  {
    id: '2',
    title: 'TypeScript Interfaces Project',
    description: 'Design and implement TypeScript interfaces for a real-world application',
    classTitle: 'Advanced TypeScript',
    classId: '2',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    maxScore: 150,
    submissions: 18,
    totalStudents: 20,
    status: 'grading',
    allowLateSubmission: false,
    latePenalty: 0,
  },
  {
    id: '3',
    title: 'WebRTC Connection Setup',
    description: 'Implement peer-to-peer connection using WebRTC APIs',
    classTitle: 'WebRTC Fundamentals',
    classId: '3',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    maxScore: 200,
    submissions: 8,
    totalStudents: 15,
    status: 'draft',
    allowLateSubmission: true,
    latePenalty: 10,
  },
  {
    id: '4',
    title: 'React Hooks Deep Dive',
    description: 'Master advanced React hooks patterns and custom hook creation',
    classTitle: 'Introduction to React',
    classId: '1',
    dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    maxScore: 120,
    submissions: 22,
    totalStudents: 25,
    status: 'completed',
    allowLateSubmission: true,
    latePenalty: 3,
  },
];

export const InstructorAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [filter, setFilter] = useState<'all' | 'active' | 'draft' | 'grading' | 'completed'>('all');
  const [sortBy, setSortBy] = useState<'dueDate' | 'createdAt' | 'title'>('dueDate');

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'all') return true;
    return assignment.status === filter;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case 'createdAt':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100';
      case 'draft':
        return 'text-gray-600 bg-gray-100';
      case 'grading':
        return 'text-orange-600 bg-orange-100';
      case 'completed':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'draft':
        return 'Draft';
      case 'grading':
        return 'Grading';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  const getSubmissionRate = (submissions: number, totalStudents: number) => {
    return Math.round((submissions / totalStudents) * 100);
  };

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).getTime() < Date.now() - 24 * 60 * 60 * 1000;
  };

  const publishAssignment = (assignmentId: string) => {
    setAssignments(prev => prev.map(assignment =>
      assignment.id === assignmentId
        ? { ...assignment, status: 'active' }
        : assignment
    ));
  };

  const duplicateAssignment = (assignmentId: string) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    if (assignment) {
      const newAssignment = {
        ...assignment,
        id: Date.now().toString(),
        title: `${assignment.title} (Copy)`,
        status: 'draft' as const,
        submissions: 0,
        createdAt: new Date(),
      };
      setAssignments(prev => [newAssignment, ...prev]);
    }
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Assignments</h1>
            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600">Create and manage assignments for your students</p>
          </div>

          <Link to="/instructor/assignments/create" className="sm:flex-shrink-0">
            <Button className="w-full sm:w-auto">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Create Assignment</span>
              <span className="sm:hidden">Create</span>
            </Button>
          </Link>
        </div>

        {/* Filters and Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          {/* Status Filter */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                Status
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as typeof filter)}
                className="w-full px-2 sm:px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="grading">Grading</option>
                <option value="completed">Done</option>
              </select>
            </CardContent>
          </Card>

          {/* Sort Options */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full px-2 sm:px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="dueDate">Due Date</option>
                <option value="createdAt">Created</option>
                <option value="title">Title</option>
              </select>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{assignments.length}</p>
                <p className="text-xs sm:text-sm text-gray-600">Total</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-green-600">
                  {assignments.filter(a => a.status === 'active').length}
                </p>
                <p className="text-xs sm:text-sm text-gray-600">Active</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments List */}
        <div className="space-y-6">
          {filteredAssignments.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
                <p className="text-gray-500 mb-4">
                  {filter === 'all' ? 'Create your first assignment to get started.' : `No ${filter} assignments found.`}
                </p>
                <Link to="/instructor/assignments/create">
                  <Button>Create Assignment</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            filteredAssignments.map((assignment) => (
              <Card key={assignment.id}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col space-y-4">
                    {/* Header with title and status */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{assignment.title}</h3>
                          <div className="flex flex-wrap gap-1">
                            <span className={cn('px-2 py-1 text-xs rounded-full', getStatusColor(assignment.status))}>
                              {getStatusText(assignment.status)}
                            </span>
                            {isOverdue(assignment.dueDate) && assignment.status !== 'completed' && (
                              <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                                Overdue
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 line-clamp-2">{assignment.description}</p>
                      </div>
                    </div>

                    {/* Assignment Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium mr-2">Class:</span>
                        <span className="truncate">{assignment.classTitle}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium mr-2">Due:</span>
                        <span>{formatDateTime(assignment.dueDate)}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium mr-2">Score:</span>
                        <span>{assignment.maxScore} pts</span>
                      </div>
                    </div>

                    {/* Submission Stats */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">Submissions:</span>
                          <span className="font-medium">{assignment.submissions}/{assignment.totalStudents}</span>
                          <span className={cn(
                            'px-2 py-1 text-xs rounded-full',
                            getSubmissionRate(assignment.submissions, assignment.totalStudents) >= 80
                              ? 'bg-green-100 text-green-800'
                              : getSubmissionRate(assignment.submissions, assignment.totalStudents) >= 60
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          )}>
                            {getSubmissionRate(assignment.submissions, assignment.totalStudents)}%
                          </span>
                        </div>

                        {assignment.allowLateSubmission && (
                          <span className="text-xs sm:text-sm text-orange-600">
                            Late: -{assignment.latePenalty} pts/day
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2">
                        {assignment.status === 'draft' && (
                          <Button
                            size="sm"
                            onClick={() => publishAssignment(assignment.id)}
                            className="bg-green-600 hover:bg-green-700 text-xs sm:text-sm px-3 py-2"
                          >
                            <span className="hidden sm:inline">Publish</span>
                            <span className="sm:hidden">✓</span>
                          </Button>
                        )}

                        {assignment.status === 'grading' && (
                          <Button variant="outline" size="sm" className="text-xs sm:text-sm px-3 py-2">
                            <span className="hidden sm:inline">Grade</span>
                            <span className="sm:hidden">📝</span>
                          </Button>
                        )}

                        <Button variant="outline" size="sm" className="text-xs sm:text-sm px-3 py-2">
                          <span className="hidden sm:inline">View</span>
                          <span className="sm:hidden">👁</span>
                        </Button>

                        <Button variant="outline" size="sm" className="text-xs sm:text-sm px-3 py-2">
                          <span className="hidden sm:inline">Edit</span>
                          <span className="sm:hidden">✏️</span>
                        </Button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full">
                      <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-1">
                        <span>Submission Progress</span>
                        <span>{assignment.submissions}/{assignment.totalStudents}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${getSubmissionRate(assignment.submissions, assignment.totalStudents)}%` }}
                        ></div>
                      </div>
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
