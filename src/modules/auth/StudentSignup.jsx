/**
 * PURPOSE: Student Registration Interface
 * USER STORY: As a new student, I need to create my institutional profile to enroll in courses.
 * LOGIC: Standard multipart-style form with explicit field descriptions.
 */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiService } from '../../services/apiService';
import Logo from '../../components/Logo';
import './StudentSignup.css';

const StudentSignup = () => {
    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        rollno: '',
        password: '',
        confirmKey: ''
    });
    const [alertMsg, setAlertMsg] = useState('');
    const [requestPending, setRequestPending] = useState(false);
    const courier = useNavigate();

    const syncForm = (e) => {
        setSignupData({...signupData, [e.target.name]: e.target.value});
    };

    const initiateRegistration = async (e) => {
        e.preventDefault();
        setAlertMsg('');

        if (signupData.password !== signupData.confirmKey) {
            setAlertMsg('Validation Error: Passwords do not match.');
            return;
        }

        setRequestPending(true);

        try {
            const payload = {
                name: signupData.name,
                email: signupData.email,
                rollno: signupData.rollno,
                password: signupData.password
            };
            
            const result = await apiService.onboardStudent(payload);
            if (result.id) {
                courier('/login');
            } else {
                setAlertMsg('Registration failed: Unexpected response from database.');
            }
        } catch {
             setAlertMsg('System Error: Unable to complete registration. Check your connection.');
        } finally {
            setRequestPending(false);
        }
    };

    return (
        <div className="signup-base">
            <main className="signup-container app-card">
                <header className="signup-header">
                    <Logo size={42} />
                    <h1>Student Sign Up</h1>
                    <p>Register for your college account</p>
                </header>

                {alertMsg && <div className="status-banner error">{alertMsg}</div>}

                <form onSubmit={initiateRegistration} className="signup-flow">
                    <div className="form-row">
                        <div className="field-group half">
                            <label>Full Name</label>
                            <input 
                                className="form-field"
                                type="text" 
                                name="name"
                                value={signupData.name} 
                                onChange={syncForm} 
                                placeholder="e.g. Johnathan Doe"
                                required 
                            />
                        </div>
                        
                        <div className="field-group half">
                            <label>Roll Number</label>
                            <input 
                                className="form-field"
                                type="text" 
                                name="rollno"
                                value={signupData.rollno} 
                                onChange={syncForm} 
                                placeholder="REF-2024"
                                required 
                            />
                        </div>
                    </div>

                    <div className="field-group">
                            <label>College Email Address</label>
                        <input 
                            className="form-field"
                            type="email" 
                            name="email"
                            value={signupData.email} 
                            onChange={syncForm} 
                            placeholder="user@eumelos.edu"
                            required 
                        />
                        <span className="helper-text">This will be your username for login.</span>
                    </div>

                    <div className="form-row">
                        <div className="field-group half">
                            <label>Create Password</label>
                            <input 
                                className="form-field"
                                type="password" 
                                name="password"
                                value={signupData.password} 
                                onChange={syncForm} 
                                required 
                            />
                        </div>

                        <div className="field-group half">
                            <label>Confirm Password</label>
                            <input 
                                className="form-field"
                                type="password" 
                                name="confirmKey"
                                value={signupData.confirmKey} 
                                onChange={syncForm} 
                                required 
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-university btn-block" disabled={requestPending}>
                        {requestPending ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <footer className="form-footer">
                    <p>Already have an account? <Link to="/login">Sign in here</Link></p>
                </footer>
            </main>
        </div>
    );
};

export default StudentSignup;
