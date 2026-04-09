/**
 * PURPOSE: Interactive form for creating and publishing new courses into the catalog.
 * ALGORITHMS: Multi-field state tracking; Institutional timing validation; Binary day-string generation.
 * PROS: Prevents malformed course data; Streamlined faculty onboarding for new units.
 */
import React, { useState } from 'react';
import { useCourses } from '../../hooks/useCourses';
import './CourseCreator.css';

const WORK_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CourseCreator = () => {
    const { createUnit, operationLoading } = useCourses();
    const [payload, setPayload] = useState({
        name: '',
        facultyName: '',
        credits: 3,
        startTime: '09:00',
        endTime: '10:00'
    });
    
    const [activeDays, setActiveDays] = useState([true, true, false, false, false, false]); 
    const [feedback, setFeedback] = useState({ type: '', msg: '' });

    const updateField = (e) => {
        setPayload({...payload, [e.target.name]: e.target.value});
    };

    const toggleScheduling = (idx) => {
        const updated = [...activeDays];
        updated[idx] = !updated[idx];
        setActiveDays(updated);
    };

    const handleSubmission = async (e) => {
        e.preventDefault();
        setFeedback({ type: '', msg: '' });

        if (!activeDays.some(d => d)) {
            setFeedback({ type: 'error', msg: "Selection of at least one day is mandatory." });
            return;
        }

        if (payload.startTime >= payload.endTime) {
            setFeedback({ type: 'error', msg: "Logical Error: Duration must be positive." });
            return;
        }

        const serializedDays = activeDays.map(d => d ? '1' : '0').join('');
        const submissionData = {
            ...payload,
            days: serializedDays,
            startTime: payload.startTime.length === 5 ? `${payload.startTime}:00` : payload.startTime,
            endTime: payload.endTime.length === 5 ? `${payload.endTime}:00` : payload.endTime,
        };

        const result = await createUnit(submissionData);
        if (result.success) {
            setFeedback({ type: 'success', msg: 'Catalog entry established successfully.' });
            setPayload({ name: '', facultyName: '', credits: 3, startTime: '09:00', endTime: '10:00' });
            setActiveDays([true, true, false, false, false, false]);
        } else {
            setFeedback({ type: 'error', msg: result.message || 'Transmission failure.' });
        }
    };

    return (
        <article className="creator-container">
            <header className="creator-header">
                <h1>Academic Catalog Extension</h1>
                <p>Register a new module to the university infrastructure.</p>
            </header>

            <section className="form-wrapper">
                {feedback.msg && (
                    <div className={`notification ${feedback.type}`}>
                        {feedback.msg}
                    </div>
                )}

                <form onSubmit={handleSubmission} className="creator-form">
                    <div className="input-block">
                        <label>Unit Identifier (Name)</label>
                        <input 
                            className="form-field"
                            type="text" 
                            name="name" 
                            value={payload.name} 
                            onChange={updateField} 
                            placeholder="Unit Title..."
                            required 
                        />
                    </div>

                    <div className="input-split">
                        <div className="input-block flex-2">
                            <label>Assigned Lecturer</label>
                            <input 
                                className="form-field"
                                type="text" 
                                name="facultyName" 
                                value={payload.facultyName} 
                                onChange={updateField} 
                                placeholder="Name..."
                                required 
                            />
                        </div>

                        <div className="input-block">
                            <label>Point Value</label>
                            <input 
                                className="form-field"
                                type="number" 
                                name="credits" 
                                min="1" max="10"
                                value={payload.credits} 
                                onChange={updateField} 
                                required 
                            />
                        </div>
                    </div>

                    <div className="input-split">
                        <div className="input-block">
                            <label>Commencement</label>
                            <input 
                                className="form-field"
                                type="time" 
                                name="startTime" 
                                value={payload.startTime} 
                                onChange={updateField} 
                                required 
                            />
                        </div>

                        <div className="input-block">
                            <label>Conclusion</label>
                            <input 
                                className="form-field"
                                type="time" 
                                name="endTime" 
                                value={payload.endTime} 
                                onChange={updateField} 
                                required 
                            />
                        </div>
                    </div>

                    <div className="input-block">
                        <label>Weekly Distribution</label>
                        <div className="scheduling-grid">
                            {WORK_WEEK.map((day, i) => (
                                <button
                                    key={day}
                                    type="button"
                                    className={`day-node ${activeDays[i] ? 'selected' : ''}`}
                                    onClick={() => toggleScheduling(i)}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>

                    <footer className="form-actions">
                        <button type="submit" className="btn-university btn-block" disabled={operationLoading}>
                            {operationLoading ? 'Processing...' : 'Sync to Catalog'}
                        </button>
                    </footer>
                </form>
            </section>
        </article>
    );
};

export default CourseCreator;
