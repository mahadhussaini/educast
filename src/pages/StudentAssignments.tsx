import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, getTimeUntilClass } from '../utils';

// Mock data - replace with API calls
const mockAssignments = [
  {
    id: '1',
    title: 'React Components Exercise',
    description: 'Create reusable React components with proper TypeScript typing',
    classTitle: 'Introduction to React',
    instructor: 'John Instructor',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    maxScore: 100,
    status: 'pending', // pending, submitted, graded, overdue
    score: null,
    submittedAt: null,
    gradedAt: null,
    feedback: null,
    attachments: [],
    instructions: 'Create a reusable Button component with TypeScript interfaces. Include variants (primary, secondary, outline) and proper event handling.',
  },
  {
    id: '2',
    title: 'TypeScript Interfaces Project',
    description: 'Design and implement TypeScript interfaces for a real-world application',
    classTitle: 'Advanced TypeScript',
    instructor: 'Sarah Developer',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    maxScore: 150,
    status: 'submitted',
    score: null,
    submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    gradedAt: null,
    feedback: null,
    attachments: ['typescript-interfaces.ts', 'interfaces-demo.pdf'],
    instructions: 'Design TypeScript interfaces for a user management system including User, Role, Permission entities.',
  },
  {
    id: '3',
    title: 'React Hooks Deep Dive',
    description: 'Master advanced React hooks patterns and custom hook creation',
    classTitle: 'Introduction to React',
    instructor: 'John Instructor',
    dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    maxScore: 120,
    status: 'graded',
    score: 95,
    submittedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    gradedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    feedback: 'Excellent work! Your custom hooks are well-structured and properly typed. Consider adding error boundaries for better error handling.',
    attachments: ['custom-hooks.tsx', 'hooks-examples.ts'],
    instructions: 'Create custom React hooks for data fetching, local storage, and form handling.',
  },
  {
    id: '4',
    title: 'WebRTC Connection Setup',
    description: 'Implement peer-to-peer connection using WebRTC APIs',
    classTitle: 'WebRTC Fundamentals',
    instructor: 'Mike Engineer',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    maxScore: 200,
    status: 'pending',
    score: null,
    submittedAt: null,
    gradedAt: null,
    feedback: null,
    attachments: [],
    instructions: 'Implement a basic WebRTC peer connection with signaling server integration.',
  },
];

