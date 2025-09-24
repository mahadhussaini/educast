import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { Calendar } from '../components/calendar/Calendar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, formatDuration, getTimeUntilClass, isClassLive } from '../utils';

// Mock data - replace with API calls
const mockEnrolledClasses = [
  {
    id: '1',
    title: 'Introduction to React',
    instructor: 'John Instructor',
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 90,
    status: 'scheduled',
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    instructor: 'Sarah Developer',
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    duration: 120,
    status: 'scheduled',
  },
  {
    id: '3',
    title: 'WebRTC Fundamentals',
    instructor: 'Mike Engineer',
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // day after tomorrow
    duration: 60,
    status: 'scheduled',
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    instructor: 'Alex Backend',
    scheduledAt: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    duration: 75,
    status: 'scheduled',
  },
];

const mockAssignments = [
  {
    id: '1',
    title: 'React Components Exercise',
    classTitle: 'Introduction to React',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    status: 'pending',
  },
  {
    id: '2',
    title: 'TypeScript Interfaces Project',
    classTitle: 'Advanced TypeScript',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'overdue',
  },
  {
    id: '3',
    title: 'WebRTC Connection Setup',
    classTitle: 'WebRTC Fundamentals',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    status: 'pending',
  },
];

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'class' | 'assignment' | 'meeting';
  classId?: string;
  classTitle?: string;
  description?: string;
  color?: string;
}

