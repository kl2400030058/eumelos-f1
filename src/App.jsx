/**
 * Core Orchestrator: This module manages high-level routing, session validation, and layout distribution.
 * Architecture: Modular feature structure; Context-driven state propagation.
 */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserProvider';
import { useUser } from './context/UserContext';

// Authentication Modules
import LoginView from './modules/auth/LoginView';
import StudentSignup from './modules/auth/StudentSignup';
import AdminSignup from './modules/auth/AdminSignup';

// Feature Modules
import StudentPanel from './modules/student/StudentPanel';
import AdminPanel from './modules/admin/AdminPanel';

// Shared Components & Views
import ApiDocs from './pages/ApiDocs';
import NotFoundPage from './pages/NotFoundPage';

import './index.css';

const GuardedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useUser();

  if (loading) return (
    <div className="global-suspense">
        <div className="spinner"></div>
        <span>Synchronizing Session State...</span>
    </div>
  );
  
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/" replace />;

  return children;
};

function PortalController() {
  const { user } = useUser();

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          user ? (
            user.role === 'ADMIN' ? <Navigate to="/admin" /> : <Navigate to="/student" />
          ) : <Navigate to="/login" />
        } />

        {/* Identity & Access Management */}
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<StudentSignup />} />
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route path="/api-docs" element={<ApiDocs />} />

        {/* Student Environment */}
        <Route path="/student/*" element={
          <GuardedRoute requiredRole="STUDENT">
            <StudentPanel />
          </GuardedRoute>
        } />

        {/* Administrative Environment */}
        <Route path="/admin/*" element={
          <GuardedRoute requiredRole="ADMIN">
            <AdminPanel />
          </GuardedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <PortalController />
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
