import { useState } from 'react';
import { authAPI } from '../services/api';
import './Auth.css';

const Register = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'factory-manager',
    password: '',
    confirmPassword: '',
    companyName: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setLoading(true);
    try {
      await authAPI.register(formData);
      alert('Registration successful! Please login.');
      onNavigate('login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <div className="auth-header">
          <h1>🔋 KRINIX</h1>
          <h2>Create Account</h2>
          <p>Join the Krinix battery network</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                placeholder="+92 3XX XXXXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Role *</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              required
            >
              <option value="factory-manager">Factory Manager</option>
              <option value="shopkeeper">Shopkeeper</option>
              <option value="installer">Installer</option>
              <option value="end-consumer">End Consumer</option>
            </select>
          </div>

          {formData.role !== 'end-consumer' && (
            <>
              <div className="form-group">
                <label>Company/Shop Name *</label>
                <input
                  type="text"
                  placeholder="Enter company or shop name"
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Business Address *</label>
                <textarea
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  rows="3"
                  required
                />
              </div>
            </>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                placeholder="Create password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                minLength="6"
              />
            </div>

            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required
                minLength="6"
              />
            </div>
          </div>

          <label className="terms-checkbox">
            <input type="checkbox" required />
            <span>I agree to the Terms & Conditions and Privacy Policy</span>
          </label>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-switch">
          <p>Already have an account? <button onClick={() => onNavigate('login')}>Login</button></p>
        </div>

        <button className="back-home" onClick={() => onNavigate('home')}>← Back to Home</button>
      </div>
    </div>
  );
};

export default Register;