export const StudentCalendar: React.FC = () => {
  const [classes, setClasses] = useState(mockEnrolledClasses);
  const [assignments, setAssignments] = useState(mockAssignments);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewMode, setViewMode] = useState<'calendar' | 'schedule'>('calendar');
  const [filter, setFilter] = useState<'all' | 'classes' | 'assignments'>('all');

  // Convert classes and assignments to calendar events
  const calendarEvents: CalendarEvent[] = [
    ...classes.map(cls => ({
      id: `class-${cls.id}`,
      title: cls.title,
      date: cls.scheduledAt,
      type: 'class' as const,
      classId: cls.id,
      classTitle: cls.title,
      description: `${formatDuration(cls.duration)} with ${cls.instructor}`,
      color: '#3B82F6',
    })),
    ...assignments.map(assignment => ({
      id: `assignment-${assignment.id}`,
      title: assignment.title,
      date: assignment.dueDate,
      type: 'assignment' as const,
      classTitle: assignment.classTitle,
      description: `Due: ${formatDateTime(assignment.dueDate)}`,
      color: assignment.status === 'overdue' ? '#EF4444' : '#F97316',
    })),
  ];

  // Filter events based on selected filter
  const filteredEvents = calendarEvents.filter(event => {
    switch (filter) {
      case 'classes':
        return event.type === 'class';
      case 'assignments':
        return event.type === 'assignment';
      default:
        return true;
    }
  });

  // Get events for selected date
  const selectedDateEvents = selectedDate
    ? filteredEvents.filter(event =>
        event.date.toDateString() === selectedDate.toDateString()
      )
    : [];

  // Get upcoming events (next 7 days)
  const upcomingEvents = filteredEvents
    .filter(event => {
      const now = new Date();
      const eventDate = event.date;
      const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      return eventDate >= now && eventDate <= weekFromNow;
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  // Get today's schedule
  const today = new Date();
  const todaysEvents = filteredEvents.filter(event =>
    event.date.toDateString() === today.toDateString()
  );

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleEventClick = (event: CalendarEvent) => {
    console.log('Event clicked:', event);
    // Could navigate to class details or assignment page
  };

  const joinClass = (classId: string) => {
    console.log('Joining class:', classId);
    // Navigate to live class or show join modal
  };

  const viewAssignment = (assignmentId: string) => {
    console.log('Viewing assignment:', assignmentId);
    // Navigate to assignment details
  };

  return (
    <Layout sidebar={<StudentSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Calendar</h1>
            <p className="mt-2 text-gray-600">View your class schedule and assignment deadlines</p>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Events</option>
              <option value="classes">Classes Only</option>
              <option value="assignments">Assignments Only</option>
            </select>

            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setViewMode('calendar')}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-l-md border',
                  viewMode === 'calendar'
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                )}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('schedule')}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-r-md border-t border-r border-b',
                  viewMode === 'schedule'
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                )}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          {/* Calendar/Schedule View */}
          <div className="xl:col-span-2">
            {viewMode === 'calendar' ? (
              <Calendar
                events={filteredEvents}
                onDateSelect={handleDateSelect}
                onEventClick={handleEventClick}
                selectedDate={selectedDate || undefined}
              />
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Schedule View</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4 sm:space-y-6">
                    {/* Today's Schedule */}
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Today</h3>
                      {todaysEvents.length > 0 ? (
                        <div className="space-y-2 sm:space-y-3">
                          {todaysEvents.map((event) => (
                            <div key={event.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border border-gray-200 rounded-lg">
                              <div className="flex items-center space-x-3 flex-1 min-w-0">
                                <div className={cn(
                                  'w-3 h-3 rounded-full flex-shrink-0',
                                  event.type === 'class' ? 'bg-blue-500' : 'bg-orange-500'
                                )} />
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-medium text-gray-900 truncate text-sm sm:text-base">{event.title}</h4>
                                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-1">{event.description}</p>
                                </div>
                              </div>
                              <div className="flex flex-col sm:items-end gap-2">
                                <p className="text-xs sm:text-sm font-medium text-gray-900">
                                  {event.date.toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </p>
                                {event.type === 'class' && isClassLive(event.date, 60) && (
                                  <Button size="sm" className="w-full sm:w-auto text-xs px-3 py-1">
                                    Join Live
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-center py-4 text-sm">No events scheduled for today.</p>
                      )}
                    </div>

                    {/* Upcoming Events */}
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Upcoming</h3>
                      <div className="space-y-2 sm:space-y-3">
                        {upcomingEvents.map((event) => (
                          <div key={event.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-3 flex-1 min-w-0">
                              <div className={cn(
                                'w-3 h-3 rounded-full flex-shrink-0',
                                event.type === 'class' ? 'bg-blue-500' : 'bg-orange-500'
                              )} />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-900 truncate text-sm sm:text-base">{event.title}</h4>
                                <p className="text-xs sm:text-sm text-gray-600 line-clamp-1">
                                  {event.date.toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric'
                                  })} • {event.description}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500">
                                {getTimeUntilClass(event.date)}
                              </p>
                            </div>
                          </div>
                        ))}
                        {upcomingEvents.length === 0 && (
                          <p className="text-gray-500 text-center py-4 text-sm">No upcoming events.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            {/* Selected Date Events */}
            {selectedDate && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm sm:text-base">
                    {selectedDate.toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: selectedDate.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
                    })}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  {selectedDateEvents.length > 0 ? (
                    <div className="space-y-2 sm:space-y-3">
                      {selectedDateEvents.map((event) => (
                        <div key={event.id} className={cn(
                          'p-2 sm:p-3 rounded-lg',
                          event.type === 'class' ? 'bg-blue-50' : 'bg-orange-50'
                        )}>
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{event.title}</h4>
                              <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">{event.description}</p>
                              <p className="text-xs text-gray-500 mt-1 capitalize">{event.type}</p>
                            </div>
                            <div className="flex gap-2">
                              {event.type === 'class' ? (
                                <Button size="sm" className="text-xs px-2 py-1">
                                  {isClassLive(event.date, 60) ? 'Join Live' : 'View'}
                                </Button>
                              ) : (
                                <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                                  View
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4 text-sm">No events on this date.</p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Today's Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm sm:text-base">Today's Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Classes Today</span>
                    <span className="font-medium text-gray-900 text-sm sm:text-base">{todaysEvents.filter(e => e.type === 'class').length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Assignments Due</span>
                    <span className="font-medium text-gray-900 text-sm sm:text-base">{todaysEvents.filter(e => e.type === 'assignment').length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Total Events</span>
                    <span className="font-medium text-gray-900 text-sm sm:text-base">{todaysEvents.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm sm:text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Upcoming Classes</span>
                    <span className="font-medium text-blue-600 text-sm sm:text-base">
                      {classes.filter(cls => cls.scheduledAt > new Date()).length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Pending Assignments</span>
                    <span className="font-medium text-orange-600 text-sm sm:text-base">
                      {assignments.filter(ass => ass.status === 'pending').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">Overdue Items</span>
                    <span className="font-medium text-red-600 text-sm sm:text-base">
                      {assignments.filter(ass => ass.status === 'overdue').length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm sm:text-base">Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <Button className="w-full text-sm py-2" variant="outline">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="hidden sm:inline">Sync Calendar</span>
                    <span className="sm:hidden">Sync</span>
                  </Button>

                  <Button className="w-full text-sm py-2" variant="outline">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="hidden sm:inline">Export Schedule</span>
                    <span className="sm:hidden">Export</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};
