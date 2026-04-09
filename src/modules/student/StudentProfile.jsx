import React from 'react';
import { useUser } from '../../context/UserContext';
import { Mail, Phone, Hash, Shield, BadgeCheck, BookOpen, Clock, Users, Building, GraduationCap, CircleUserRound } from 'lucide-react';
import './StudentProfile.css';

const StudentProfile = () => {
    const { user } = useUser();
    
    // Identity Information (Actual + Stubs for Normalization)
    const fullName = user?.name || 'Authorized Member';
    const initials = fullName.charAt(0).toUpperCase();
    const studentId = user?.id?.toString().padStart(6, '0') || '002024';
    const email = user?.email || 'portal@edu.in';
    
    // Scaffolding for missing organizational fields
    const phone = '+91 98765 43210';
    const username = email.split('@')[0];
    const status = 'Active';
    
    const department = 'Computer Science & Engineering';
    const role = 'Student';
    const designation = 'Undergraduate Scholar';
    const semester = 'Year 3 / Semester 6';
    const advisor = 'Dr. Alan Turing';

    return (
        <div className="profile-view-container stack-group">
            <header className="profile-hero section-panel">
                <div className="hero-content">
                    <div className="hero-avatar">
                        {initials}
                        <div className="status-indicator"></div>
                    </div>
                    <div className="hero-text">
                        <h1>{fullName}</h1>
                        <span className="hero-role-badge"><BadgeCheck size={16}/> {role}</span>
                    </div>
                </div>
            </header>

            <div className="profile-grid">
                {/* 1. Identity & Basic Information */}
                <section className="section-panel profile-card">
                    <header className="card-header">
                        <h2><CircleUserRound size={20} className="header-icon" /> Identity & Basic Info</h2>
                        <p>Mandatory records and credentials for system access.</p>
                    </header>
                    
                    <div className="data-list stack-group">
                        <div className="data-item">
                            <span className="data-label"><Shield size={16}/> Full Name</span>
                            <span className="data-value highlight">{fullName}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Hash size={16}/> Unique ID</span>
                            <span className="data-value">{studentId}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Mail size={16}/> Email Address</span>
                            <span className="data-value">{email}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Phone size={16}/> Phone Number</span>
                            <span className="data-value">{phone}</span>
                        </div>
                        <hr className="data-divider" />
                        <div className="data-item">
                            <span className="data-label"><Users size={16}/> Username</span>
                            <span className="data-value monospace">@{username}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Clock size={16}/> Status</span>
                            <span className="data-value badge-success">{status}</span>
                        </div>
                    </div>
                </section>

                {/* 2. Organizational / Academic Mapping */}
                <section className="section-panel profile-card">
                    <header className="card-header">
                        <h2><Building size={20} className="header-icon" /> Academic Mapping</h2>
                        <p>Organizational placement and reporting structure.</p>
                    </header>
                    
                    <div className="data-list stack-group">
                        <div className="data-item">
                            <span className="data-label"><Building size={16}/> Department / Branch</span>
                            <span className="data-value">{department}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Shield size={16}/> System Role</span>
                            <span className="data-value">{role}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><GraduationCap size={16}/> Designation</span>
                            <span className="data-value">{designation}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><BookOpen size={16}/> Year / Semester</span>
                            <span className="data-value">{semester}</span>
                        </div>
                        <div className="data-item">
                            <span className="data-label"><Users size={16}/> Advisor / Manager</span>
                            <span className="data-value highlight">{advisor}</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default StudentProfile;
