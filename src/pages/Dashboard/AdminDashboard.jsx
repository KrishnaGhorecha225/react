// // // src/pages/Dashboard/AdminDashboard.jsx
// // import React, { useEffect, useState } from 'react';
// // import Header from '../../components/Header';

// // function AdminDashboard() {
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const storedUser = JSON.parse(localStorage.getItem('user'));
// //     setUser(storedUser);
// //   }, []);

// //   return (
// //     <div>
// //       <Header />
// //       <div style={styles.container}>
// //         <h1>Welcome Admin 👑</h1>
// //         <p>This is the admin dashboard page.</p>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     padding: '40px',
// //     textAlign: 'center',
// //   },
// // };

// // export default AdminDashboard;

// // import { useEffect, useState } from 'react';
// // import Header from '../../components/Header';

// // function AdminDashboard() {
// //   const [pendingBusinesses, setPendingBusinesses] = useState([]);

// //   useEffect(() => {
// //     const users = JSON.parse(localStorage.getItem('users')) || [];
// //     const pending = users.filter(
// //       (user) => user.role === 'business' && user.status === 'pending'
// //     );
// //     setPendingBusinesses(pending);
// //   }, []);

// //   const handleStatusChange = (email, newStatus) => {
// //     const users = JSON.parse(localStorage.getItem('users')) || [];
// //     const updatedUsers = users.map((user) => {
// //       if (user.email === email) {
// //         return { ...user, status: newStatus };
// //       }
// //       return user;
// //     });

// //     localStorage.setItem('users', JSON.stringify(updatedUsers));

// //     const updatedPending = updatedUsers.filter(
// //       (user) => user.role === 'business' && user.status === 'pending'
// //     );
// //     setPendingBusinesses(updatedPending);
// //   };

// //   const styles = {
// //     page: {
// //       padding: '40px 20px',
// //       fontFamily: 'Segoe UI, sans-serif',
// //     },
// //     heading: {
// //       fontSize: '28px',
// //       marginBottom: '20px',
// //     },
// //     card: {
// //       backgroundColor: '#fff',
// //       padding: '20px',
// //       borderRadius: '10px',
// //       boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
// //       marginBottom: '15px',
// //     },
// //     name: {
// //       fontSize: '18px',
// //       fontWeight: '600',
// //     },
// //     email: {
// //       fontSize: '14px',
// //       color: '#777',
// //       marginBottom: '10px',
// //     },
// //     buttonGroup: {
// //       display: 'flex',
// //       gap: '10px',
// //     },
// //     button: {
// //       padding: '8px 16px',
// //       borderRadius: '6px',
// //       border: 'none',
// //       fontWeight: 'bold',
// //       cursor: 'pointer',
// //     },
// //     accept: {
// //       backgroundColor: '#4CAF50',
// //       color: 'white',
// //     },
// //     reject: {
// //       backgroundColor: '#f44336',
// //       color: 'white',
// //     },
// //   };

// //   return (
// //     <>
// //       <Header />
// //       <div style={styles.page}>
// //         <h2 style={styles.heading}>Pending Business Registrations</h2>
// //         {pendingBusinesses.length === 0 ? (
// //           <p>No pending registrations.</p>
// //         ) : (
// //           pendingBusinesses.map((user, index) => (
// //             <div key={index} style={styles.card}>
// //               <div style={styles.name}>{user.businessName}</div>
// //               <div style={styles.email}>{user.email}</div>
// //               <div style={styles.buttonGroup}>
// //                 <button
// //                   style={{ ...styles.button, ...styles.accept }}
// //                   onClick={() => handleStatusChange(user.email, 'accepted')}
// //                 >
// //                   Accept
// //                 </button>
// //                 <button
// //                   style={{ ...styles.button, ...styles.reject }}
// //                   onClick={() => handleStatusChange(user.email, 'rejected')}
// //                 >
// //                   Reject
// //                 </button>
// //               </div>
// //             </div>
// //           ))
// //         )}
// //       </div>
// //     </>
// //   );
// // }

// // export default AdminDashboard;
// import { useEffect, useState } from 'react';
// import Header from '../../components/Header';

