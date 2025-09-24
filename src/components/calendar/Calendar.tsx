import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { cn } from '../../utils';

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

interface CalendarProps {
  events?: CalendarEvent[];
  onDateSelect?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  className?: string;
  showControls?: boolean;
  selectedDate?: Date;
}

export const Calendar: React.FC<CalendarProps> = ({
  events = [],
  onDateSelect,
  onEventClick,
  className,
  showControls = true,
  selectedDate,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());

  const today = new Date();
  const currentMonth = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();

  // Get the first day of the month and how many days in the month
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();

  // Get the day of the week for the first day (0 = Sunday, 6 = Saturday)
  const startDayOfWeek = firstDayOfMonth.getDay();

  // Calculate how many days from previous month to show
  const daysFromPrevMonth = startDayOfWeek;

  // Calculate total cells needed (42 for 6 weeks)
  const totalCells = 42;

  // Generate calendar days
  const generateCalendarDays = () => {
    const days: Array<{
      date: Date;
      day: number;
      isCurrentMonth: boolean;
      isToday: boolean;
      isSelected?: boolean;
      events: CalendarEvent[];
    }> = [];

    // Previous month days
    const prevMonth = new Date(currentYear, currentMonth - 1);
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

    for (let i = daysFromPrevMonth - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      days.push({
        date: new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day),
        day,
        isCurrentMonth: false,
        isToday: false,
        isSelected: false,
        events: [],
      });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dayEvents = events.filter(event =>
        event.date.toDateString() === date.toDateString()
      );

      days.push({
        date,
        day,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        isSelected: selectedDate ? date.toDateString() === selectedDate.toDateString() : false,
        events: dayEvents,
      });
    }

    // Next month days to fill the grid
    const remainingCells = totalCells - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      const date = new Date(currentYear, currentMonth + 1, day);
      days.push({
        date,
        day,
        isCurrentMonth: false,
        isToday: false,
        isSelected: false,
        events: [],
      });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  // Group days into weeks
  const weeks: Array<Array<{
    date: Date;
    day: number;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected?: boolean;
    events: CalendarEvent[];
  }>> = [];
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const goToPreviousMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const goToToday = () => {
    setViewDate(new Date());
    setCurrentDate(new Date());
  };

  const handleDateClick = (date: Date) => {
    if (onDateSelect) {
      onDateSelect(date);
    }
  };

  const handleEventClick = (event: CalendarEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEventClick) {
      onEventClick(event);
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'class':
        return 'bg-blue-500';
      case 'assignment':
        return 'bg-orange-500';
      case 'meeting':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card className={cn('', className)}>
      {showControls && (
        <div className="p-3 sm:p-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPreviousMonth}
                className="p-2"
                aria-label="Previous month"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Button>

              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 min-w-0">
                <span className="hidden sm:inline">{monthNames[currentMonth]} {currentYear}</span>
                <span className="sm:hidden">{monthNames[currentMonth].slice(0, 3)} {currentYear}</span>
              </h2>

              <Button
                variant="outline"
                size="sm"
                onClick={goToNextMonth}
                className="p-2"
                aria-label="Next month"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={goToToday}
              className="text-primary-600 hover:text-primary-700 w-full sm:w-auto"
            >
              Today
            </Button>
          </div>
        </div>
      )}

      <CardContent className="p-2 sm:p-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-px mb-1 sm:mb-2">
          {dayNames.map((day) => (
            <div
              key={day}
              className="p-1 sm:p-2 text-center text-xs sm:text-sm font-medium text-gray-500 bg-gray-50"
            >
              <span className="hidden sm:inline">{day}</span>
              <span className="sm:hidden">{day.slice(0, 3)}</span>
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
          {weeks.map((week, weekIndex) =>
            week.map((day, dayIndex) => (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className={cn(
                  'bg-white p-1 sm:p-2 cursor-pointer hover:bg-gray-50 transition-colors min-h-[60px] sm:min-h-[120px]',
                  !day.isCurrentMonth && 'bg-gray-50 text-gray-400',
                  day.isToday && 'bg-primary-50 border-2 border-primary-500',
                  day.isSelected && 'bg-blue-50 border-2 border-blue-500'
                )}
                onClick={() => handleDateClick(day.date)}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={cn(
                    'text-xs sm:text-sm font-medium',
                    day.isToday && 'text-primary-600 font-bold',
                    day.isSelected && 'text-blue-600 font-bold'
                  )}>
                    {day.day}
                  </span>
                </div>

                {/* Events */}
                <div className="space-y-0.5 sm:space-y-1">
                  {day.events.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className={cn(
                        'text-xs p-0.5 sm:p-1 rounded truncate cursor-pointer hover:opacity-80',
                        getEventColor(event.type),
                        'text-white'
                      )}
                      onClick={(e) => handleEventClick(event, e)}
                      title={event.title}
                    >
                      <span className="hidden sm:inline">{event.title}</span>
                      <span className="sm:hidden">{event.title.slice(0, 8)}...</span>
                    </div>
                  ))}
                  {day.events.length > 3 && (
                    <div className="text-xs text-gray-500 px-0.5 sm:px-1">
                      +{day.events.length - 3}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Legend */}
        <div className="mt-3 sm:mt-4 flex flex-wrap gap-2 sm:gap-4 text-xs justify-center sm:justify-start">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded"></div>
            <span>Class</span>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-orange-500 rounded"></div>
            <span>Assignment</span>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded"></div>
            <span>Meeting</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
