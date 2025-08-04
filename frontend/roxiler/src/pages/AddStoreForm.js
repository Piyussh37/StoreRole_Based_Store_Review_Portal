import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const AddStoreForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('success');
  const token = localStorage.getItem('token');

  const fetchOwners = async () => {
    try {
      const res = await axios.get('/admin/users?role=store_owner', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOwners(res.data);
    } catch (err) {
      setMsg('Failed to load store owners');
      setMsgType('error');
    }
  };

  useEffect(() => { fetchOwners(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await axios.post('/admin/stores', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMsg('✅ Store added successfully!');
      setMsgType('success');
      setForm({ name: '', email: '', address: '', owner_id: '' });
      onSuccess();
    } catch (err) {
      setMsg(err.response?.data?.message || '❌ Error adding store');
      setMsgType('error');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        maxWidth: '500px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#333' }}>Add New Store</h2>

      {msg && (
        <p
          style={{
            color: msgType === 'success' ? '#28a745' : '#ff4d4f',
            backgroundColor: msgType === 'success' ? '#e6f9ec' : '#ffeaea',
            padding: '10px',
            borderRadius: '6px',
            textAlign: 'center',
            marginBottom: '10px',
          }}
        >
          {msg}
        </p>
      )}

      <input
        name="name"
        placeholder="Store Name"
        value={form.name}
        onChange={handleChange}
        required
        style={inputStyle}
      />

      <input
        name="email"
        placeholder="Store Email"
        value={form.email}
        onChange={handleChange}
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
        name="owner_id"
        value={form.owner_id}
        onChange={handleChange}
        required
        style={{
          ...inputStyle,
          backgroundColor: '#f8f8f8',
        }}
      >
        <option value="">Select Store Owner</option>
        {owners.map(o => (
          <option key={o.id} value={o.id}>
            {o.name} ({o.email})
          </option>
        ))}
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
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = '#684ce3')}
        onMouseLeave={(e) => (e.target.style.backgroundColor = '#7b61ff')}
      >
        Add Store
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
  transition: 'border 0.3s',
};

export default AddStoreForm;
