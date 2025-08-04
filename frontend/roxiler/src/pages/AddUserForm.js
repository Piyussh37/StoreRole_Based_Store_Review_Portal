import React, { useState } from 'react';
import axios from '../api/axios';

const AddUserForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: '', email: '', password: '', address: '', role: 'user'
  });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setMsg('');
  };

  const validateAdminUserForm = ({ name, email, password, address, role }) => {
    if (name.length < 20 || name.length > 60) {
      return 'Name must be between 20 and 60 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Invalid email format.';
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/;
    if (!passwordRegex.test(password)) {
      return 'Password must be 8–16 characters, include 1 uppercase & 1 special character.';
    }

    if (address.length > 400) {
      return 'Address cannot exceed 400 characters.';
    }

    if (!['user', 'admin', 'store_owner'].includes(role)) {
      return 'Invalid role selected.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    const validationError = validateAdminUserForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await axios.post('/admin/users', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMsg('✅ User added successfully!');
      setForm({ name: '', email: '', password: '', address: '', role: 'user' });
      onSuccess && onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || '❌ Error adding user');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: '500px',
        margin: '40px auto',
        padding: '30px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        fontFamily: 'Segoe UI, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
      }}
    >
      <h2 style={{ textAlign: 'center', color: '#333' }}>Add New User</h2>

      {error && (
        <p style={{
          color: '#ff4d4f',
          backgroundColor: '#ffeaea',
          padding: '10px',
          borderRadius: '6px',
          textAlign: 'center'
        }}>{error}</p>
      )}

      {msg && (
        <p style={{
          color: '#28a745',
          backgroundColor: '#e6f9ec',
          padding: '10px',
          borderRadius: '6px',
          textAlign: 'center'
        }}>{msg}</p>
      )}

      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <input
        name="email"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <input
        name="password"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        style={{
          ...inputStyle,
          backgroundColor: '#f8f8f8',
          cursor: 'pointer'
        }}
      >
        <option value="user">Normal User</option>
        <option value="admin">Admin</option>
        <option value="store_owner">Store Owner</option>
      </select>

      <button
        type="submit"
        style={{
          backgroundColor: '#7b61ff',
          color: '#fff',
          padding: '12px',
          fontSize: '16px',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = '#684ce3')}
        onMouseLeave={(e) => (e.target.style.backgroundColor = '#7b61ff')}
      >
        Add User
      </button>
    </form>
  );
};

const inputStyle = {
  padding: '12px 14px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '15px',
  outline: 'none',
  transition: 'border 0.3s ease-in-out',
};

export default AddUserForm;
