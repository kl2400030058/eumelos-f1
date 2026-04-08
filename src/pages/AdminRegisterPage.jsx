import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerAdmin } from '../api';
import Logo from '../components/Logo';
import './RegisterPage.css'; // Reusing standard registration styles

const AdminRegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeId: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const getPasswordStrength = (password) => {
    if (!password) return "";
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (getPasswordStrength(formData.password) === "Weak") {
      setError('Password is too weak. Must include uppercase, numbers, and special characters.');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!/^4\d{3}$/.test(formData.employeeId)) {
        setError('Employee ID must be a 4-digit code starting with 4 (e.g., 4001)');
        return;
    }

    setLoading(true);

    try {
      const adminData = {
        name: formData.name,
        email: formData.email,
        employeeId: formData.employeeId,
        password: formData.password
      };
      
      const result = await registerAdmin(adminData);
      if (result.id) {
        navigate('/login');
      } else {
        setError('Registration failed. Try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Failed to connect to server. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-panel register-card admin-variant">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <Logo size={60} />
        </div>
        <div className="admin-badge">ADMIN PORTAL</div>
        <h1 className="auth-title">Eumelos.AI</h1>
        <p className="auth-subtitle">Create Administrator Account</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Dr. Sarah Connor"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange} 
                placeholder="admin@eumelos.ai"
                required 
              />
            </div>
            
            <div className="form-group flex-1">
              <label>Employee ID (4xxx)</label>
              <input 
                type="text" 
                name="employeeId"
                value={formData.employeeId} 
                onChange={handleChange} 
                placeholder="4001"
                maxLength="4"
                required 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>Password</label>
              <input 
                type="password" 
                name="password"
                value={formData.password} 
                onChange={handleChange} 
                placeholder="Secure password"
                required 
              />
              <div className={`password-strength ${getPasswordStrength(formData.password).toLowerCase()}`}>
                Strength: <span>{getPasswordStrength(formData.password)}</span>
              </div>
            </div>

            <div className="form-group flex-1">
              <label>Confirm Password</label>
              <input 
                type="password" 
                name="confirmPassword"
                value={formData.confirmPassword} 
                onChange={handleChange} 
                placeholder="Confirm password"
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn-primary auth-submit admin-btn" disabled={loading}>
            {loading ? 'Generating Admin Profile...' : 'Complete Admin Signup'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Not an administrator? <Link to="/register">Student Signup</Link></p>
          <p>Already have an account? <Link to="/login">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default AdminRegisterPage;
