import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn } from '../utils';

// Mock data - replace with API calls
const mockPerformanceData = {
  overallStats: {
    totalClasses: 8,
    completedClasses: 5,
    currentGPA: 3.8,
    totalCredits: 24,
    averageScore: 87,
    studyHours: 156,
  },
  classPerformance: [
    {
      id: '1',
      title: 'Introduction to React',
      instructor: 'John Instructor',
      progress: 85,
      currentGrade: 'A',
      gradePercentage: 92,
      assignmentsCompleted: 8,
      totalAssignments: 10,
      averageAssignmentScore: 88,
      participationScore: 95,
      lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      classRank: 3,
      totalStudents: 25,
    },
    {
      id: '2',
      title: 'Advanced TypeScript',
      instructor: 'Sarah Developer',
      progress: 60,
      currentGrade: 'B+',
      gradePercentage: 87,
      assignmentsCompleted: 6,
      totalAssignments: 12,
      averageAssignmentScore: 85,
      participationScore: 90,
      lastActivity: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      classRank: 5,
      totalStudents: 20,
    },
    {
      id: '3',
      title: 'WebRTC Fundamentals',
      instructor: 'Mike Engineer',
      progress: 35,
      currentGrade: 'B',
      gradePercentage: 82,
      assignmentsCompleted: 3,
      totalAssignments: 8,
      averageAssignmentScore: 80,
      participationScore: 85,
      lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      classRank: 8,
      totalStudents: 18,
    },
    {
      id: '4',
      title: 'Node.js Backend Development',
      instructor: 'Alex Backend',
      progress: 70,
      currentGrade: 'A-',
      gradePercentage: 89,
      assignmentsCompleted: 7,
      totalAssignments: 10,
      averageAssignmentScore: 87,
      participationScore: 92,
      lastActivity: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      classRank: 2,
      totalStudents: 22,
    },
    {
      id: '5',
      title: 'Python Data Science',
      instructor: 'Emma Data',
      progress: 90,
      currentGrade: 'A',
      gradePercentage: 95,
      assignmentsCompleted: 9,
      totalAssignments: 10,
      averageAssignmentScore: 93,
      participationScore: 98,
      lastActivity: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      classRank: 1,
      totalStudents: 30,
    },
  ],
  recentAssignments: [
    {
      id: '1',
      title: 'React State Management',
      classTitle: 'Introduction to React',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      submitted: false,
      score: null,
      maxScore: 100,
      status: 'pending',
    },
    {
      id: '2',
      title: 'Type Guards Implementation',
      classTitle: 'Advanced TypeScript',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      submitted: true,
      score: 88,
      maxScore: 100,
      status: 'graded',
    },
    {
      id: '3',
      title: 'Component Testing',
      classTitle: 'Introduction to React',
      dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      submitted: true,
      score: 92,
      maxScore: 100,
      status: 'graded',
    },
    {
      id: '4',
      title: 'API Integration Project',
      classTitle: 'Node.js Backend Development',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      submitted: false,
      score: null,
      maxScore: 150,
      status: 'pending',
    },
  ],
  weeklyProgress: [
    { day: 'Mon', hours: 4.5, assignments: 2 },
    { day: 'Tue', hours: 3.2, assignments: 1 },
    { day: 'Wed', hours: 5.1, assignments: 3 },
    { day: 'Thu', hours: 2.8, assignments: 1 },
    { day: 'Fri', hours: 4.0, assignments: 2 },
    { day: 'Sat', hours: 6.2, assignments: 4 },
    { day: 'Sun', hours: 3.7, assignments: 2 },
  ],
  skillProgress: [
    { skill: 'JavaScript', level: 85, trend: 'up' },
    { skill: 'React', level: 78, trend: 'up' },
    { skill: 'TypeScript', level: 65, trend: 'up' },
    { skill: 'Node.js', level: 72, trend: 'stable' },
    { skill: 'WebRTC', level: 45, trend: 'up' },
    { skill: 'Python', level: 88, trend: 'up' },
  ],
};

