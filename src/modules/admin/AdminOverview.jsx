/**
 * PURPOSE: Summary dashboard component providing core system metrics for administrators.
 * ALGORITHMS: Dynamic data aggregation via custom hooks; Real-time count calculations.
 * PROS: Immediate situational awareness; Simplified navigation to management modules.
 */
import React, { useEffect } from 'react';
import { ShieldCheck, Users, BookOpen, Activity } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { useCourses } from '../../hooks/useCourses';
import { useStudents } from '../../hooks/useStudents';
import './AdminOverview.css';

const AdminOverview = () => {
    const { user } = useUser();
    const { catalog, operationLoading, refreshCatalog, dropCourse, syncTime } = useCourses();
    const { directory, pullStudentData } = useStudents();

    useEffect(() => {
        refreshCatalog();
        pullStudentData();
    }, [refreshCatalog, pullStudentData]);

    const handleRemoval = async (id) => {
        if(confirm("Confirm deletion of this resource?")) {
            const result = await dropCourse(id);
            if (!result.success) alert(result.message);
        }
    };

    return (
        <section className="overview-container">
            <header className="overview-hero">
                <div className="hero-text">
                    <h1>Session Activity: {user?.name || 'Local Admin'}</h1>
                    <p>Internal Registry Control Panel & Academic Infrastructure</p>
                    {syncTime && <div className="timestamp">Inventory Checked: {syncTime}</div>}
                </div>
                <div className="hero-badge">
                    <ShieldCheck size={40} className="text-accent" />
                </div>
            </header>

            <div className="metrics-grid">
                <div className="metric-primary">
                    <div className="metric-card">
                        <span className="metric-label">Enrolled Students</span>
                        <div className="metric-value">{directory.length}</div>
                        <Link to="/admin/students" className="metric-meta">View Directory &rarr;</Link>
                    </div>

                    <div className="metric-card">
                        <span className="metric-label">Catalog Modules</span>
                        <div className="metric-value">{catalog.length}</div>
                        <Link to="/admin/add-course" className="metric-meta">Add New Module &rarr;</Link>
                    </div>
                </div>
                
                <div className="metric-card metric-status">
                    <span className="metric-label">Server Telemetry</span>
                    <div className="metric-value status-indicator">
                        <Activity size={24} className="pulse-slow" />
                        <span>Live</span>
                    </div>
                    <span className="metric-footer quiet">Connected to v3-API Gateway</span>
                </div>
            </div>

            <main className="resource-section">
                <div className="section-head">
                    <h2>Course Inventory ({catalog.length} units detected)</h2>
                    <Link to="/admin/add-course" className="btn-primary btn-sm">New Catalog Entry</Link>
                </div>

                <div className="table-flow">
                    <table className="resource-table">
                        <thead>
                            <tr>
                                <th>Resource Identifier</th>
                                <th>Supervising Faculty</th>
                                <th>Load</th>
                                <th>Commitment Window</th>
                                <th>Registry Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {operationLoading && catalog.length === 0 ? (
                                <tr><td colSpan="5">Querying registrar dataset...</td></tr>
                            ) : catalog.length === 0 ? (
                                <tr><td colSpan="5">No active entities in catalog.</td></tr>
                            ) : (
                                catalog.map(unit => (
                                    <tr key={unit.id}>
                                        <td className="unit-label">{unit.name}</td>
                                        <td>{unit.facultyName}</td>
                                        <td>{unit.credits} CR</td>
                                        <td className="unit-schedule">
                                            <div>{unit.startTime.slice(0,5)} - {unit.endTime.slice(0,5)}</div>
                                            <div>{unit.days}</div>
                                        </td>
                                        <td>
                                            <button 
                                                className="btn-record-action"
                                                onClick={() => handleRemoval(unit.id)}
                                                disabled={operationLoading}
                                            >
                                                Archive Record
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </section>
    );
};

export default AdminOverview;