// function AdminDashboard() {
//   const [businessUsers, setBusinessUsers] = useState([]);

//   useEffect(() => {
//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const businessAccounts = users.filter((user) => user.role === 'business');
//     setBusinessUsers(businessAccounts);
//   }, []);

//   const handleStatusChange = (email, newStatus) => {
//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const updatedUsers = users.map((user) => {
//       if (user.email === email) {
//         return { ...user, status: newStatus };
//       }
//       return user;
//     });

//     localStorage.setItem('users', JSON.stringify(updatedUsers));
//     const businessAccounts = updatedUsers.filter((user) => user.role === 'business');
//     setBusinessUsers(businessAccounts);
//   };

//   const styles = {
//     page: {
//       padding: '40px 20px',
//       fontFamily: 'Segoe UI, sans-serif',
//     },
//     heading: {
//       fontSize: '28px',
//       marginBottom: '20px',
//     },
//     card: {
//       backgroundColor: '#fff',
//       padding: '20px',
//       borderRadius: '10px',
//       boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//       marginBottom: '15px',
//     },
//     name: {
//       fontSize: '18px',
//       fontWeight: '600',
//     },
//     email: {
//       fontSize: '14px',
//       color: '#777',
//       marginBottom: '5px',
//     },
//     status: {
//       marginBottom: '10px',
//     },
//     buttonGroup: {
//       display: 'flex',
//       gap: '10px',
//     },
//     button: {
//       padding: '8px 16px',
//       borderRadius: '6px',
//       border: 'none',
//       fontWeight: 'bold',
//       cursor: 'pointer',
//     },
//     accept: {
//       backgroundColor: '#4CAF50',
//       color: 'white',
//     },
//     reject: {
//       backgroundColor: '#f44336',
//       color: 'white',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.page}>
//         <h2 style={styles.heading}>All Business Users</h2>
//         {businessUsers.length === 0 ? (
//           <p>No registered businesses yet.</p>
//         ) : (
//           businessUsers.map((user, index) => (
//             <div key={index} style={styles.card}>
//               <div style={styles.name}>{user.businessName}</div>
//               <div style={styles.email}>{user.email}</div>
//               <div style={styles.status}>Status: <strong>{user.status}</strong></div>
//               {user.status === 'pending' && (
//                 <div style={styles.buttonGroup}>
//                   <button
//                     style={{ ...styles.button, ...styles.accept }}
//                     onClick={() => handleStatusChange(user.email, 'accepted')}
//                   >
//                     Accept
//                   </button>
//                   <button
//                     style={{ ...styles.button, ...styles.reject }}
//                     onClick={() => handleStatusChange(user.email, 'rejected')}
//                   >
//                     Reject
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))
//         )}
//       </div>
//     </>
//   );
// }

// export default AdminDashboard;
//in this code is proper working ...

// import { useEffect, useState } from 'react';
// import Header from '../../components/Header';

// function AdminDashboard() {
//   const [businesses, setBusinesses] = useState([]);

//   useEffect(() => {
//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const businessUsers = users.filter((u) => u.role === 'business');
//     setBusinesses(businessUsers);
//   }, []);

//   const updateStatus = (email, newStatus) => {
//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const updatedUsers = users.map((user) =>
//       user.email === email ? { ...user, status: newStatus } : user
//     );
//     localStorage.setItem('users', JSON.stringify(updatedUsers));
//     setBusinesses(updatedUsers.filter((u) => u.role === 'business'));
//   };

//   const styles = {
//     container: {
//       padding: '30px',
//       maxWidth: '900px',
//       margin: 'auto',
//     },
//     title: {
//       fontSize: '28px',
//       marginBottom: '20px',
//       textAlign: 'center',
//     },
//     card: {
//       background: '#fff',
//       padding: '20px',
//       marginBottom: '15px',
//       borderRadius: '8px',
//       boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//     },
//     button: {
//       padding: '8px 16px',
//       marginRight: '10px',
//       border: 'none',
//       borderRadius: '5px',
//       fontWeight: 'bold',
//       cursor: 'pointer',
//     },
//     accept: {
//       backgroundColor: '#28a745',
//       color: '#fff',
//     },
//     reject: {
//       backgroundColor: '#dc3545',
//       color: '#fff',
//     },
//     statusText: {
//       marginTop: '10px',
//       fontWeight: 'bold',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.container}>
//         <h2 style={styles.title}>Admin Dashboard</h2>

