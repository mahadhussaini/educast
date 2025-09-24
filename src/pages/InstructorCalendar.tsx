import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { InstructorSidebar } from '../components/layout/InstructorSidebar';
import { Calendar } from '../components/calendar/Calendar';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { cn, formatDateTime, formatDuration } from '../utils';

// Mock data - replace with API calls
const mockClasses = [
  {
    id: '1',
    title: 'Introduction to React',
    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 90,
    maxStudents: 30,
    enrolledStudents: 25,
    status: 'scheduled',
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
    duration: 120,
    maxStudents: 25,
    enrolledStudents: 18,
    status: 'scheduled',
  },
  {
    id: '3',
    title: 'WebRTC Fundamentals',
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // day after tomorrow
    duration: 60,
    maxStudents: 20,
    enrolledStudents: 15,
    status: 'scheduled',
  },
  {
    id: '4',
    title: 'Node.js Backend Development',
    scheduledAt: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    duration: 75,
    maxStudents: 35,
    enrolledStudents: 22,
    status: 'scheduled',
  },
  {
    id: '5',
    title: 'Python Data Science',
    scheduledAt: new Date(Date.now() + 96 * 60 * 60 * 1000), // 4 days from now
    duration: 90,
    maxStudents: 40,
    enrolledStudents: 28,
    status: 'scheduled',
  },
  {
    id: '6',
    title: 'UI/UX Design Principles',
    scheduledAt: new Date(Date.now() + 120 * 60 * 60 * 1000), // 5 days from now
    duration: 60,
    maxStudents: 25,
    enrolledStudents: 19,
    status: 'scheduled',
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

export const InstructorCalendar: React.FC = () => {
  const [classes, setClasses] = useState(mockClasses);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'this-week' | 'this-month'>('all');

  // Convert classes to calendar events
  const calendarEvents: CalendarEvent[] = classes.map(cls => ({
    id: cls.id,
    title: cls.title,
    date: cls.scheduledAt,
    type: 'class',
    classId: cls.id,
    classTitle: cls.title,
    description: `${formatDuration(cls.duration)} • ${cls.enrolledStudents}/${cls.maxStudents} students`,
    color: '#3B82F6',
  }));

  // Filter events based on selected filter
  const filteredEvents = calendarEvents.filter(event => {
    const now = new Date();
    const eventDate = event.date;

    switch (filter) {
      case 'upcoming':
        return eventDate > now;
      case 'this-week':
        const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        return eventDate >= now && eventDate <= weekFromNow;
      case 'this-month':
        return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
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

  // Get upcoming classes (next 7 days)
  const upcomingClasses = classes
    .filter(cls => {
      const now = new Date();
      const classDate = cls.scheduledAt;
      const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      return classDate >= now && classDate <= weekFromNow;
    })
    .sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime())
    .slice(0, 5);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleEventClick = (event: CalendarEvent) => {
    console.log('Event clicked:', event);
    // Could navigate to class details or open modal
  };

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

  const getTimeUntilClass = (classDate: Date) => {
    const now = new Date();
    const diffMs = classDate.getTime() - now.getTime();

    if (diffMs <= 0) return 'Starting now';

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (diffHours > 0) {
      return `in ${diffHours}h ${diffMinutes}m`;
    }
    return `in ${diffMinutes}m`;
  };

  return (
    <Layout sidebar={<InstructorSidebar />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
            <p className="mt-2 text-gray-600">Manage your class schedule and view upcoming sessions</p>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Classes</option>
              <option value="upcoming">Upcoming</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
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
                onClick={() => setViewMode('list')}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-r-md border-t border-r border-b',
                  viewMode === 'list'
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                )}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          {/* Calendar/List View */}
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
                  <CardTitle>Class Schedule</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-3 sm:space-y-4">
                    {filteredEvents.map((event) => {
                      const classData = classes.find(c => c.id === event.classId);
                      return (
                        <div key={event.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 border border-gray-200 rounded-lg">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">{event.title}</h4>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1">
                              {formatDateTime(event.date)} • {event.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-end gap-2">
                            <span className={cn('px-2 py-1 text-xs rounded-full', getStatusColor('scheduled'))}>
                              Scheduled
                            </span>
                            <Button size="sm" variant="outline" className="text-xs">
                              Details
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                    {filteredEvents.length === 0 && (
                      <p className="text-gray-500 text-center py-8">No classes scheduled for the selected period.</p>
                    )}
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
                        <div key={event.id} className="p-2 sm:p-3 bg-blue-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{event.title}</h4>
                          <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">{event.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                              Class
                            </span>
                            <Button size="sm" variant="outline" className="text-xs px-2 py-1">
                              View
                            </Button>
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

            {/* Upcoming Classes */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm sm:text-base">Upcoming Classes</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 sm:space-y-3">
                  {upcomingClasses.map((cls) => (
                    <div key={cls.id} className="flex items-center justify-between p-2 sm:p-3 border border-gray-200 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate text-sm sm:text-base">{cls.title}</h4>
                        <p className="text-xs sm:text-sm text-gray-600">
                          {formatDateTime(cls.scheduledAt)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {getTimeUntilClass(cls.scheduledAt)}
                        </p>
                      </div>
                      <div className="text-right ml-2">
                        <span className="text-xs sm:text-sm font-medium text-gray-900">
                          {cls.enrolledStudents}/{cls.maxStudents}
                        </span>
                        <p className="text-xs text-gray-500 hidden sm:block">enrolled</p>
                      </div>
                    </div>
                  ))}
                  {upcomingClasses.length === 0 && (
                    <p className="text-gray-500 text-center py-4 text-sm">No upcoming classes in the next 7 days.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm sm:text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <Button className="w-full text-sm py-2" variant="outline">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="hidden sm:inline">Schedule New Class</span>
                    <span className="sm:hidden">Schedule</span>
                  </Button>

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
                    <span className="hidden sm:inline">Export Calendar</span>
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
