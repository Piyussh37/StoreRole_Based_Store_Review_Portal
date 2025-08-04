import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  const fetchStores = async (search = '') => {
    try {
      const res = await axios.get(`/user/stores?name=${search}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStores(res.data);
    } catch (err) {
      setMessage('❌ Failed to load stores.');
    }
  };

  const handleRating = async (storeId, rating, isUpdate = false) => {
    try {
      const url = `/user/rate/${storeId}`;
      const method = isUpdate ? 'put' : 'post';

      await axios[method](url, { rating }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchStores(query);
      setMessage('✅ Rating submitted successfully');
    } catch (err) {
      setMessage(err.response?.data?.message || '❌ Rating error');
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>🧑‍💻 User Dashboard</h2>

      <input
        type="text"
        placeholder="🔍 Search stores by name..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          fetchStores(e.target.value);
        }}
        style={searchInputStyle}
      />

      {message && (
        <p style={{
          textAlign: 'center',
          margin: '15px 0',
          padding: '10px',
          borderRadius: '8px',
          backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da',
          color: message.includes('✅') ? '#155724' : '#721c24',
          fontWeight: 'bold'
        }}>
          {message}
        </p>
      )}

      <ul style={listStyle}>
        {stores.map(store => (
          <li key={store.id} style={cardStyle}>
            <h4 style={cardTitle}>{store.name}</h4>
            <p style={cardText}>{store.address}</p>
            <p style={cardText}>⭐ Average Rating: {store.averageRating ?? 'N/A'}</p>
            <p style={cardText}>📝 Your Rating: {store.yourRating || 'Not rated yet'}</p>

            <select
              value={store.yourRating || ''}
              onChange={(e) =>
                handleRating(store.id, Number(e.target.value), !!store.yourRating)
              }
              style={selectStyle}
            >
              <option value="">Rate</option>
              {[1, 2, 3, 4, 5].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;

// 🎨 Inline Style Objects
const containerStyle = {
  maxWidth: '800px',
  margin: '50px auto',
  padding: '30px',
  fontFamily: 'Segoe UI, sans-serif',
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
};

const headingStyle = {
  textAlign: 'center',
  color: '#2c3e50',
  marginBottom: '30px',
};

const searchInputStyle = {
  width: '100%',
  padding: '12px 16px',
  fontSize: '16px',
  marginBottom: '25px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  outline: 'none',
  transition: '0.3s',
};

const listStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
};

const cardStyle = {
  backgroundColor: '#f9f9f9',
  marginBottom: '20px',
  padding: '20px',
  borderRadius: '10px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
};

const cardTitle = {
  marginBottom: '10px',
  color: '#34495e',
};

const cardText = {
  margin: '4px 0',
  color: '#555',
};

const selectStyle = {
  padding: '8px 12px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  cursor: 'pointer',
  marginTop: '10px',
  backgroundColor: '#ffffff',
};

