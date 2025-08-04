import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import AddUserForm from './AddUserForm';
import AddStoreForm from './AddStoreForm';
import UserList from '../components/UserList';
import StoreList from '../components/StoreList';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const token = localStorage.getItem('token');
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  const fetchStats = async () => {
    const res = await axios.get('/admin/dashboard', authHeader);
    setStats(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get('/admin/users', authHeader);
    setUsers(res.data);
  };

  const fetchStores = async () => {
    const res = await axios.get('/admin/stores', authHeader);
    setStores(res.data);
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '40px auto',
        padding: '30px',
        fontFamily: 'Segoe UI, sans-serif',
        backgroundColor: '#f9f9f9',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
      }}
    >
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        🛠️ Admin Dashboard
      </h2>

      {/* Stats Section */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}
      >
        <StatCard icon="📊" label="Total Users" value={stats.totalUsers} color="#7b61ff" />
        <StatCard icon="🏪" label="Total Stores" value={stats.totalStores} color="#34c759" />
        <StatCard icon="⭐" label="Total Ratings" value={stats.totalRatings} color="#ffa534" />
      </div>

      {/* Add User Form */}
      <Section title="➕ Add New User">
        <AddUserForm onSuccess={fetchUsers} />
      </Section>

      {/* Add Store Form */}
      <Section title="🏪 Add New Store">
        <AddStoreForm onSuccess={fetchStores} />
      </Section>

      {/* User List */}
      <Section title="📋 User List">
        <UserList users={users} />
      </Section>

      {/* Store List */}
      <Section title="📋 Store List">
        <StoreList stores={stores} />
      </Section>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div
    style={{
      backgroundColor: color,
      color: '#fff',
      borderRadius: '10px',
      padding: '20px 30px',
      textAlign: 'center',
      minWidth: '160px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
      fontWeight: 'bold',
    }}
  >
    <div style={{ fontSize: '28px' }}>{icon}</div>
    <div style={{ fontSize: '14px', marginTop: '10px' }}>{label}</div>
    <div style={{ fontSize: '22px', marginTop: '5px' }}>{value || 0}</div>
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '50px' }}>
    <h3
      style={{
        marginBottom: '20px',
        borderBottom: '2px solid #eee',
        paddingBottom: '10px',
        color: '#333',
      }}
    >
      {title}
    </h3>
    {children}
  </div>
);

export default AdminDashboard;
