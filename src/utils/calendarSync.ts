// Calendar synchronization utilities for external calendar integrations
// This provides the foundation for Google Calendar, Outlook, and other calendar integrations

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  location?: string;
  attendees?: string[];
  reminders?: number[]; // minutes before event
  colorId?: string;
  url?: string;
}

export interface CalendarSyncOptions {
  calendarId?: string;
  syncDirection: 'export' | 'import' | 'both';
  includeAssignments: boolean;
  includeClasses: boolean;
  defaultReminders?: number[];
}

export class CalendarSync {
  private static instance: CalendarSync;
  private isGoogleLoaded = false;
  private googleAuth: any = null;

  static getInstance(): CalendarSync {
    if (!CalendarSync.instance) {
      CalendarSync.instance = new CalendarSync();
    }
    return CalendarSync.instance;
  }

  // Initialize Google Calendar API
  async initializeGoogleCalendar(): Promise<boolean> {
    try {
      // Load Google API script
      if (!this.isGoogleLoaded) {
        await this.loadGoogleAPIScript();
        this.isGoogleLoaded = true;
      }

      // Initialize Google API
      await new Promise((resolve, reject) => {
        (window as any).gapi.load('client:auth2', {
          callback: resolve,
          onerror: reject,
        });
      });

      await (window as any).gapi.client.init({
        apiKey: process.env.REACT_APP_GOOGLE_API_KEY,
        clientId: process.env.REACT_APP_GOOGLE_CLIENT_ID,
        discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        scope: 'https://www.googleapis.com/auth/calendar.events',
      });

      this.googleAuth = (window as any).gapi.auth2.getAuthInstance();
      return true;
    } catch (error) {
      console.error('Failed to initialize Google Calendar:', error);
      return false;
    }
  }

