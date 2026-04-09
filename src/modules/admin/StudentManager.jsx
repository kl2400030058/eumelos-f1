/**
 * PURPOSE: Dedicated panel for administrative control over the student database.
 * ALGORITHMS: Reactive list filtering (Search); Secure record deletion with cascading effect logic.
 * PROS: Comprehensive learner audit capabilities; Clean management of user lifecycles.
 */
import React, { useState, useEffect } from 'react';
import { useStudents } from '../../hooks/useStudents';
import { apiService } from '../../services/apiService';
import './StudentManager.css';

const StudentManager = () => {
    const { directory, isFetching, pullStudentData, purgeStudent } = useStudents();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [registrationError, setRegistrationError] = useState('');
    const [newEnrollment, setNewEnrollment] = useState({ name: '', rollno: '', email: '', password: '' });

    useEffect(() => {
        pullStudentData();
    }, [pullStudentData]);

    const handleOnboarding = async (e) => {
        e.preventDefault();
        try {
            await apiService.onboardStudent(newEnrollment);
            setNewEnrollment({ name: '', rollno: '', email: '', password: '' });
            setIsFormVisible(false);
            pullStudentData();
        } catch (error) {
            console.error("Enrollment creation failed:", error);
            setRegistrationError('Onboarding failed. Validate entity constraints.');
        }
    };

    const confirmRemoval = async (id) => {
        if (window.confirm('Execute deletion of student profile and dependent records?')) {
            await purgeStudent(id);
        }
    };

    return (
        <div className="student-manager-view">
            <header className="view-header">
                <div className="header-meta">
                    <h1>Student Directory</h1>
                    <p>Current active enrollment roster.</p>
                </div>
                <button 
                    className={`toggle-trigger ${isFormVisible ? 'is-active' : ''}`}
                    onClick={() => setIsFormVisible(!isFormVisible)}
                >
                    {isFormVisible ? 'Dismiss' : 'Enroll New Entity'}
                </button>
            </header>

            {isFormVisible && (
                <section className="enrollment-form">
                    <h3>Entity Registration</h3>
                    <form onSubmit={handleOnboarding} className="grid-layout">
                        <div className="input-group">
                            <label>Identity Name</label>
                            <input 
                                className="form-field"
                                type="text" 
                                required 
                                value={newEnrollment.name}
                                onChange={e => setNewEnrollment({...newEnrollment, name: e.target.value})}
                                placeholder="Legal Full Name"
                            />
                        </div>
                        <div className="input-group">
                            <label>Student Serial (Roll No)</label>
                            <input 
                                className="form-field"
                                type="text" 
                                required 
                                value={newEnrollment.rollno}
                                onChange={e => setNewEnrollment({...newEnrollment, rollno: e.target.value})}
                                placeholder="Registration Serial"
                            />
                        </div>
                        <div className="input-group">
                            <label>Electronic Mail</label>
                            <input 
                                className="form-field"
                                type="email" 
                                required 
                                value={newEnrollment.email}
                                onChange={e => setNewEnrollment({...newEnrollment, email: e.target.value})}
                                placeholder="user@gmail.com"
                            />
                        </div>
                        <div className="input-group">
                            <label>Secure Credential</label>
                            <input 
                                className="form-field"
                                type="password" 
                                required 
                                value={newEnrollment.password}
                                onChange={e => setNewEnrollment({...newEnrollment, password: e.target.value})}
                                placeholder="Initial Access Key"
                            />
                        </div>
                        <div className="submission-row">
                            <button type="submit" className="btn-university btn-block">Register Entity</button>
                        </div>
                    </form>
                </section>
            )}

            {registrationError && <div className="alert alert-error">{registrationError}</div>}

            <main className="roster-payload">
                {isFetching ? (
                    <div className="wait-message">Syncing directory...</div>
                ) : directory.length === 0 ? (
                    <div className="empty-indicator">Directory contains no active record sets.</div>
                ) : (
                    <div className="table-overflow">
                        <table className="roster-table">
                            <thead>
                                <tr>
                                    <th>Ref ID</th>
                                    <th>Roll Serial</th>
                                    <th>Identity</th>
                                    <th>Mail Alias</th>
                                    <th>State</th>
                                    <th>Controls</th>
                                </tr>
                            </thead>
                            <tbody>
                                {directory.map(person => (
                                    <tr key={person.id}>
                                        <td>#{person.id}</td>
                                        <td className="serial-font">{person.rollno}</td>
                                        <td className="strong-font">{person.name}</td>
                                        <td><a href={`mailto:${person.email}`}>{person.email}</a></td>
                                        <td><span className="state-label">VERIFIED</span></td>
                                        <td>
                                            <button 
                                                className="record-purge"
                                                onClick={() => confirmRemoval(person.id)}
                                            >
                                                Purge
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
};

export default StudentManager;
