/**
 * PURPOSE: Principal Academic Workspace for Student Users.
 * DESIGN: Grid-disciplined sidebar; Context-aware breadcrumbs; Logical navigation hierarchy.
 */
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutGrid, BookOpen, Clock, Calendar, LogOut, ChevronRight, Menu, X, Sun, Moon } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { useTheme } from '../../context/ThemeContext';
import StudentOverview from './StudentOverview';
import CourseList from './CourseList';
import EnrolledCourses from './EnrolledCourses';
import ScheduleView from './ScheduleView';
import StudentProfile from './StudentProfile';
import Logo from '../../components/Logo';
import './StudentPanel.css';

const StudentPanel = () => {
    const navigate = useNavigate();
    const routerLocation = useLocation();
    const { user, logout } = useUser();
    const { theme, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    
    const supervisor = user ? user.name : 'Student Member';

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const hideMenu = () => setIsMenuOpen(false);

    const handleSessionExit = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className={`student-viewport ${isMenuOpen ? 'mobile-open' : ''} ${isCollapsed ? 'sidebar-minimized' : ''}`}>
            {isMenuOpen && <div className="panel-scrim" onClick={hideMenu}></div>}

            <aside className="student-sidebar">
                <header className="sidebar-header">
                    <button className="collapse-toggle" onClick={() => setIsCollapsed(!isCollapsed)}>
                        <Logo size={24} />
                    </button>
                    <div className="h-text">
                        <h3>Eumelos.Core</h3>
                        <span className="student-badge">Student Access</span>
                    </div>
                </header>

                <nav className="sidebar-links">
                    <Link to="/student" onClick={hideMenu} className={`side-link ${routerLocation.pathname === '/student' ? 'link-is-active' : ''}`}>
                        <LayoutGrid size={16} /> <span>Home</span>
                    </Link>
                    <Link to="/student/available-courses" onClick={hideMenu} className={`side-link ${routerLocation.pathname === '/student/available-courses' ? 'link-is-active' : ''}`}>
                        <BookOpen size={16} /> <span>Add Courses</span>
                    </Link>
                    <Link to="/student/my-courses" onClick={hideMenu} className={`side-link ${routerLocation.pathname === '/student/my-courses' ? 'link-is-active' : ''}`}>
                        <Clock size={16} /> <span>My Courses</span>
                    </Link>
                    <Link to="/student/timetable" onClick={hideMenu} className={`side-link ${routerLocation.pathname === '/student/timetable' ? 'link-is-active' : ''}`}>
                        <Calendar size={16} /> <span>My Schedule</span>
                    </Link>
                </nav>

                <footer className="student-profile-summary">
                    <Link to="/student/profile" className="profile-capsule" style={{ textDecoration: 'none', color: 'inherit' }} onClick={hideMenu}>
                        <div className="initials-avatar">{supervisor.charAt(0).toUpperCase()}</div>
                        <div className="profile-details">
                            <span className="p-name">{supervisor}</span>
                            <span className="p-id">ID: {user?.id?.toString().padStart(6, '0') || '002024'}</span>
                        </div>
                    </Link>
                    <button className="btn-secondary full-width" onClick={handleSessionExit}>
                        <LogOut size={14} /> <span>Logout</span>
                    </button>
                </footer>
            </aside>

            <main className="student-main">
                <header className="student-topbar">
                    <nav className="dashboard-path">
                        <span>Workspace</span>
                        <ChevronRight size={12} />
                        <span>{routerLocation.pathname === '/student' ? 'Overview' : routerLocation.pathname.split('/').pop().replace('-', ' ')}</span>
                    </nav>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="menu-handle" onClick={toggleTheme} title="Toggle Theme">
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className="menu-handle" onClick={toggleMenu}>
                            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </header>

                <div className="scroller-surface">
                    <Routes>
                        <Route index element={<StudentOverview />} />
                        <Route path="available-courses" element={<CourseList />} />
                        <Route path="my-courses" element={<EnrolledCourses />} />
                        <Route path="timetable" element={<ScheduleView />} />
                        <Route path="profile" element={<StudentProfile />} />
                        <Route path="*" element={<div className="void-notice">Resource Unavailable</div>} />
                    </Routes>
                </div>
            </main>
        </div>
    );
};

export default StudentPanel;
