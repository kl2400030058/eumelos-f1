import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import DashboardHome from './DashboardHome';
import AvailableCourses from './AvailableCourses';
import MyCourses from './MyCourses';
import Timetable from './Timetable';
import Logo from '../components/Logo';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUser();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const studentName = user ? user.name : 'Student';

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  return (
    <div className={`dashboard-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      {/* Mobile Overlay */}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

      <aside className={`dashboard-sidebar glass-panel ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Logo size={32} />
          <h2 style={{ fontSize: '1.2rem' }}>Eumelos.AI</h2>
          <span className="role-badge">Student</span>
        </div>

        <nav className="sidebar-nav">
          <Link to="/student" onClick={closeSidebar} className={`nav-link ${location.pathname === '/student' ? 'active-link' : ''}`}>
            Dashboard Home
          </Link>
          <Link to="/student/available-courses" onClick={closeSidebar} className={`nav-link ${isActive('/student/available-courses')}`}>
            Available Courses
          </Link>
          <Link to="/student/my-courses" onClick={closeSidebar} className={`nav-link ${isActive('/student/my-courses')}`}>
            My Enrollments
          </Link>
          <Link to="/student/timetable" onClick={closeSidebar} className={`nav-link ${isActive('/student/timetable')}`}>
            Timetable
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">{studentName.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <span className="name-text">{studentName}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="mobile-header glass-panel">
          <button className="menu-toggle" onClick={toggleSidebar}>
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Logo size={24} />
            <h2 style={{ margin: 0 }}>Eumelos.AI</h2>
          </div>
        </header>
        <div className="content-area">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="available-courses" element={<AvailableCourses />} />
            <Route path="my-courses" element={<MyCourses />} />
            <Route path="timetable" element={<Timetable />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
