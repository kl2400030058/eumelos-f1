/**
 * PURPOSE: Graphical schedule visualizer for academic week planning.
 * ALGORITHMS: Temporal day-string parsing; Module-to-grid mapping based on time intervals.
 * PROS: Enhanced time management for students; Visual identification of gaps and busy periods.
 */
import React, { useEffect } from 'react';
import { useCourses } from '../../hooks/useCourses';
import { useUser } from '../../context/UserContext';
import './ScheduleView.css';

const WORKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const ScheduleView = () => {
    const { enrolled, operationLoading, fetchMyEnrollments } = useCourses();
    const { user } = useUser();
    const studentId = user ? user.id : null;

    useEffect(() => {
        if (studentId) fetchMyEnrollments(studentId);
    }, [studentId, fetchMyEnrollments]);

    const isModuleActive = (entry, dayIdx) => {
        const binRep = entry.course?.days || "000000";
        return binRep.charAt(dayIdx) === '1';
    };

    const convertToAbsMinutes = (timestamp) => {
        if (!timestamp) return 0;
        const [hh, mm] = timestamp.split(':');
        return parseInt(hh) * 60 + parseInt(mm);
    };

    if (operationLoading && enrolled.length === 0) return <div className="loading-state">Syncing Schedule...</div>;

    return (
        <article className="matrix-container">
            <header className="matrix-head">
                <h1>Academic Weekly Matrix</h1>
                <p>Topological distribution of registered instructional units.</p>
            </header>

            {!user ? (
                <div className="notification error">Authentication reference missing.</div>
            ) : enrolled.length === 0 ? (
                <div className="no-sessions">
                    <p>Current chronological mapping is null. Initialize enrollments first.</p>
                </div>
            ) : (
                <section className="matrix-grid">
                    {WORKDAYS.map((dayLabel, dayIndex) => (
                        <div key={dayLabel} className="day-column">
                            <div className="day-label">{dayLabel.slice(0, 3)}</div>
                            
                            <div className="slot-list">
                                {enrolled
                                    .filter(e => isModuleActive(e, dayIndex))
                                    .sort((a, b) => convertToAbsMinutes(a.course?.startTime) - convertToAbsMinutes(b.course?.startTime))
                                    .map((e, idx) => (
                                        <div key={idx} className="matrix-card">
                                            <span className="m-time">
                                                {e.course?.startTime?.slice(0, 5)} - {e.course?.endTime?.slice(0, 5)}
                                            </span>
                                            <span className="m-title">{e.course?.name}</span>
                                            <div className="m-loc">Faculty: {e.course?.facultyName}</div>
                                        </div>
                                    ))}
                                
                                {enrolled.filter(e => isModuleActive(e, dayIndex)).length === 0 && (
                                    <div className="no-sessions">Free</div>
                                )}
                            </div>
                        </div>
                    ))}
                </section>
            )}
        </article>
    );
};

export default ScheduleView;
