/**
 * PURPOSE: Dynamic course catalog browser for students to discover and register for units.
 * ALGORITHMS: Filtering logic for course search; Conflict checking algorithms for enrollment safety.
 * PROS: Prevents scheduling overlaps; Intuitive filtering experience; Real-time enrollment updates.
 */
import React, { useState, useEffect, useMemo } from 'react';
import { CircleUser, CalendarDays, Clock, Search } from 'lucide-react';
import { useCourses } from '../../hooks/useCourses';
import { useUser } from '../../context/UserContext';
import { apiService } from '../../services/apiService';
import './CourseList.css';

const CourseList = () => {
    const { catalog, operationLoading, refreshCatalog, enrollInUnit } = useCourses();
    const { user } = useUser();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusNote, setStatusNote] = useState('');
    const [processingMap, setProcessingMap] = useState({});

    const sid = user ? user.id : null;

    useEffect(() => {
        refreshCatalog();
    }, [refreshCatalog]);

    const filteredCatalog = useMemo(() => {
        if (!searchQuery) return catalog;
        return catalog.filter(c => 
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.facultyName.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [catalog, searchQuery]);

    const attemptRegistration = async (unit) => {
        if (!sid) {
            setStatusNote('User reference missing. Verify session.');
            return;
        }

        setProcessingMap(prev => ({...prev, [unit.id]: true}));
        setStatusNote('');

        try {
            const conflictCheck = await apiService.validateCourseSchedule(sid, unit);
            if (conflictCheck.includes('Conflict')) {
                setStatusNote(`Structural Overlap: Could not register for ${unit.name} due to scheduling constraints.`);
                setProcessingMap(prev => ({...prev, [unit.id]: false}));
                return;
            }

            const response = await enrollInUnit(sid, unit.id);
            if (response.success) {
                alert('Academic record updated: Registration successful.');
            } else {
                setStatusNote(response.message || 'Operation failed at service layer.');
            }
        } catch (error) {
            console.error(error);
            setStatusNote('Network interruption or service error.');
        } finally {
            setProcessingMap(prev => ({...prev, [unit.id]: false}));
        }
    };

    return (
        <article className="list-container">
            <header className="list-banner">
                <div className="banner-copy">
                    <h1>Academic Inventory</h1>
                    <p>Select your modules for the upcoming instructional period.</p>
                </div>
                <div className="search-wrapper">
                    <Search className="search-icon" size={20} />
                    <input 
                        className="form-field"
                        type="text" 
                        placeholder="Search units or faculty..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            {statusNote && <div className="feedback-alert">{statusNote}</div>}

            {operationLoading && catalog.length === 0 ? (
                <div className="loading-mask">Contacting inventory database...</div>
            ) : filteredCatalog.length === 0 ? (
                <div className="void-panel">
                    <p>Matches unavailable for the current query.</p>
                </div>
            ) : (
                <div className="unit-grid">
                    {filteredCatalog.map(unit => (
                        <section key={unit.id} className="unit-tile">
                            <header className="unit-tile-header">
                                <h3>{unit.name}</h3>
                                <span className="value-tag">{unit.credits} Points</span>
                            </header>
                            
                            <div className="unit-metadata">
                                <div className="meta-line">
                                    <CircleUser size={18} />
                                    <span>{unit.facultyName}</span>
                                </div>
                                <div className="meta-line">
                                    <CalendarDays size={18} />
                                    <span>{unit.days}</span>
                                </div>
                                <div className="meta-line">
                                    <Clock size={18} />
                                    <span>{unit.startTime?.slice(0, 5)} - {unit.endTime?.slice(0, 5)}</span>
                                </div>
                            </div>
                            
                            <footer className="unit-tile-actions">
                                <button 
                                    className="btn-university" 
                                    onClick={() => attemptRegistration(unit)}
                                    disabled={processingMap[unit.id]}
                                >
                                    {processingMap[unit.id] ? 'Registering...' : 'Register Entry'}
                                </button>
                            </footer>
                        </section>
                    ))}
                </div>
            )}
        </article>
    );
};

export default CourseList;
