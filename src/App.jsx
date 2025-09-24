import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { ToastProvider, useToast } from './contexts/ToastContext';
import { ToastContainer } from './components/ui/Toast';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AuthPage } from './pages/AuthPage';
import { InstructorDashboard } from './pages/InstructorDashboard';
import { StudentDashboard } from './pages/StudentDashboard';
import { InstructorClasses } from './pages/InstructorClasses';
import { StudentClasses } from './pages/StudentClasses';
import { LiveClass } from './pages/LiveClass';
import { InstructorResources } from './pages/InstructorResources';
import { InstructorAssignments } from './pages/InstructorAssignments';
import { StudentAssignments } from './pages/StudentAssignments';
import { StudentCertificates } from './pages/StudentCertificates';
import { StudentMyClasses } from './pages/StudentMyClasses';
import { StudentResources } from './pages/StudentResources';
import { StudentPerformance } from './pages/StudentPerformance';
import { InstructorAnalytics } from './pages/InstructorAnalytics';
import { InstructorCalendar } from './pages/InstructorCalendar';
import { StudentCalendar } from './pages/StudentCalendar';
import { ClassForum } from './pages/ClassForum';
import { CreateClassForm } from './components/class/CreateClassForm';
import { CreateAssignmentForm } from './components/assignments/CreateAssignmentForm';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

// App Router Component
const AppRouterContent = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { toasts, removeToast } = useToast();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/auth" element={!isAuthenticated ? <AuthPage /> : <Navigate to="/" replace />} />

          {/* Live class route - accessible to both authenticated users */}
          <Route path="/live/:classId" element={
            <ProtectedRoute>
              <LiveClass />
            </ProtectedRoute>
          } />

          {/* Protected instructor routes */}
          <Route
            path="/instructor/*"
            element={
              <ProtectedRoute requiredRole="instructor">
                <Routes>
                  <Route path="dashboard" element={<InstructorDashboard />} />
                <Route path="classes" element={<InstructorClasses />} />
                <Route path="classes/create" element={<CreateClassForm />} />
                <Route path="assignments" element={<InstructorAssignments />} />
                <Route path="assignments/create" element={<CreateAssignmentForm />} />
                <Route path="calendar" element={<InstructorCalendar />} />
                <Route path="classes/:classId/forum" element={<ClassForum />} />
                <Route path="resources" element={<InstructorResources />} />
                <Route path="analytics" element={<InstructorAnalytics />} />
                  <Route path="*" element={<Navigate to="/instructor/dashboard" replace />} />
                </Routes>
              </ProtectedRoute>
            }
          />

          {/* Protected student routes */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute requiredRole="student">
                <Routes>
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="classes" element={<StudentClasses />} />
                <Route path="my-classes" element={<StudentMyClasses />} />
                <Route path="calendar" element={<StudentCalendar />} />
                <Route path="classes/:classId/forum" element={<ClassForum />} />
                <Route path="assignments" element={<StudentAssignments />} />
                <Route path="certificates" element={<StudentCertificates />} />
                <Route path="resources" element={<StudentResources />} />
                <Route path="performance" element={<StudentPerformance />} />
                  <Route path="*" element={<Navigate to="/student/dashboard" replace />} />
                </Routes>
              </ProtectedRoute>
            }
          />

          {/* Root redirect based on user role */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate
                  to={user?.role === 'instructor' ? '/instructor/dashboard' : '/student/dashboard'}
                  replace
                />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
};

// App Router Component
const AppRouter = () => {
  return (
    <ToastProvider>
      <AppRouterContent />
    </ToastProvider>
  );
};

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppRouter />
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;