  // Load Google API script dynamically
  private loadGoogleAPIScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).gapi) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google API script'));
      document.head.appendChild(script);
    });
  }

  // Sign in to Google
  async signInToGoogle(): Promise<boolean> {
    try {
      if (!this.googleAuth) {
        await this.initializeGoogleCalendar();
      }

      await this.googleAuth.signIn();
      return true;
    } catch (error) {
      console.error('Google sign-in failed:', error);
      return false;
    }
  }

  // Sign out from Google
  async signOutFromGoogle(): Promise<void> {
    if (this.googleAuth) {
      await this.googleAuth.signOut();
    }
  }

  // Check if user is signed in to Google
  isSignedInToGoogle(): boolean {
    return this.googleAuth?.isSignedIn.get();
  }

  // Export events to Google Calendar
  async exportToGoogleCalendar(
    events: CalendarEvent[],
    options: CalendarSyncOptions
  ): Promise<{ success: boolean; exportedCount: number; errors: string[] }> {
    const result = {
      success: false,
      exportedCount: 0,
      errors: [] as string[],
    };

    try {
      if (!this.isSignedInToGoogle()) {
        await this.signInToGoogle();
      }

      const calendarId = options.calendarId || 'primary';

      for (const event of events) {
        try {
          const googleEvent = this.convertToGoogleEvent(event);
          await (window as any).gapi.client.calendar.events.insert({
            calendarId,
            resource: googleEvent,
          });
          result.exportedCount++;
        } catch (error) {
          result.errors.push(`Failed to export "${event.title}": ${error}`);
        }
      }

      result.success = result.errors.length === 0;
    } catch (error) {
      result.errors.push(`Export failed: ${error}`);
    }

    return result;
  }

  // Import events from Google Calendar
  async importFromGoogleCalendar(
    options: CalendarSyncOptions
  ): Promise<{ success: boolean; importedEvents: CalendarEvent[]; errors: string[] }> {
    const result = {
      success: false,
      importedEvents: [] as CalendarEvent[],
      errors: [] as string[],
    };

    try {
      if (!this.isSignedInToGoogle()) {
        await this.signInToGoogle();
      }

      const calendarId = options.calendarId || 'primary';
      const now = new Date();
      const oneMonthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

      const response = await (window as any).gapi.client.calendar.events.list({
        calendarId,
        timeMin: now.toISOString(),
        timeMax: oneMonthFromNow.toISOString(),
        singleEvents: true,
        orderBy: 'startTime',
      });

      const events = response.result.items || [];
      result.importedEvents = events.map(this.convertFromGoogleEvent);
      result.success = true;
    } catch (error) {
      result.errors.push(`Import failed: ${error}`);
    }

    return result;
  }

  // Convert internal event to Google Calendar event format
  private convertToGoogleEvent(event: CalendarEvent): any {
    return {
      summary: event.title,
      description: event.description,
      start: {
        dateTime: event.start.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      end: {
        dateTime: event.end.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      location: event.location,
      attendees: event.attendees?.map(email => ({ email })),
      reminders: {
        useDefault: false,
        overrides: event.reminders?.map(minutes => ({
          method: 'popup',
          minutes,
        })) || [{ method: 'popup', minutes: 15 }],
      },
      colorId: event.colorId,
      source: {
        url: event.url,
        title: 'EduCast Learning Platform',
      },
    };
  }

  // Convert Google Calendar event to internal format
  private convertFromGoogleEvent(googleEvent: any): CalendarEvent {
    return {
      id: googleEvent.id,
      title: googleEvent.summary || 'Untitled Event',
      description: googleEvent.description,
      start: new Date(googleEvent.start.dateTime || googleEvent.start.date),
      end: new Date(googleEvent.end.dateTime || googleEvent.end.date),
      location: googleEvent.location,
      attendees: googleEvent.attendees?.map((attendee: any) => attendee.email),
      reminders: googleEvent.reminders?.overrides?.map((reminder: any) => reminder.minutes) || [],
      colorId: googleEvent.colorId,
      url: googleEvent.htmlLink,
    };
  }

  // Export calendar to ICS file (for Outlook, Apple Calendar, etc.)
  exportToICS(events: CalendarEvent[]): string {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//EduCast//Learning Platform//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];

    events.forEach(event => {
      icsContent.push('BEGIN:VEVENT');
      icsContent.push(`UID:${event.id}@educast.com`);
      icsContent.push(`DTSTART:${this.formatDateForICS(event.start)}`);
      icsContent.push(`DTEND:${this.formatDateForICS(event.end)}`);
      icsContent.push(`SUMMARY:${event.title}`);
      if (event.description) {
        icsContent.push(`DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`);
      }
      if (event.location) {
        icsContent.push(`LOCATION:${event.location}`);
      }
      if (event.url) {
        icsContent.push(`URL:${event.url}`);
      }
      icsContent.push('END:VEVENT');
    });

    icsContent.push('END:VCALENDAR');
    return icsContent.join('\r\n');
  }

  // Download ICS file
  downloadICS(events: CalendarEvent[], filename = 'educast-calendar.ics'): void {
    const icsContent = this.exportToICS(events);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Format date for ICS format
  private formatDateForICS(date: Date): string {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  // Sync with external calendar (generic method)
  async syncWithCalendar(
    events: CalendarEvent[],
    provider: 'google' | 'outlook' | 'ics',
    options: CalendarSyncOptions
  ): Promise<{ success: boolean; message: string }> {
    try {
      switch (provider) {
        case 'google':
          if (options.syncDirection === 'export' || options.syncDirection === 'both') {
            const result = await this.exportToGoogleCalendar(events, options);
            return {
              success: result.success,
              message: `Exported ${result.exportedCount} events to Google Calendar`,
            };
          }
          break;

        case 'ics':
          this.downloadICS(events);
          return {
            success: true,
            message: 'Calendar exported as ICS file',
          };

        case 'outlook':
          // Outlook sync would go here (using Microsoft Graph API)
          this.downloadICS(events);
          return {
            success: true,
            message: 'Calendar exported for Outlook (ICS format)',
          };

        default:
          return {
            success: false,
            message: 'Unsupported calendar provider',
          };
      }

      return {
        success: true,
        message: 'Sync completed successfully',
      };
    } catch (error) {
      return {
        success: false,
        message: `Sync failed: ${error}`,
      };
    }
  }

  // Get available calendars (for Google Calendar)
  async getAvailableCalendars(): Promise<{ id: string; name: string; primary?: boolean }[]> {
    try {
      if (!this.isSignedInToGoogle()) {
        await this.signInToGoogle();
      }

      const response = await (window as any).gapi.client.calendar.calendarList.list();
      return response.result.items.map((cal: any) => ({
        id: cal.id,
        name: cal.summary,
        primary: cal.primary || false,
      }));
    } catch (error) {
      console.error('Failed to get calendars:', error);
      return [];
    }
  }
}

// Utility functions for calendar operations
export const calendarUtils = {
  // Check if an event is happening now
  isEventLive: (startTime: Date, durationMinutes: number = 60): boolean => {
    const now = new Date();
    const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);
    return now >= startTime && now <= endTime;
  },

  // Get time until event starts
  getTimeUntilEvent: (eventTime: Date): string => {
    const now = new Date();
    const diffMs = eventTime.getTime() - now.getTime();

    if (diffMs <= 0) return 'Started';

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (diffHours > 24) {
      const diffDays = Math.floor(diffHours / 24);
      return `in ${diffDays} day${diffDays > 1 ? 's' : ''}`;
    }

    if (diffHours > 0) {
      return `in ${diffHours}h ${diffMinutes}m`;
    }

    return `in ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`;
  },

  // Format event duration
  formatDuration: (minutes: number): string => {
    if (minutes < 60) {
      return `${minutes} min`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours}h`;
    }

    return `${hours}h ${remainingMinutes}m`;
  },

  // Generate recurring events
  generateRecurringEvents: (
    baseEvent: CalendarEvent,
    recurrence: { frequency: 'daily' | 'weekly' | 'monthly'; interval: number; count: number }
  ): CalendarEvent[] => {
    const events: CalendarEvent[] = [baseEvent];
    const { frequency, interval, count } = recurrence;

    for (let i = 1; i < count; i++) {
      const newEvent = { ...baseEvent };
      newEvent.id = `${baseEvent.id}-recurrence-${i}`;

      switch (frequency) {
        case 'daily':
          newEvent.start = new Date(baseEvent.start.getTime() + i * interval * 24 * 60 * 60 * 1000);
          newEvent.end = new Date(baseEvent.end.getTime() + i * interval * 24 * 60 * 60 * 1000);
          break;
        case 'weekly':
          newEvent.start = new Date(baseEvent.start.getTime() + i * interval * 7 * 24 * 60 * 60 * 1000);
          newEvent.end = new Date(baseEvent.end.getTime() + i * interval * 7 * 24 * 60 * 60 * 1000);
          break;
        case 'monthly':
          newEvent.start = new Date(baseEvent.start.getFullYear(), baseEvent.start.getMonth() + i * interval, baseEvent.start.getDate());
          newEvent.end = new Date(baseEvent.end.getFullYear(), baseEvent.end.getMonth() + i * interval, baseEvent.end.getDate());
          break;
      }

      events.push(newEvent);
    }

    return events;
  },
};

// Export singleton instance
export const calendarSync = CalendarSync.getInstance();