//         {businesses.length === 0 ? (
//           <p>No business users found.</p>
//         ) : (
//           businesses.map((business, index) => (
//             <div key={index} style={styles.card}>
//               <p><strong>Name:</strong> {business.fullName || 'N/A'}</p>
//               <p><strong>Email:</strong> {business.email}</p>
//               <p><strong>Business Name:</strong> {business.businessName || 'N/A'}</p>

//               <div>
//                 <button
//                   style={{ ...styles.button, ...styles.accept }}
//                   onClick={() => updateStatus(business.email, 'accepted')}
//                   disabled={business.status === 'accepted'}
//                 >
//                   Accept
//                 </button>
//                 <button
//                   style={{ ...styles.button, ...styles.reject }}
//                   onClick={() => updateStatus(business.email, 'rejected')}
//                   disabled={business.status === 'rejected'}
//                 >
//                   Reject
//                 </button>
//               </div>

//               <div style={styles.statusText}>
//                 Current Status: {business.status || 'Pending'}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from 'react';
import Header from '../../components/Header';

function AdminDashboard() {
  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const businessUsers = users.filter((u) => u.role === 'business');
    setBusinesses(businessUsers);
  }, []);

  const updateStatus = (email, newStatus, rejectionReason = '') => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = users.map((user) =>
      user.email === email
        ? { ...user, status: newStatus, rejectionReason: newStatus === 'rejected' ? rejectionReason : '' }
        : user
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setBusinesses(updatedUsers.filter((u) => u.role === 'business'));
  };

  const handleReject = (email) => {
    const reason = prompt("Please enter the reason for rejection:");
    if (reason && reason.trim() !== '') {
      updateStatus(email, 'rejected', reason.trim());
    } else {
      alert("Rejection reason is required.");
    }
  };

  const styles = {
    container: {
      padding: '30px',
      maxWidth: '900px',
      margin: 'auto',
    },
    title: {
      fontSize: '28px',
      marginBottom: '20px',
      textAlign: 'center',
    },
    card: {
      background: '#fff',
      padding: '20px',
      marginBottom: '15px',
      borderRadius: '8px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    },
    button: {
      padding: '8px 16px',
      marginRight: '10px',
      border: 'none',
      borderRadius: '5px',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
    accept: {
      backgroundColor: '#28a745',
      color: '#fff',
    },
    reject: {
      backgroundColor: '#dc3545',
      color: '#fff',
    },
    statusText: {
      marginTop: '10px',
      fontWeight: 'bold',
    },
    reasonText: {
      color: 'red',
      marginTop: '5px',
      fontStyle: 'italic',
    },
  };

  return (
    <>
      <Header />
      <div style={styles.container}>
        <h2 style={styles.title}>Admin Dashboard</h2>

        {businesses.length === 0 ? (
          <p>No business users found.</p>
        ) : (
          businesses.map((business, index) => (
            <div key={index} style={styles.card}>
              <p><strong>Name:</strong> {business.fullName || 'N/A'}</p>
              <p><strong>Email:</strong> {business.email}</p>
              <p><strong>Business Name:</strong> {business.businessName || 'N/A'}</p>

              <div>
                <button
                  style={{ ...styles.button, ...styles.accept }}
                  onClick={() => updateStatus(business.email, 'accepted')}
                  disabled={business.status === 'accepted'}
                >
                  Accept
                </button>
                <button
                  style={{ ...styles.button, ...styles.reject }}
                  onClick={() => handleReject(business.email)}
                  disabled={business.status === 'rejected'}
                >
                  Reject
                </button>
              </div>

              <div style={styles.statusText}>
                Current Status: {business.status || 'Pending'}
              </div>

              {business.status === 'rejected' && business.rejectionReason && (
                <div style={styles.reasonText}>
                  Rejection Reason: {business.rejectionReason}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default AdminDashboard;

