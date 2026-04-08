import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStudent } from '../api';
import Logo from '../components/Logo';
import './RegisterPage.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollno: '',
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

  const isAllowedEmail = (email) => {
    return email.endsWith("@gmail.com") || email.endsWith("@kluniversity.in") || email.endsWith("@eumelos.ai");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAllowedEmail(formData.email)) {
      setError('Only @gmail.com, @kluniversity.in, and @eumelos.ai emails are allowed');
      return;
    }

    if (getPasswordStrength(formData.password) === "Weak") {
      setError('Password is too weak. Must include uppercase, numbers, and special characters.');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const studentData = {
        name: formData.name,
        email: formData.email,
        rollno: formData.rollno,
        password: formData.password
      };
      
      const result = await registerStudent(studentData);
      if (result.id) {
        navigate('/login');
      } else {
        setError('Registration failed. Try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to connect to server. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-panel register-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <Logo size={60} />
        </div>
        <h1 className="auth-title">Eumelos.AI</h1>
        <p className="auth-subtitle">Create your academic profile</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleRegister} className="auth-form split-form">
          <div className="form-row">
            <div className="form-group flex-1">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name} 
                onChange={handleChange} 
                placeholder="John Doe"
                required 
              />
            </div>
            
            <div className="form-group flex-1">
              <label>Roll Number</label>
              <input 
                type="text" 
                name="rollno"
                value={formData.rollno} 
                onChange={handleChange} 
                placeholder="CS123456"
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email} 
              onChange={handleChange} 
              placeholder="student@university.edu"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>Password</label>
              <input 
                type="password" 
                name="password"
                value={formData.password} 
                onChange={handleChange} 
                placeholder="Create password"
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

          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register Now'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
