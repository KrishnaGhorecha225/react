// // import { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';

// // function Register() {
// //   const [role, setRole] = useState('');
// //   const [form, setForm] = useState({});
// //   const navigate = useNavigate();

// //   const handleRoleChange = (e) => {
// //     setRole(e.target.value);
// //     setForm({});
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const users = JSON.parse(localStorage.getItem('users')) || [];
// //     if (users.some(u => u.email === form.email)) {
// //       alert('User already exists');
// //       return;
// //     }
// //     users.push({ ...form, role });
// //     localStorage.setItem('users', JSON.stringify(users));
// //     alert('Registered successfully');
// //     navigate('/login');
// //   };

// //   return (
// //     <div style={{ padding: '20px' }}>
// //       <h2>Register</h2>
// //       <select onChange={handleRoleChange}>
// //         <option value="">Select Role</option>
// //         <option value="business">Business</option>
// //         <option value="seller">Seller</option>
// //         <option value="admin">Admin</option> {/* Optional */}
// //       </select>

// //       <form onSubmit={handleSubmit}>
// //         {['email', 'password', 'confirmPassword'].map((field) => (
// //           <input
// //             key={field}
// //             type={field.includes('password') ? 'password' : 'text'}
// //             name={field}
// //             placeholder={field}
// //             onChange={handleChange}
// //             required
// //           />
// //         ))}

// //         {role === 'business' && (
// //           <>
// //             <input type="text" name="businessName" placeholder="Business Name" onChange={handleChange} required />
// //             <input type="text" name="address" placeholder="Business Address" onChange={handleChange} required />
// //             <input type="text" name="category" placeholder="Category" onChange={handleChange} required />
// //           </>
// //         )}

// //         <button type="submit">Register</button>
// //       </form>
// //     </div>
// //   );
// // }

// // export default Register;


// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Register() {
//   const [role, setRole] = useState('');
//   const [form, setForm] = useState({});
//   const navigate = useNavigate();

//   const handleRoleChange = (e) => {
//     setRole(e.target.value);
//     setForm({}); // reset form when role changes
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     if (users.some((u) => u.email === form.email)) {
//       alert('User already exists');
//       return;
//     }

//     users.push({ ...form, role });
//     localStorage.setItem('users', JSON.stringify(users));
//     alert('Registration successful!');
//     navigate('/login');
//   };

//   return (
//     <>
//       <Header />
//       <div className="container fade-in">
//         <h2 style={{ marginBottom: '20px' }}>Register</h2>

//         <form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
//           <select value={role} onChange={handleRoleChange} required>
//             <option value="">Select Role</option>
//             <option value="business">Business</option>
//             <option value="seller">Seller</option>
//             <option value="admin">Admin</option>
//           </select>

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email || ''}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password || ''}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={form.confirmPassword || ''}
//             onChange={handleChange}
//             required
//           />

//           {role === 'business' && (
//             <>
//               <input
//                 type="text"
//                 name="businessName"
//                 placeholder="Business Name"
//                 value={form.businessName || ''}
//                 onChange={handleChange}
//                 required
//               />
//               <input
//                 type="text"
//                 name="address"
//                 placeholder="Business Address"
//                 value={form.address || ''}
//                 onChange={handleChange}
//                 required
//               />
//               <input
//                 type="text"
//                 name="category"
//                 placeholder="Business Category"
//                 value={form.category || ''}
//                 onChange={handleChange}
//                 required
//               />
//             </>
//           )}

//           <button type="submit">Register</button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Register;

// in this working code
// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Register() {
//   const [role, setRole] = useState('');
//   const [form, setForm] = useState({});
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f8f9fa';
//   }, []);

//   const handleRoleChange = (e) => {
//     setRole(e.target.value);
//     setForm({});
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const users = JSON.parse(localStorage.getItem('users')) || [];

//     if (users.some((u) => u.email === form.email)) {
//       alert('User already exists');
//       return;
//     }

//     users.push({ ...form, role });
//     localStorage.setItem('users', JSON.stringify(users));
//     alert('Registration successful!');
//     navigate('/login');
//   };

//   const styles = {
//     wrapper: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '80vh',
//       width: '100vw',
//       padding: '20px',
//     },
//     form: {
//       backgroundColor: '#ffffff',
//       padding: '30px',
//       borderRadius: '10px',
//       boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
//       width: '100vw',
//       maxWidth: '500px',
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
//     select: {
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
//           <h2 style={styles.title}>Register</h2>

