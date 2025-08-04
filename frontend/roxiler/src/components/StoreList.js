// const StoreList = ({ stores }) => (
//   <table border="1">
//     <thead>
//       <tr>
//         <th>Name</th><th>Address</th><th>Email</th><th>Owner</th><th>Avg Rating</th>
//       </tr>
//     </thead>
//     <tbody>
//       {stores.map(s => (
//         <tr key={s.id}>
//           <td>{s.name}</td><td>{s.address}</td><td>{s.email}</td>
//           <td>{s.owner} ({s.ownerEmail})</td>
//           <td>{s.averageRating}</td>
//         </tr>
//       ))}
//     </tbody>
//   </table>
// );

// export default StoreList;



import React from 'react';

const StoreList = ({ stores }) => (
  <div style={wrapperStyle}>
    <h3 style={headingStyle}>🏬 Registered Stores</h3>
    <table style={tableStyle}>
      <thead>
        <tr style={theadRowStyle}>
          <th style={thTdStyle}>Name</th>
          <th style={thTdStyle}>Address</th>
          <th style={thTdStyle}>Email</th>
          <th style={thTdStyle}>Owner</th>
          <th style={thTdStyle}>Avg Rating</th>
        </tr>
      </thead>
      <tbody>
        {stores.length > 0 ? (
          stores.map((s) => (
            <tr key={s.id} style={tbodyRowStyle}>
              <td style={thTdStyle}>{s.name}</td>
              <td style={thTdStyle}>{s.address}</td>
              <td style={thTdStyle}>{s.email}</td>
              <td style={thTdStyle}>
                {s.owner} <span style={{ color: '#888' }}>({s.ownerEmail})</span>
              </td>
              <td style={thTdStyle}>
                {typeof s.averageRating === 'number' ? s.averageRating.toFixed(1) : 'N/A'}
              </td>

            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" style={emptyStyle}>No stores available.</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default StoreList;

// 🎨 Style objects
const wrapperStyle = {
  marginTop: '30px',
  overflowX: 'auto',
  borderRadius: '10px',
  boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
  backgroundColor: '#fff',
  padding: '20px',
};

const headingStyle = {
  fontSize: '20px',
  marginBottom: '20px',
  color: '#2c3e50',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

const theadRowStyle = {
  backgroundColor: '#2d3436',
  color: '#ecf0f1',
};

const tbodyRowStyle = {
  backgroundColor: '#fdfdfd',
  transition: 'background-color 0.3s ease',
  cursor: 'default',
};

const thTdStyle = {
  padding: '14px 18px',
  borderBottom: '1px solid #ccc',
  textAlign: 'left',
  fontSize: '15px',
};

const emptyStyle = {
  padding: '20px',
  textAlign: 'center',
  fontStyle: 'italic',
  color: '#888',
};
