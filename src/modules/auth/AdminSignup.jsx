import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiService } from '../../services/apiService';
import Logo from '../../components/Logo';
import './AdminSignup.css';

const AdminSignup = () => {
    const [authPayload, setAuthPayload] = useState({
        name: '',
        email: '',
        employeeId: '',
        password: '',
        confirmKey: ''
    });
    const [errorMsg, setErrorMsg] = useState('');
    const [isExecuting, setIsExecuting] = useState(false);
    const navigator = useNavigate();

    const handleFormUpdate = (e) => {
        setAuthPayload({...authPayload, [e.target.name]: e.target.value});
    };

    const checkKeyEntropy = (key) => {
        if (!key) return "";
        let level = 0;
        if (key.length >= 8) level++;
        if (/[A-Z]/.test(key)) level++;
        if (/[0-9]/.test(key)) level++;
        if (/[^A-Za-z0-9]/.test(key)) level++;

        if (level < 2) return "Insufficient";
        if (level < 4) return "Standard";
        return "Robust";
    };

    const processAdminCreation = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (checkKeyEntropy(authPayload.password) === "Insufficient") {
            setErrorMsg('Security Protocol: The provided access key does not meet entropy requirements.');
            return;
        }
        
        if (authPayload.password !== authPayload.confirmKey) {
            setErrorMsg('Validation Failure: Access key confirmation mismatch.');
            return;
        }

        if (!/^4\d{3}$/.test(authPayload.employeeId)) {
            setErrorMsg('Reference Error: Employee reference must be a 4-digit numeric string starting with 4.');
            return;
        }

        setIsExecuting(true);

        try {
            const finalData = {
                name: authPayload.name,
                email: authPayload.email,
                employeeId: authPayload.employeeId,
                password: authPayload.password
            };
            
            const signupResponse = await apiService.createAdminAccount(finalData);
            if (signupResponse.id) {
                navigator('/login');
            } else {
                setErrorMsg('Service Rejection: Profile generation failed at the application layer.');
            }
        } catch (err) {
            setErrorMsg(err.message || 'Infrastructure Failure: Network channel disconnected.');
        } finally {
            setIsExecuting(false);
        }
    };

    return (
        <article className="management-signup">
            <div className="glass-panel signup-module">
                <header className="module-head">
                    <Logo size={65} />
                    <div className="privileged-label">MANAGEMENT AUTH</div>
                    <h1 className="brand-title">Eumelos.Core</h1>
                    <p className="brand-description">Initialize Privileged Account</p>
                </header>

                {errorMsg && <div className="feedback-toast danger">{errorMsg}</div>}

                <form onSubmit={processAdminCreation} className="creation-form">
                    <div className="field-unit">
                        <label>Officer Name</label>
                        <input 
                            type="text" 
                            name="name"
                            value={authPayload.name} 
                            onChange={handleFormUpdate} 
                            placeholder="Full Name..."
                            required 
                        />
                    </div>

                    <div className="field-group">
                        <div className="field-unit flex-1">
                            <label>Secure Mail</label>
                            <input 
                                type="email" 
                                name="email"
                                value={authPayload.email} 
                                onChange={handleFormUpdate} 
                                placeholder="official@eumelos.ai"
                                required 
                            />
                        </div>
                        
                        <div className="field-unit flex-1">
                            <label>Employee REF (4xxx)</label>
                            <input 
                                type="text" 
                                name="employeeId"
                                value={authPayload.employeeId} 
                                onChange={handleFormUpdate} 
                                placeholder="4000"
                                maxLength="4"
                                required 
                            />
                        </div>
                    </div>

                    <div className="field-group">
                        <div className="field-unit flex-1">
                            <label>Access Matrix</label>
                            <input 
                                type="password" 
                                name="password"
                                value={authPayload.password} 
                                onChange={handleFormUpdate} 
                                placeholder="New Key..."
                                required 
                            />
                            <div className={`entropy-indicator ${checkKeyEntropy(authPayload.password).toLowerCase()}`}>
                                Entropy: <span>{checkKeyEntropy(authPayload.password)}</span>
                            </div>
                        </div>

                        <div className="field-unit flex-1">
                            <label>Verify Matrix</label>
                            <input 
                                type="password" 
                                name="confirmKey"
                                value={authPayload.confirmKey} 
                                onChange={handleFormUpdate} 
                                placeholder="Re-enter..."
                                required 
                            />
                        </div>
                    </div>

                    <button type="submit" className="execution-trigger" disabled={isExecuting}>
                        {isExecuting ? 'Initializing...' : 'Authorize Creation'}
                    </button>
                </form>

                <footer className="module-foot">
                    <p>Requesting student access? <Link to="/register">Student Portal</Link></p>
                    <p>Identity established? <Link to="/login">Proceed to Login</Link></p>
                </footer>
            </div>
        </article>
    );
};

export default AdminSignup;