export const StudentPerformance: React.FC = () => {
  const [performanceData, setPerformanceData] = useState(mockPerformanceData);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'semester'>('month');
  const [selectedMetric, setSelectedMetric] = useState<'grades' | 'progress' | 'time'>('grades');

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'text-green-600 bg-green-100';
      case 'A-':
        return 'text-green-500 bg-green-50';
      case 'B+':
        return 'text-blue-600 bg-blue-100';
      case 'B':
        return 'text-blue-500 bg-blue-50';
      case 'B-':
        return 'text-yellow-600 bg-yellow-100';
      case 'C+':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 60) return 'text-blue-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAssignmentStatusColor = (status: string) => {
    switch (status) {
      case 'graded':
        return 'text-green-600 bg-green-100';
      case 'submitted':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
        return 'text-orange-600 bg-orange-100';
      case 'overdue':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getAssignmentStatusText = (status: string) => {
    switch (status) {
      case 'graded':
        return 'Graded';
      case 'submitted':
        return 'Submitted';
      case 'pending':
        return 'Pending';
      case 'overdue':
        return 'Overdue';
      default:
        return status;
    }
  };

  const calculateTrend = (data: { day: string; hours: number; assignments: number }[]) => {
    const recent = data.slice(-3);
    const previous = data.slice(-6, -3);
    if (previous.length === 0) return 'stable';

    const recentAvg = recent.reduce((sum, d) => sum + d.hours, 0) / recent.length;
    const previousAvg = previous.reduce((sum, d) => sum + d.hours, 0) / previous.length;

    if (recentAvg > previousAvg * 1.1) return 'up';
    if (recentAvg < previousAvg * 0.9) return 'down';
    return 'stable';
  };

  const weeklyTrend = calculateTrend(performanceData.weeklyProgress);

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Performance Dashboard</h1>
            <p className="mt-2 text-gray-600">Track your academic progress and achievements</p>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as typeof selectedPeriod)}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="semester">This Semester</option>
            </select>

            <Button variant="outline">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              View Analytics
            </Button>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{performanceData.overallStats.currentGPA}</p>
                <p className="text-sm text-gray-600 mt-1">Current GPA</p>
                <p className="text-xs text-green-600 mt-1">+0.3 from last semester</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{performanceData.overallStats.averageScore}%</p>
                <p className="text-sm text-gray-600 mt-1">Average Score</p>
                <p className="text-xs text-blue-600 mt-1">Above class average</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{performanceData.overallStats.completedClasses}/{performanceData.overallStats.totalClasses}</p>
                <p className="text-sm text-gray-600 mt-1">Classes Completed</p>
                <p className="text-xs text-green-600 mt-1">{Math.round((performanceData.overallStats.completedClasses / performanceData.overallStats.totalClasses) * 100)}% complete</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{performanceData.overallStats.studyHours}h</p>
                <p className="text-sm text-gray-600 mt-1">Study Hours</p>
                <div className="flex items-center justify-center mt-1">
                  <span className={cn('text-xs px-2 py-1 rounded-full', weeklyTrend === 'up' ? 'bg-green-100 text-green-600' : weeklyTrend === 'down' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600')}>
                    {weeklyTrend === 'up' ? '↗' : weeklyTrend === 'down' ? '↘' : '→'} This week
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Class Performance */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Class Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {performanceData.classPerformance.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{course.title}</h3>
                          <p className="text-sm text-gray-600">by {course.instructor}</p>
                        </div>
                        <div className="text-right">
                          <span className={cn('px-2 py-1 text-sm rounded-full', getGradeColor(course.currentGrade))}>
                            {course.currentGrade} ({course.gradePercentage}%)
                          </span>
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
                              course.progress >= 60 ? 'bg-blue-600' :
                              course.progress >= 40 ? 'bg-yellow-600' : 'bg-red-600'
                            )}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Assignments:</span>
                          <p className="font-medium">{course.assignmentsCompleted}/{course.totalAssignments}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Avg Score:</span>
                          <p className="font-medium">{course.averageAssignmentScore}%</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Participation:</span>
                          <p className="font-medium">{course.participationScore}%</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Class Rank:</span>
                          <p className="font-medium">{course.classRank}/{course.totalStudents}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                          Last activity: {course.lastActivity.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weekly Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceData.weeklyProgress.map((day) => (
                    <div key={day.day} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{day.day}</span>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <div className="text-sm font-medium">{day.hours}h</div>
                          <div className="text-xs text-gray-500">{day.assignments} assignments</div>
                        </div>
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${Math.min((day.hours / 8) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Skill Development</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.skillProgress.map((skill) => (
                    <div key={skill.skill} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{skill.skill}</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-sm font-medium">{skill.level}%</span>
                          <span className={cn(
                            'text-xs',
                            skill.trend === 'up' ? 'text-green-600' :
                            skill.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                          )}>
                            {skill.trend === 'up' ? '↗' : skill.trend === 'down' ? '↘' : '→'}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={cn(
                            'h-2 rounded-full transition-all duration-300',
                            skill.level >= 80 ? 'bg-green-600' :
                            skill.level >= 60 ? 'bg-blue-600' :
                            skill.level >= 40 ? 'bg-yellow-600' : 'bg-red-600'
                          )}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Assignments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Assignments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceData.recentAssignments.map((assignment) => (
                    <div key={assignment.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{assignment.title}</h4>
                          <p className="text-xs text-gray-600">{assignment.classTitle}</p>
                        </div>
                        <span className={cn('px-2 py-1 text-xs rounded-full', getAssignmentStatusColor(assignment.status))}>
                          {getAssignmentStatusText(assignment.status)}
                        </span>
                      </div>

                      {assignment.submitted && assignment.score !== null ? (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Score:</span>
                          <span className="font-medium">
                            {assignment.score}/{assignment.maxScore}
                          </span>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Due:</span>
                          <span className="font-medium">
                            {assignment.dueDate.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Achievement Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Achievement Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-gray-900">{performanceData.overallStats.completedClasses}</p>
                <p className="text-sm text-gray-600">Classes Completed</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-gray-900">{performanceData.overallStats.totalCredits}</p>
                <p className="text-sm text-gray-600">Credits Earned</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-gray-900">{performanceData.overallStats.currentGPA}</p>
                <p className="text-sm text-gray-600">Overall GPA</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};
