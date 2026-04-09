/**
 * PURPOSE: Personalized summary page for student users providing quick links and academic snapshots.
 * ALGORITHMS: Data fetching on component mount; Mapping complex enrollment objects to simple dashboard metrics.
 * PROS: Improved student engagement; Quick access to critical daily information; User-centric design.
 */
import React, { useEffect } from 'react';
import { School, Layers, Star, CheckCircle } from 'lucide-react';
import { useCourses } from '../../hooks/useCourses';
import { useUser } from '../../context/UserContext';
import './StudentOverview.css';

const StudentOverview = () => {
    const { user } = useUser();
    const { enrolled, operationLoading, fetchMyEnrollments } = useCourses();
    
    const identity = user ? user.name : 'Learner';
    const sid = user ? user.id : null;

    useEffect(() => {
        if (sid) fetchMyEnrollments(sid);
    }, [sid, fetchMyEnrollments]);

    const calculateCreditSum = () => {
        return enrolled.reduce((total, entry) => total + (entry.course?.credits || 0), 0);
    };

    return (
        <section className="student-base">
            <article className="status-hero">
                <div className="hero-copy">
                    <h1>Welcome, <span>{identity}</span>!</h1>
                    <p>Track your course progress and see your schedule.</p>
                </div>
                <div className="hero-svg">
                    <School size={70} strokeWidth={1} />
                </div>
            </article>

            <div className="dashboard-grid">
                <div className="grid-main-section">
                    <div className="dashboard-metrics">
                        <div className="metric-tile priority">
                            <div className="tile-icon">
                                <Layers size={22} />
                            </div>
                            <div className="tile-content">
                                <h4>Courses Enrolled</h4>
                                <strong>{operationLoading ? '...' : enrolled.length}</strong>
                            </div>
                        </div>

                        <div className="metric-tile">
                            <div className="tile-icon">
                                <Star size={22} />
                            </div>
                            <div className="tile-content">
                                <h4>Total Credits</h4>
                                <strong>{operationLoading ? '...' : calculateCreditSum()} Credits</strong>
                            </div>
                        </div>
                    </div>

                    <main className="enrollment-digest">
                        <header className="digest-header">
                            <h2>Current Courses</h2>
                        </header>
                        
                        {operationLoading ? (
                            <div className="status-msg">Loading courses...</div>
                        ) : enrolled.length === 0 ? (
                            <div className="void-state">
                                <p>No active enrollments detected for the current term.</p>
                                <a href="/student/available-courses" className="action-link">Explore Catalog</a>
                            </div>
                        ) : (
                            <ul className="unit-set">
                                {enrolled.map((item, idx) => {
                                    const unit = item.course || {};
                                    return (
                                        <li key={idx} className="unit-card">
                                            <div className="unit-status"><CheckCircle size={22} /></div>
                                            <div className="unit-info">
                                                <h5>{unit.name}</h5>
                                                <span>{unit.facultyName} | {unit.days} | {unit.startTime?.slice(0, 5)}</span>
                                            </div>
                                            <div className="unit-value">{unit.credits} Credits</div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                        
                        <footer className="digest-footer">
                            <small>Last updated for 2024 academic year.</small>
                        </footer>
                    </main>
                </div>

                <aside className="grid-side-section">
                    <div className="side-card quick-links">
                        <h3>Quick Actions</h3>
                        <button className="action-btn" onClick={() => window.location.href='/student/available-courses'}>Enroll in Course</button>
                        <button className="action-btn outline">View Full Schedule</button>
                    </div>

                    <div className="side-card announcements">
                        <h3>Announcements</h3>
                        <div className="ann-item">
                            <span className="ann-date">Apr 09</span>
                            <p>Mid-term registration starts next week.</p>
                        </div>
                        <div className="ann-item">
                            <span className="ann-date">Apr 05</span>
                            <p>New AI/ML course catalog released.</p>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default StudentOverview;
