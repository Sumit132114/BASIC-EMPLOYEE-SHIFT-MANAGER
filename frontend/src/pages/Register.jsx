import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'sonner';
import { Calendar } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/register', formData);
      toast.success('Registration successful. You can now login.');
      navigate('/login');
    } catch (error) {
       const errors = error.response?.data;
       if(errors) {
           if(errors.error) toast.error(errors.error);
           else {
               Object.values(errors).forEach(msg => toast.error(msg));
           }
       } else {
           toast.error('Registration failed.');
       }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="bg-primary text-white p-3 rounded-circle d-inline-block mb-3">
            <Calendar size={32} />
          </div>
          <h2 className="fw-bold">Create Account</h2>
          <p className="text-muted">Register as a new employee</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Full Name</label>
            <input type="text" className="form-control" name="fullName" value={formData.fullName} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Email address</label>
            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Phone Number</label>
            <input type="text" className="form-control" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
          </div>
          <div className="mb-4">
            <label className="form-label text-muted fw-semibold">Password</label>
            <input type="password" className="form-control" name="password" value={formData.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        
        <div className="text-center mt-4 pt-3 border-top">
          <p className="text-muted mb-0">
            Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-semibold">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
