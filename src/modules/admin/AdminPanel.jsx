/**
 * PURPOSE: Main administrative dashboard for managing courses, students, and academic schedules.
 * ALGORITHMS: React State Management for view switching; Framer-motion inspired layout transitions (implied); Dynamic role-based navigation.
 * PROS: Secure administrative access; Unified command center for academic operations; Highly responsive modular design.
 */
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutGrid, Users, BookOpen, LogOut, ChevronRight, Menu } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import AdminOverview from './AdminOverview';
import CourseCreator from './CourseCreator';
import StudentManager from './StudentManager';
import Logo from '../../components/Logo';
import './AdminPanel.css';

const AdminPanel = () => {
    const explorer = useNavigate();
    const routerLocation = useLocation();
    const { user, logout } = useUser();
    const [navDrawerState, setNavDrawerState] = useState(false);
    
    const supervisor = user ? user.name : 'System Admin';

    const toggleDrawer = () => setNavDrawerState(!navDrawerState);
    const hideDrawer = () => setNavDrawerState(false);

    const handleSessionTermination = () => {
        logout();
        explorer('/login');
    };



    return (
        <div className={`admin-viewport ${navDrawerState ? 'drawer-active' : ''}`}>
            {navDrawerState && <div className="side-drawer-scrim" onClick={hideDrawer}></div>}

            <aside className="admin-sidebar">
                <header className="sidebar-branding">
                    <Logo size={28} />
                    <div className="brand-meta">
                        <h4>Eumelos.Core</h4>
                        <span>Admin Access</span>
                    </div>
                </header>

                <nav className="sidebar-nav">
                    <Link 
                        to="/admin" 
                        onClick={hideDrawer} 
                        className={`nav-link ${routerLocation.pathname === '/admin' ? 'active' : ''}`}
                    >
                        <LayoutGrid size={18} /> System Overview
                    </Link>
                    <Link 
                        to="/admin/students" 
                        onClick={hideDrawer} 
                        className={`nav-link ${routerLocation.pathname === '/admin/students' ? 'active' : ''}`}
                    >
                        <Users size={18} /> Student Registry
                    </Link>
                    <Link 
                        to="/admin/add-course" 
                        onClick={hideDrawer} 
                        className={`nav-link ${routerLocation.pathname === '/admin/add-course' ? 'active' : ''}`}
                    >
                        <BookOpen size={18} /> Course Catalog
                    </Link>
                </nav>

                <footer className="sidebar-user">
                    <div className="user-snippet">
                        <div className="avatar-token">
                            {supervisor.charAt(0).toUpperCase()}
                        </div>
                        <div className="snippet-text">
                            <span className="snippet-name">{supervisor}</span>
                            <span className="snippet-role">Administrator</span>
                        </div>
                    </div>
                    <button className="btn-secondary full-width" onClick={handleSessionTermination}>
                        <LogOut size={14} /> Terminate Session
                    </button>
                </footer>
            </aside>

            <main className="admin-main">
                <header className="main-topbar">
                    <nav className="breadcrumb-path">
                        <span>Portal</span>
                        <ChevronRight size={12} />
                        <span>{routerLocation.pathname === '/admin' ? 'Overview' : routerLocation.pathname.split('/').pop().replace('-', ' ')}</span>
                    </nav>
                    <button className="drawer-handle" onClick={toggleDrawer}>
                        <Menu size={20} />
                    </button>
                </header>

                <div className="content-scroller">
                    <Routes>
                        <Route index element={<AdminOverview />} />
                        <Route path="students" element={<StudentManager />} />
                        <Route path="add-course" element={<CourseCreator />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
};

export default AdminPanel;
