import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, AuthState } from '../types';
import { storage } from '../utils';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'student' | 'instructor') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER'; payload: User };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'LOGIN_SUCCESS':
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing auth token on mount
  useEffect(() => {
    const token = storage.get<string>('auth_token');
    const userData = storage.get<User>('user_data');

    if (token && userData) {
      dispatch({ type: 'SET_USER', payload: userData });
    } else {
      dispatch({ type: 'LOGIN_FAILURE' });
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    dispatch({ type: 'LOGIN_START' });

    try {
      // Simulate API call - replace with actual API endpoint
      const response = await simulateApiCall(email, password);
      
      if (response.user) {
        storage.set('auth_token', response.token);
        storage.set('user_data', response.user);
        dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      throw error;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    role: 'student' | 'instructor'
  ): Promise<void> => {
    dispatch({ type: 'LOGIN_START' });

    try {
      // Simulate API call - replace with actual API endpoint
      const response = await simulateRegisterApiCall(name, email, password, role);
      
      if (response.user) {
        storage.set('auth_token', response.token);
        storage.set('user_data', response.user);
        dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });
      } else {
        throw new Error('Registration failed');
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      throw error;
    }
  };

  const logout = (): void => {
    storage.remove('auth_token');
    storage.remove('user_data');
    dispatch({ type: 'LOGOUT' });
  };

  const contextValue: AuthContextType = {
    ...state,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Simulate API calls - replace with real API calls
const simulateApiCall = async (email: string, password: string) => {
  return new Promise<{ user: User; token: string }>((resolve, reject) => {
    setTimeout(() => {
      // Demo users for testing
      const demoUsers: Array<{ email: string; password: string; user: User }> = [
        {
          email: 'instructor@demo.com',
          password: 'password123',
          user: {
            id: '1',
            email: 'instructor@demo.com',
            name: 'John Instructor',
            role: 'instructor',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        },
        {
          email: 'student@demo.com',
          password: 'password123',
          user: {
            id: '2',
            email: 'student@demo.com',
            name: 'Jane Student',
            role: 'student',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        },
      ];

      const userMatch = demoUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (userMatch) {
        resolve({
          user: userMatch.user,
          token: 'demo_token_' + Math.random().toString(36).substr(2, 9),
        });
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 1000);
  });
};

const simulateRegisterApiCall = async (
  name: string,
  email: string,
  password: string,
  role: 'student' | 'instructor'
) => {
  return new Promise<{ user: User; token: string }>((resolve, reject) => {
    setTimeout(() => {
      // Check if email already exists (simplified check)
      if (email === 'instructor@demo.com' || email === 'student@demo.com') {
        reject(new Error('Email already exists'));
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      resolve({
        user: newUser,
        token: 'demo_token_' + Math.random().toString(36).substr(2, 9),
      });
    }, 1000);
  });
};
