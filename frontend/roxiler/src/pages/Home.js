import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #74ebd5, #9face6)',
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
      }}
    >
      <h1 style={{ marginBottom: '40px', color: '#333' }}>Role-Based Store Review Portal</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        <button
          onClick={() => navigate('/login')}
          style={{
            padding: '12px 24px',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#7b61ff',
            color: '#fff',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background 0.3s',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#684ce3')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#7b61ff')}
        >
          Login
        </button>

        <button
          onClick={() => navigate('/signup')}
          style={{
            padding: '12px 24px',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#34c759',
            color: '#fff',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background 0.3s',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#28a745')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#34c759')}
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default Home;
