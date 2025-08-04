import React from 'react';

const UserList = ({ users }) => (
  <div style={wrapperStyle}>
    <h3 style={headingStyle}>👥 Registered Users</h3>
    <table style={tableStyle}>
      <thead>
        <tr style={theadRowStyle}>
          <th style={thTdStyle}>Name</th>
          <th style={thTdStyle}>Email</th>
          <th style={thTdStyle}>Address</th>
          <th style={thTdStyle}>Role</th>
        </tr>
      </thead>
      <tbody>
        {users.length > 0 ? (
          users.map((u) => (
            <tr key={u.id} style={tbodyRowStyle}>
              <td style={thTdStyle}>{u.name}</td>
              <td style={thTdStyle}>{u.email}</td>
              <td style={thTdStyle}>{u.address}</td>
              <td style={{ ...thTdStyle, textTransform: 'capitalize', fontWeight: 'bold' }}>
                {u.role}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" style={emptyStyle}>No users available.</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default UserList;

// 🎨 Inline CSS styles
const wrapperStyle = {
  marginTop: '30px',
  overflowX: 'auto',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  backgroundColor: '#fff',
  padding: '20px',
};

const headingStyle = {
  marginBottom: '15px',
  color: '#2c3e50',
  fontSize: '20px',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

const theadRowStyle = {
  backgroundColor: '#34495e',
  color: '#ecf0f1',
};

const tbodyRowStyle = {
  backgroundColor: '#f9f9f9',
  transition: 'background-color 0.3s',
  cursor: 'pointer',
};
const thTdStyle = {
  padding: '12px 16px',
  textAlign: 'left',
  borderBottom: '1px solid #ddd',
};

const emptyStyle = {
  textAlign: 'center',
  padding: '20px',
  color: '#888',
  fontStyle: 'italic',
};
