import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Notification {
  id: string;
  type: 'class_reminder' | 'assignment_due' | 'live_class_starting' | 'message' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
  expiresAt?: Date;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
}

interface NotificationContextType extends NotificationState {
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => void;
  removeNotification: (id: string) => void;
  clearExpired: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

type NotificationAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_AS_READ'; payload: string }
  | { type: 'MARK_ALL_AS_READ' }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_EXPIRED' };

const notificationReducer = (state: NotificationState, action: NotificationAction): NotificationState => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
        unreadCount: action.payload.filter(n => !n.isRead).length,
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
        unreadCount: state.unreadCount + (action.payload.isRead ? 0 : 1),
      };
    case 'MARK_AS_READ':
      const updatedNotifications = state.notifications.map(notification =>
        notification.id === action.payload
          ? { ...notification, isRead: true }
          : notification
      );
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter(n => !n.isRead).length,
      };
    case 'MARK_ALL_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(notification => ({
          ...notification,
          isRead: true,
        })),
        unreadCount: 0,
      };
    case 'REMOVE_NOTIFICATION':
      const filteredNotifications = state.notifications.filter(n => n.id !== action.payload);
      return {
        ...state,
        notifications: filteredNotifications,
        unreadCount: filteredNotifications.filter(n => !n.isRead).length,
      };
    case 'CLEAR_EXPIRED':
      const now = new Date();
      const activeNotifications = state.notifications.filter(
        n => !n.expiresAt || n.expiresAt > now
      );
      return {
        ...state,
        notifications: activeNotifications,
        unreadCount: activeNotifications.filter(n => !n.isRead).length,
      };
    default:
      return state;
  }
};

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);
  const { user } = useAuth();

  // Load notifications when user logs in
  useEffect(() => {
    if (user) {
      loadNotifications();
    } else {
      dispatch({ type: 'SET_NOTIFICATIONS', payload: [] });
    }
  }, [user]);

  // Clear expired notifications periodically
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'CLEAR_EXPIRED' });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const loadNotifications = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // Simulate API call - replace with real API
      const mockNotifications = await simulateLoadNotifications(user?.role || 'student');
      dispatch({ type: 'SET_NOTIFICATIONS', payload: mockNotifications });
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const markAsRead = (id: string) => {
    dispatch({ type: 'MARK_AS_READ', payload: id });
    // In a real app, you'd also update this on the server
  };

  const markAllAsRead = () => {
    dispatch({ type: 'MARK_ALL_AS_READ' });
    // In a real app, you'd also update this on the server
  };

  const addNotification = (notificationData: Omit<Notification, 'id' | 'isRead' | 'createdAt'>) => {
    const notification: Notification = {
      ...notificationData,
      id: Date.now().toString(),
      isRead: false,
      createdAt: new Date(),
    };

    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });

    // In a real app, you'd also send this to the server
    // You might also want to show a browser notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico',
      });
    }
  };

  const removeNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
    // In a real app, you'd also delete this on the server
  };

  const clearExpired = () => {
    dispatch({ type: 'CLEAR_EXPIRED' });
  };

  const contextValue: NotificationContextType = {
    ...state,
    markAsRead,
    markAllAsRead,
    addNotification,
    removeNotification,
    clearExpired,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Mock data - replace with real API calls
const simulateLoadNotifications = async (userRole: string): Promise<Notification[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseNotifications: Notification[] = [
        {
          id: '1',
          type: 'system',
          title: 'Welcome to EduCast!',
          message: 'Thank you for joining our platform. Start exploring classes today.',
          isRead: false,
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // expires in 7 days
        },
      ];

      const roleSpecificNotifications: Notification[] = [];

      if (userRole === 'student') {
        roleSpecificNotifications.push(
          {
            id: '2',
            type: 'class_reminder',
            title: 'Upcoming Class: React Fundamentals',
            message: 'Your class "Introduction to React" starts in 2 hours. Don\'t forget to join!',
            isRead: false,
            actionUrl: '/student/my-classes',
            createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
          },
          {
            id: '3',
            type: 'assignment_due',
            title: 'Assignment Due Soon',
            message: 'Your assignment "React Components Exercise" is due in 24 hours.',
            isRead: false,
            actionUrl: '/student/assignments',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          }
        );
      } else {
        roleSpecificNotifications.push(
          {
            id: '4',
            type: 'live_class_starting',
            title: 'Live Class Starting Soon',
            message: 'Your class "Advanced TypeScript" is scheduled to start in 15 minutes.',
            isRead: false,
            actionUrl: '/instructor/classes',
            createdAt: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
          },
          {
            id: '5',
            type: 'message',
            title: 'New Student Enrollment',
            message: 'Alice Student has enrolled in your "React Fundamentals" class.',
            isRead: true,
            actionUrl: '/instructor/classes',
            createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
          }
        );
      }

      resolve([...roleSpecificNotifications, ...baseNotifications]);
    }, 1000);
  });
};
