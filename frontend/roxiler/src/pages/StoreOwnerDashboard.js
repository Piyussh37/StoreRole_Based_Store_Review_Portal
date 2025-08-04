import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const StoreOwnerDashboard = () => {
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(null);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const fetchRatings = async () => {
    try {
      const res = await axios.get('/owner/ratings', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setRatings(res.data.ratings);
      setAverage(res.data.averageRating);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not fetch ratings');
    }
  };

  useEffect(() => {
    fetchRatings();
  }, []);

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '60px auto',
        padding: '40px',
        borderRadius: '12px',
        backgroundColor: '#fff',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        fontFamily: 'Segoe UI, sans-serif',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#2c3e50' }}>
        🏪 Store Owner Dashboard
      </h2>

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

      <p style={{
        fontSize: '18px',
        marginBottom: '30px',
        textAlign: 'center',
        backgroundColor: '#f4f6fb',
        padding: '10px 20px',
        borderRadius: '10px',
        fontWeight: '500',
        color: '#34495e'
      }}>
        ⭐ <strong>Average Store Rating:</strong> {average ?? 'No ratings yet'}
      </p>

      <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>🧑‍💻 Users Who Rated Your Store</h3>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>User Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Rating</th>
          </tr>
        </thead>
        <tbody>
          {ratings.length > 0 ? (
            ratings.map((r, idx) => (
              <tr key={idx} style={idx % 2 === 0 ? rowStyle : rowAltStyle}>
                <td style={tdStyle}>{r.userName}</td>
                <td style={tdStyle}>{r.userEmail}</td>
                <td style={tdStyle}>{r.rating}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '20px', fontStyle: 'italic' }}>
                No ratings submitted yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Styling objects
const tableStyle = {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: '0',
  border: '1px solid #e0e0e0',
  borderRadius: '10px',
  overflow: 'hidden',
  boxShadow: '0 0 10px rgba(0,0,0,0.05)'
};

const thStyle = {
  backgroundColor: '#6c5ce7',
  color: '#fff',
  padding: '12px',
  textAlign: 'left',
  fontWeight: '600',
};

const tdStyle = {
  padding: '12px',
  borderBottom: '1px solid #f0f0f0',
  color: '#34495e',
};

const rowStyle = {
  backgroundColor: '#f9f9f9',
};

const rowAltStyle = {
  backgroundColor: '#ffffff',
};

export default StoreOwnerDashboard;
