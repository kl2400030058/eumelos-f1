/**
 * PURPOSE: Secure view for students to manage their current academic portfolio.
 * ALGORITHMS: State-driven enrollment listing; Decoupled registry management.
 * PROS: Precise visibility of academic commitments; Single-point management for active enrollments.
 */
import React, { useEffect } from 'react';
import { useCourses } from '../../hooks/useCourses';
import { useUser } from '../../context/UserContext';
import './EnrolledCourses.css';

const EnrolledCourses = () => {
    const { enrolled, operationLoading, fetchMyEnrollments } = useCourses();
    const { user } = useUser();
    const sid = user ? user.id : null;

    useEffect(() => {
        if (sid) fetchMyEnrollments(sid);
    }, [sid, fetchMyEnrollments]);

    return (
        <article className="enrollment-view">
            <header className="view-header">
                <h1>Registered Module Roster</h1>
                <p>Overview of active instructional units for the current period.</p>
            </header>

            <main className="roster-grid">
                {operationLoading ? (
                    <div className="mask">Querying academic ledger...</div>
                ) : enrolled.length === 0 ? (
                    <div className="void-notice glass-panel">
                        <p>Academic records indicate no active module associations.</p>
                        <a href="/student/available-courses" className="cta-link-active">Explore Catalog</a>
                    </div>
                ) : (
                    <div className="module-stack">
                        {enrolled.map((entry, i) => {
                            const unit = entry.course || {};
                            return (
                                <section key={i} className="module-envelope glass-panel">
                                    <header className="envelope-top">
                                        <h3>{unit.name || 'Undefined Unit'}</h3>
                                        <div className="state-chip">CONFIRMED</div>
                                    </header>
                                    <div className="envelope-contents">
                                        <div className="attribute">
                                            <small>Liaison</small>
                                            <strong>{unit.facultyName || 'Unassigned'}</strong>
                                        </div>
                                        <div className="attribute">
                                            <small>Temporal Window</small>
                                            <strong>{unit.days} &bull; {unit.startTime?.slice(0, 5)} - {unit.endTime?.slice(0, 5)}</strong>
                                        </div>
                                        <div className="attribute">
                                            <small>Unit Value</small>
                                            <strong>{unit.credits || 0} Credits</strong>
                                        </div>
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </main>
        </article>
    );
};

export default EnrolledCourses;