export const StudentAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'graded' | 'overdue'>('all');
  const [sortBy, setSortBy] = useState<'dueDate' | 'submittedAt' | 'score'>('dueDate');

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'all') return true;
    if (filter === 'overdue') {
      return assignment.status === 'pending' && new Date(assignment.dueDate) < new Date();
    }
    return assignment.status === filter;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case 'submittedAt':
        const aSubmitted = a.submittedAt ? new Date(a.submittedAt).getTime() : 0;
        const bSubmitted = b.submittedAt ? new Date(b.submittedAt).getTime() : 0;
        return bSubmitted - aSubmitted;
      case 'score':
        return (b.score || 0) - (a.score || 0);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-blue-600 bg-blue-100';
      case 'submitted':
        return 'text-orange-600 bg-orange-100';
      case 'graded':
        return 'text-green-600 bg-green-100';
      case 'overdue':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string, dueDate: Date) => {
    if (status === 'pending' && new Date(dueDate) < new Date()) {
      return 'Overdue';
    }
    switch (status) {
      case 'pending':
        return 'Not Submitted';
      case 'submitted':
        return 'Submitted';
      case 'graded':
        return 'Graded';
      default:
        return status;
    }
  };

  const getScoreColor = (score: number | null, maxScore: number) => {
    if (!score) return 'text-gray-600';
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-blue-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const submitAssignment = (assignmentId: string) => {
    // In a real app, this would open a submission modal or redirect to submission page
    console.log('Submitting assignment:', assignmentId);
    setAssignments(prev => prev.map(assignment =>
      assignment.id === assignmentId
        ? {
            ...assignment,
            status: 'submitted',
            submittedAt: new Date(),
            attachments: ['assignment-submission.pdf', 'source-code.zip'] // Mock attachments
          }
        : assignment
    ));
  };

  const viewSubmission = (assignmentId: string) => {
    // In a real app, this would show submission details
    console.log('Viewing submission for:', assignmentId);
  };

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Assignments</h1>
          <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600">View and submit your course assignments</p>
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
                <option value="pending">Pending</option>
                <option value="submitted">Submitted</option>
                <option value="graded">Graded</option>
                <option value="overdue">Overdue</option>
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
                <option value="submittedAt">Submitted</option>
                <option value="score">Score</option>
              </select>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-orange-600">
                  {assignments.filter(a => a.status === 'pending').length}
                </p>
                <p className="text-xs sm:text-sm text-gray-600">Pending</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-green-600">
                  {assignments.filter(a => a.status === 'graded').length}
                </p>
                <p className="text-xs sm:text-sm text-gray-600">Completed</p>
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
                <p className="text-gray-500">
                  {filter === 'all' ? 'You have no assignments yet.' : `No ${filter} assignments found.`}
                </p>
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
                          <span className={cn('px-2 py-1 text-xs rounded-full self-start sm:self-center', getStatusColor(assignment.status))}>
                            {getStatusText(assignment.status, assignment.dueDate)}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-3 line-clamp-2">{assignment.description}</p>
                      </div>
                    </div>

                    {/* Assignment Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium mr-2">Class:</span>
                        <span className="truncate">{assignment.classTitle}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium mr-2">Instructor:</span>
                        <span className="truncate">{assignment.instructor}</span>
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

                    {/* Instructions Preview */}
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700 line-clamp-2">
                        <strong>Instructions:</strong> {assignment.instructions}
                      </p>
                    </div>

                    {/* Status-specific content */}
                    {assignment.status === 'submitted' && assignment.submittedAt && (
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm text-blue-800">
                            <strong>Submitted:</strong> {formatDateTime(assignment.submittedAt)}
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => viewSubmission(assignment.id)}
                            className="text-xs"
                          >
                            View
                          </Button>
                        </div>
                        {assignment.attachments.length > 0 && (
                          <div>
                            <p className="text-xs text-blue-700 mb-1">Attachments:</p>
                            <div className="flex flex-wrap gap-1">
                              {assignment.attachments.map((file, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                  {file}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Grading Details */}
                    {assignment.status === 'graded' && assignment.score !== null && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="text-sm text-green-800">
                              <strong>Score:</strong>
                              <span className={cn('ml-1 font-semibold', getScoreColor(assignment.score, assignment.maxScore))}>
                                {assignment.score}/{assignment.maxScore}
                              </span>
                            </span>
                            {assignment.gradedAt && (
                              <p className="text-xs text-green-600 mt-1">
                                Graded: {formatDateTime(assignment.gradedAt)}
                              </p>
                            )}
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => viewSubmission(assignment.id)}
                            className="text-xs"
                          >
                            Details
                          </Button>
                        </div>
                        {assignment.feedback && (
                          <div>
                            <p className="text-xs text-green-700 mb-1">Feedback:</p>
                            <p className="text-sm text-green-800">{assignment.feedback}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action buttons and due date */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-100">
                      <div className="text-xs sm:text-sm text-gray-500">
                        {assignment.status === 'pending' && getTimeUntilClass(assignment.dueDate) !== 'Class has started'
                          ? `Due ${getTimeUntilClass(assignment.dueDate)}`
                          : assignment.status === 'pending'
                          ? 'Overdue'
                          : ''}
                      </div>

                      <div className="flex gap-2">
                        {assignment.status === 'pending' && (
                          <Button
                            onClick={() => submitAssignment(assignment.id)}
                            className="text-xs sm:text-sm px-3 py-2"
                          >
                            <span className="hidden sm:inline">Submit Assignment</span>
                            <span className="sm:hidden">Submit</span>
                          </Button>
                        )}

                        {(assignment.status === 'submitted' || assignment.status === 'graded') && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => viewSubmission(assignment.id)}
                            className="text-xs sm:text-sm px-3 py-2"
                          >
                            <span className="hidden sm:inline">View Submission</span>
                            <span className="sm:hidden">View</span>
                          </Button>
                        )}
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
