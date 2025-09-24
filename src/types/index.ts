// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'instructor';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Class and Course Types
export interface Class {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructor: User;
  scheduledAt: Date;
  duration: number; // in minutes
  maxStudents: number;
  enrolledStudents: string[];
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  meetingLink?: string;
  thumbnail?: string;
  tags: string[];
  resources: Resource[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Resource {
  id: string;
  classId: string;
  name: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  url: string;
  size?: number;
  uploadedAt: Date;
}

// Live Session Types
export interface LiveSession {
  id: string;
  classId: string;
  isActive: boolean;
  participants: Participant[];
  chatMessages: ChatMessage[];
  settings: SessionSettings;
  startedAt: Date;
  endedAt?: Date;
}

export interface Participant {
  id: string;
  userId: string;
  user: User;
  joinedAt: Date;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isScreenSharing: boolean;
  hasRaisedHand: boolean;
}

export interface SessionSettings {
  allowStudentVideo: boolean;
  allowStudentAudio: boolean;
  allowStudentChat: boolean;
  allowStudentScreenShare: boolean;
  recordSession: boolean;
}

// Chat and Interaction Types
export interface ChatMessage {
  id: string;
  sessionId: string;
  userId: string;
  user: User;
  content: string;
  type: 'text' | 'emoji' | 'system';
  timestamp: Date;
  reactions?: Reaction[];
}

export interface Reaction {
  emoji: string;
  userId: string;
  timestamp: Date;
}

// Assignment Types
export interface Assignment {
  id: string;
  classId: string;
  title: string;
  description: string;
  dueDate: Date;
  maxScore: number;
  submissions: Submission[];
  createdAt: Date;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  content: string;
  files: string[];
  submittedAt: Date;
  score?: number;
  feedback?: string;
  gradedAt?: Date;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'class_reminder' | 'assignment_due' | 'live_class_starting' | 'message';
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'instructor';
}

export interface CreateClassForm {
  title: string;
  description: string;
  scheduledAt: string;
  duration: number;
  maxStudents: number;
  tags: string[];
}
