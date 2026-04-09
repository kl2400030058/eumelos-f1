/**
 * PURPOSE: Principal Academic Access Point
 * DESIGN: Disciplined alignment; Content-specific spacing; Logical UX.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Key, User, ShieldAlert, ArrowRight } from 'lucide-react';
import { apiService } from '../../services/apiService';
import { useUser } from '../../context/UserContext';
import Logo from '../../components/Logo';
import './LoginView.css';

const LoginView = () => {
    const navigate = useNavigate();
    const { login, user } = useUser();
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [accessLevel, setAccessLevel] = useState('student');
    const [authStatus, setAuthStatus] = useState({ state: 'idle', message: '' });

    useEffect(() => {
        if (user) {
            navigate(user.role === 'ADMIN' ? '/admin' : '/student');
        }
    }, [user, navigate]);

    const handleChange = (e) => {
        setCredentials(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthStatus({ state: 'loading', message: 'Logging you in...' });

        try {
            const loginMethod = accessLevel === 'admin' ? apiService.authenticateAdmin : apiService.authenticateStudent;
            const data = await loginMethod({ email: credentials.email, password: credentials.password });
            
            if (data.token) {
                await login(data.token);
                setAuthStatus({ state: 'success', message: 'Login successful.' });
            } else {
                setAuthStatus({ state: 'error', message: 'Login failed. Please check your email and password.' });
            }
        } catch {
            setAuthStatus({ state: 'error', message: 'Server error. Please try again later.' });
        }
    };

    const handleOAuth = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    };

    return (
        <div className="login-viewport">
            {/* Split layout: Visual context on left, focus area on right (Standard Dev tool pattern) */}
            <aside className="login-sidebar-info">
                <header className="entry-branding">
                    <Logo size={36} />
                    <h1>Student Portal</h1>
                    <p>Login to manage your courses and schedule</p>
                </header>
                <div className="system-status">
                    <div className="status-dot"></div>
                    <span>System Status: Online</span>
                </div>
            </aside>

            <main className="login-entry-area">
                <div className="form-bounds">
                    <header className="entry-header">
                        <h2>Sign in to continue</h2>
                        <nav className="role-switcher">
                            <button 
                                className={accessLevel === 'student' ? 'active' : ''}
                                onClick={() => setAccessLevel('student')}
                            >
                                <User size={14} /> Student
                            </button>
                            <button 
                                className={accessLevel === 'admin' ? 'active' : ''}
                                onClick={() => setAccessLevel('admin')}
                            >
                                <ShieldAlert size={14} /> Faculty
                            </button>
                        </nav>
                    </header>

                    <form className="auth-form" onSubmit={handleLogin}>
                        <div className="form-input-group">
                            <label className="input-label" htmlFor="email">Email Address</label>
                            <div className="relative-wrap">
                                <Mail size={16} className="input-icon" />
                                <input 
                                    id="email"
                                    name="email"
                                    type="email" 
                                    className="input-field pad-icon"
                                    placeholder="u2024.portal@edu.in"
                                    value={credentials.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <span className="input-help">Please use your college email address.</span>
                        </div>

                        <div className="form-input-group">
                            <label className="input-label" htmlFor="password">Password</label>
                            <div className="relative-wrap">
                                <Key size={16} className="input-icon" />
                                <input 
                                    id="password"
                                    name="password"
                                    type="password" 
                                    className="input-field pad-icon"
                                    placeholder="••••••••"
                                    value={credentials.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <span className="input-help">Forgot your password? Reset it here.</span>
                        </div>

                        {authStatus.message && (
                            <div className={`auth-banner ${authStatus.state}`}>
                                {authStatus.message}
                            </div>
                        )}

                        <button 
                            type="submit" 
                            className="btn-primary full-width"
                            disabled={authStatus.state === 'loading'}
                        >
                            <span>Sign In</span>
                            <ArrowRight size={16} />
                        </button>
                    </form>

                    <div className="login-separator">
                        <span>Other login options</span>
                    </div>

                    <button className="btn-secondary full-width flex-center" onClick={handleOAuth} type="button">
                        <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="" width="16" />
                        Sign in with Google Account
                    </button>

                    <footer className="entry-footer">
                        <p>Unauthorized access is logged by IP. <Link to="/register">Create new account</Link></p>
                        <a href="/legal" className="meta-link">System Usage Policy</a>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default LoginView;
