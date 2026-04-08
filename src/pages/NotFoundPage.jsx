import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import './NotFoundPage.css';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="not-found-container">
            <div className="glass-panel not-found-card">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                    <Logo size={100} />
                </div>
                <h1 className="not-found-title">404</h1>
                <h2 className="not-found-subtitle">Page Not Found</h2>
                <p className="not-found-text">
                    The portal you're looking for doesn't exist or has been moved to another quadrant.
                </p>
                <div className="not-found-actions">
                    <button onClick={() => navigate(-1)} className="btn-secondary">Go Back</button>
                    <button onClick={() => navigate('/')} className="btn-primary">Home Portal</button>
                </div>
            </div>
            <div className="bg-glaze"></div>
        </div>
    );
};

export default NotFoundPage;