//           <select value={role} onChange={handleRoleChange} required style={styles.select}>
//             <option value="">Select Role</option>
//             <option value="business">Business</option>
//             <option value="seller">Seller</option>
//             <option value="admin">Admin</option>
//           </select>

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={form.confirmPassword || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />

//           {role === 'business' && (
//             <>
//               <input
//                 type="text"
//                 name="businessName"
//                 placeholder="Business Name"
//                 value={form.businessName || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <input
//                 type="text"
//                 name="address"
//                 placeholder="Business Address"
//                 value={form.address || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <input
//                 type="text"
//                 name="category"
//                 placeholder="Business Category"
//                 value={form.category || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//             </>
//           )}

//           <button type="submit" style={styles.button}>
//             Register
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Register;


// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../components/Header';

// function Register() {
//   const [role, setRole] = useState('');
//   const [form, setForm] = useState({});
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f8f9fa';
//   }, []);

//   const handleRoleChange = (e) => {
//     setRole(e.target.value);
//     setForm({});
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (form.password !== form.confirmPassword) {
//       alert('Passwords do not match');
//       return;
//     }

//     if (role === 'business') {
//       // Save to business list with "pending" status
//       const businesses = JSON.parse(localStorage.getItem('businesses')) || [];

//       if (businesses.some((u) => u.email === form.email)) {
//         alert('Business with this email already exists');
//         return;
//       }

//       const newBusiness = { ...form, role, status: 'pending' };
//       businesses.push(newBusiness);
//       localStorage.setItem('businesses', JSON.stringify(businesses));
//       alert('Registration submitted for approval. Please wait for admin approval.');
//       navigate('/login');

//     } else {
//       // Save regular users (admin/seller)
//       const users = JSON.parse(localStorage.getItem('users')) || [];

//       if (users.some((u) => u.email === form.email)) {
//         alert('User already exists');
//         return;
//       }

//       const newUser = { ...form, role };
//       users.push(newUser);
//       localStorage.setItem('users', JSON.stringify(users));
//       alert('Registration successful!');
//       navigate('/login');
//     }
//   };

//   const styles = {
//     wrapper: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       minHeight: '80vh',
//       width: '100vw',
//       padding: '20px',
//     },
//     form: {
//       backgroundColor: '#ffffff',
//       padding: '30px',
//       borderRadius: '10px',
//       boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
//       width: '100vw',
//       maxWidth: '500px',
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
//     select: {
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
//           <h2 style={styles.title}>Register</h2>

//           <select value={role} onChange={handleRoleChange} required style={styles.select}>
//             <option value="">Select Role</option>
//             <option value="business">Business</option>
//             <option value="seller">Seller</option>
//             <option value="admin">Admin</option>
//           </select>

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />
//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={form.confirmPassword || ''}
//             onChange={handleChange}
//             required
//             style={styles.input}
//           />

//           {role === 'business' && (
//             <>
//               <input
//                 type="text"
//                 name="businessName"
//                 placeholder="Business Name"
//                 value={form.businessName || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <input
//                 type="text"
//                 name="address"
//                 placeholder="Business Address"
//                 value={form.address || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//               <input
//                 type="text"
//                 name="category"
//                 placeholder="Business Category"
//                 value={form.category || ''}
//                 onChange={handleChange}
//                 required
//                 style={styles.input}
//               />
//             </>
//           )}

//           <button type="submit" style={styles.button}>
//             Register
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Register;


import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

function Register() {
  const [role, setRole] = useState('');
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.fontFamily = "'Segoe UI', sans-serif";
    document.body.style.backgroundColor = '#f8f9fa';
  }, []);

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setForm({});
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some((u) => u.email === form.email)) {
      alert('User with this email already exists');
      return;
    }

    const newUser = {
      ...form,
      role,
      status: role === 'business' ? 'pending' : 'accepted',
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    if (role === 'business') {
      alert('Registration submitted for approval. Please wait for admin approval.');
    } else {
      alert('Registration successful!');
    }

    navigate('/login');
  };

  const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      width: '100vw',
      padding: '20px',
    },
    form: {
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
      width: '100vw',
      maxWidth: '500px',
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
    select: {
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
          <h2 style={styles.title}>Register</h2>

          <select value={role} onChange={handleRoleChange} required style={styles.select}>
            <option value="">Select Role</option>
            <option value="business">Business</option>
            <option value="seller">Seller</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email || ''}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password || ''}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword || ''}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {role === 'business' && (
            <>
              <input
                type="text"
                name="businessName"
                placeholder="Business Name"
                value={form.businessName || ''}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                type="text"
                name="address"
                placeholder="Business Address"
                value={form.address || ''}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <input
                type="text"
                name="category"
                placeholder="Business Category"
                value={form.category || ''}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </>
          )}

          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>
      </div>
    </>
  );
}

export default Register;
