// // import { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';

// // function Login() {
// //   const [form, setForm] = useState({ email: '', password: '' });
// //   const navigate = useNavigate();

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const users = JSON.parse(localStorage.getItem('users')) || [];

// //     const matchedUser = users.find(
// //       (u) => u.email === form.email && u.password === form.password
// //     );

// //     if (!matchedUser) {
// //       alert('Invalid credentials');
// //       return;
// //     }

// //     // Save logged-in user to localStorage
// //     localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

// //     // Navigate based on role
// //     if (matchedUser.role === 'business') {
// //       navigate('/business-dashboard');
// //     } else if (matchedUser.role === 'seller') {
// //       navigate('/seller-dashboard');
// //     } else {
// //       alert('Role not recognized');
// //     }
// //   };

// //   return (
// //     <div style={{ padding: '20px' }}>
// //       <h2>Login</h2>
// //       <form onSubmit={handleSubmit}>
// //         <input
// //           name="email"
// //           type="email"
// //           placeholder="Email"
// //           onChange={handleChange}
// //           required
// //         />
// //         <input
// //           name="password"
// //           type="password"
// //           placeholder="Password"
// //           onChange={handleChange}
// //           required
// //         />
// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // }

// // export default Login;


// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Login() {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const users = JSON.parse(localStorage.getItem('users')) || [];

//     const matchedUser = users.find(
//       (u) => u.email === form.email && u.password === form.password
//     );

//     if (!matchedUser) {
//       alert('Invalid credentials');
//       return;
//     }

//     localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

//     if (matchedUser.role === 'business') {
//       navigate('/business-dashboard');
//     } else if (matchedUser.role === 'seller') {
//       navigate('/seller-dashboard');
//     } else {
//       alert('Invalid role');
//     }
//   };

//   return (
//     <>
//       <Header />
//       <div className="container fade-in">
//         <h2>Login</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             name="email"
//             type="email"
//             placeholder="Email"
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             onChange={handleChange}
//             required
//           />
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;


// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Login() {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const matchedUser = users.find(
//       (u) => u.email === form.email && u.password === form.password
//     );

//     if (!matchedUser) {
//       alert('Invalid credentials');
//       return;
//     }

//     localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

//     if (matchedUser.role === 'business') {
//       navigate('/business-dashboard');
//     } else if (matchedUser.role === 'seller') {
//       navigate('/seller-dashboard');
//     } else {
//       alert('Invalid role');
//     }
//   };

//   return (
//     <>
//       <Header />
//       <div className="container fade-in">
//         <h2 style={{ marginBottom: '20px' }}>Login</h2>

//         <form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
//           <input
//             name="email"
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//           />
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;

