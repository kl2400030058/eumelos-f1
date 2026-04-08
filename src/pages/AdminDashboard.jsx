import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import AdminHome from './AdminHome';
import AddCourseForm from './AddCourseForm';
import AdminStudents from './AdminStudents';
import Logo from '../components/Logo';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUser();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const adminName = user ? user.name : 'Admin';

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
    <div className={`dashboard-layout admin-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      {isSidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

      <aside className={`dashboard-sidebar glass-panel admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Logo size={32} />
          <h2 style={{ fontSize: '1.2rem' }}>Eumelos.AI</h2>
          <span className="role-badge admin-badge">Admin</span>
        </div>

        <nav className="sidebar-nav">
          <Link to="/admin" onClick={closeSidebar} className={`nav-link ${location.pathname === '/admin' ? 'active-link' : ''}`}>
            Admin Overview
          </Link>
          <Link to="/admin/students" onClick={closeSidebar} className={`nav-link ${isActive('/admin/students')}`}>
            Manage Students
          </Link>
          <Link to="/admin/add-course" onClick={closeSidebar} className={`nav-link ${isActive('/admin/add-course')}`}>
            Add New Course
          </Link>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar admin-avatar">{adminName.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <span className="name-text">{adminName}</span>
              <span className="id-text" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {user?.extraId}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="mobile-header glass-panel admin-mobile-header">
          <button className="menu-toggle" onClick={toggleSidebar}>
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h2>Eumelos.AI Admin</h2>
        </header>
        <div className="content-area">
          <Routes>
            <Route index element={<AdminHome />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="add-course" element={<AddCourseForm />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
