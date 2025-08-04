import { useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    role: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    const { name, email, password, address, role } = form;

    if (name.length < 20 || name.length > 60) {
      setError('Name must be between 20 and 60 characters.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email address.');
      return false;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/;
    if (!passwordRegex.test(password)) {
      setError('Password must be 8–16 characters, with at least one uppercase and one special character.');
      return false;
    }

    if (address.length > 400) {
      setError('Address cannot exceed 400 characters.');
      return false;
    }

    if (!role) {
      setError('Please select a role.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;

    try {
      await axios.post('/auth/signup', form);
      setSuccess('✅ Signup successful! Redirecting...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || '❌ Signup failed');
    }
  };

  return (
    <div
      style={{
        maxWidth: '450px',
        margin: '60px auto',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        backgroundColor: '#fff',
        fontFamily: 'Segoe UI, sans-serif'
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>📝 User Signup</h2>

      {error && (
        <p style={{
          color: '#d93025',
          backgroundColor: '#ffeaea',
          padding: '10px',
          borderRadius: '8px',
          marginBottom: '15px',
          textAlign: 'center',
          fontWeight: '500'
        }}>
          {error}
        </p>
      )}

      {success && (
        <p style={{
          color: '#1a7f37',
          backgroundColor: '#e6ffed',
          padding: '10px',
          borderRadius: '8px',
          marginBottom: '15px',
          textAlign: 'center',
          fontWeight: '500'
        }}>
          {success}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
          style={{
            ...inputStyle,
            backgroundColor: '#f9f9f9',
            cursor: 'pointer'
          }}
        >
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="store_owner">Store Owner</option>
        </select>

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#4e49d4')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#6c5ce7')}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '15px',
  outline: 'none',
  transition: 'border 0.3s ease',
};

const buttonStyle = {
  padding: '12px',
  borderRadius: '8px',
  backgroundColor: '#6c5ce7',
  color: '#fff',
  border: 'none',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
};

export default Signup;