//working code
// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Login() {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f8f9fa';
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const matchedUser = users.find(
//       (u) => u.email === form.email && u.password === form.password
//     );

//     if (!matchedUser) {
//       alert('Invalid credentials');
//       return;
//     }

//     localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

//     if (matchedUser.role === 'business') {
//       navigate('/business-dashboard');
//     } else if (matchedUser.role === 'seller') {
//       navigate('/seller-dashboard');
//     }
//     else if (matchedUser.role === 'admin') {
//       navigate('/admin-dashboard');
//     } else {
//       alert('Invalid role');
//     }
//   };

//   const styles = {
//     wrapper: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       width: '100vw ',
//       padding: '0px',
//     },
//     form: {
//       backgroundColor: '#ffffff',
//       padding: '30px',
//       borderRadius: '10px',
//       justifyContent: 'center',
//       boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
//       minHeight: '300px',
//       width: '100%',
//       maxWidth: '400px',
//       display: 'flex',
//       flexDirection: 'column',
//     },
//     title: {
//       marginBottom: '20px',
//       textAlign: 'center',
//       color: '#333',
//     },
//     input: {
//       marginBottom: '15px',
//       padding: '12px',
//       border: '1px solid #ccc',
//       borderRadius: '6px',
//       fontSize: '15px',
//     },
//     button: {
//       padding: '12px',
//       backgroundColor: '#4e8cff',
//       color: 'white',
//       border: 'none',
//       borderRadius: '6px',
//       fontWeight: 'bold',
//       fontSize: '16px',
//       cursor: 'pointer',
//       transition: 'background-color 0.2s ease',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.wrapper}>
//         <form style={styles.form} onSubmit={handleSubmit}>
//           <h2 style={styles.title}>Login</h2>
//           <input
//             name="email"
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <button type="submit" style={styles.button}>
//             Login
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;

// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Login() {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f8f9fa';
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const matchedUser = users.find(
//       (u) => u.email === form.email && u.password === form.password
//     );

//     if (!matchedUser) {
//       alert('Invalid credentials');
//       return;
//     }

//     // Check approval for business user
//     if (matchedUser.role === 'business' && matchedUser.status !== 'approved') {
//       alert('Your business registration is pending approval.');
//       return;
//     }

//     // Save to localStorage
//     localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

//     // Navigate by role
//     if (matchedUser.role === 'business') {
//       if (matchedUser.status === 'approved') {
//         navigate('/business-dashboard');
//       }
//       navigate('/business-dashboard');
//     } else if (matchedUser.role === 'seller') {
//       navigate('/seller-dashboard');
//     } else if (matchedUser.role === 'admin') {
//       navigate('/admin-dashboard');
//     } else {
//       alert('Invalid role');
//     }
//   };

//   const styles = {
//     wrapper: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '100vh',
//       width: '100vw',
//       padding: '0px',
//     },
//     form: {
//       backgroundColor: '#ffffff',
//       padding: '30px',
//       borderRadius: '10px',
//       justifyContent: 'center',
//       boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
//       minHeight: '300px',
//       width: '100%',
//       maxWidth: '400px',
//       display: 'flex',
//       flexDirection: 'column',
//     },
//     title: {
//       marginBottom: '20px',
//       textAlign: 'center',
//       color: '#333',
//     },
//     input: {
//       marginBottom: '15px',
//       padding: '12px',
//       border: '1px solid #ccc',
//       borderRadius: '6px',
//       fontSize: '15px',
//     },
//     button: {
//       padding: '12px',
//       backgroundColor: '#4e8cff',
//       color: 'white',
//       border: 'none',
//       borderRadius: '6px',
//       fontWeight: 'bold',
//       fontSize: '16px',
//       cursor: 'pointer',
//       transition: 'background-color 0.2s ease',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.wrapper}>
//         <form style={styles.form} onSubmit={handleSubmit}>
//           <h2 style={styles.title}>Login</h2>
//           <input
//             name="email"
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <button type="submit" style={styles.button}>
//             Login
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.fontFamily = "'Segoe UI', sans-serif";
    document.body.style.backgroundColor = '#f8f9fa';
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Filter all users matching email + password
    const matchedUsers = users.filter(
      (u) => u.email === form.email && u.password === form.password
    );

    if (matchedUsers.length === 0) {
      alert('Invalid credentials');
      return;
    }

    // Try to get the 'accepted' one if duplicates exist
    const matchedUser =
      matchedUsers.find((u) => u.status === 'accepted') || matchedUsers[0];

    if (matchedUser.role === 'business') {
      if (matchedUser.status !== 'accepted') {
        alert('Your business registration is pending approval.');
        return;
      }
    }

    // Save to localStorage
    localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

    // Role-based navigation
    switch (matchedUser.role) {
      case 'business':
        navigate('/business-dashboard');
        break;
      case 'seller':
        navigate('/seller-dashboard');
        break;
      case 'admin':
        navigate('/admin-dashboard');
        break;
      default:
        alert('Invalid role');
    }
  };

  const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      width: '100vw',
      padding: '0px',
    },
    form: {
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '10px',
      justifyContent: 'center',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
      minHeight: '300px',
      width: '100%',
      maxWidth: '400px',
      display: 'flex',
      flexDirection: 'column',
    },
    title: {
      marginBottom: '20px',
      textAlign: 'center',
      color: '#333',
    },
    input: {
      marginBottom: '15px',
      padding: '12px',
      border: '1px solid #ccc',
      borderRadius: '6px',
      fontSize: '15px',
    },
    button: {
      padding: '12px',
      backgroundColor: '#4e8cff',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontWeight: 'bold',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease',
    },
  };

  return (
    <>
      <Header />
      <div style={styles.wrapper}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.title}>Login</h2>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;
