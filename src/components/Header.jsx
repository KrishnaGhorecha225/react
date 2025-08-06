// // import { Link, useNavigate } from 'react-router-dom';

// // function Header() {
// //   const navigate = useNavigate();
// //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// //   const handleLogout = () => {
// //     localStorage.removeItem('loggedInUser');
// //     navigate('/login');
// //   };

// //   return (
// //     <header className="header">
// //       <div className="logo">SheMarket 🚀</div>

// //       <nav className="nav-links">
// //         {user?.role === 'business' && (
// //           <>
// //             <Link to="/business-dashboard">Dashboard</Link>
// //             <button onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {user?.role === 'seller' && (
// //           <>
// //             <Link to="/seller-dashboard">Products</Link>
// //             <button onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {!user && (
// //           <>
// //             <Link to="/">Home</Link>
// //             <Link to="/register">Register</Link>
// //             <Link to="/login">Login</Link>
// //           </>
// //         )}
// //       </nav>
// //     </header>
// //   );
// // }

// // export default Header;

// // import { Link, useNavigate } from 'react-router-dom';

// // function Header() {
// //   const navigate = useNavigate();
// //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// //   const handleLogout = () => {
// //     localStorage.removeItem('loggedInUser');
// //     navigate('/login');
// //   };

// //   return (
// //     <header className="header">
// //       <div className="logo">SheMarket 🚀</div>

// //       <nav className="nav-links">
// //         {user?.role === 'business' && (
// //           <>
// //             <Link to="/business-dashboard">Dashboard</Link>
// //             <button onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {user?.role === 'seller' && (
// //           <>
// //             <Link to="/seller-dashboard">Products</Link>
// //             <button onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {!user && (
// //           <>
// //             <Link to="/">Home</Link>
// //             <Link to="/register">Register</Link>
// //             <Link to="/login">Login</Link>
// //           </>
// //         )}
// //       </nav>
// //     </header>
// //   );
// // }

// // export default Header;


// // import { Link, useNavigate } from 'react-router-dom';

// // function Header() {
// //   const navigate = useNavigate();
// //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// //   const handleLogout = () => {
// //     localStorage.removeItem('loggedInUser');
// //     navigate('/login');
// //   };

// //   const styles = {
// //     header: {
// //       backgroundColor: '#ffffff',
// //       padding: '15px 20px',
// //       boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
// //       display: 'flex',
// //       justifyContent: 'space-between',
// //       alignItems: 'center',
// //       flexWrap: 'wrap',
// //     },
// //     logo: {
// //       fontSize: '1.6rem',
// //       fontWeight: 'bold',
// //       color: '#4e8cff',
// //       textDecoration: 'none',
// //     },
// //     nav: {
// //       display: 'flex',
// //       gap: '15px',
// //       flexWrap: 'wrap',
// //       marginTop: '10px',
// //     },
// //     link: {
// //       textDecoration: 'none',
// //       color: '#333',
// //       fontWeight: '500',
// //     },
// //     button: {
// //       backgroundColor: '#ff4d4f',
// //       color: '#fff',
// //       padding: '8px 14px',
// //       border: 'none',
// //       borderRadius: '5px',
// //       cursor: 'pointer',
// //       fontSize: '14px',
// //     },
// //   };

// //   return (
// //     <header style={styles.header}>
// //       <Link to="/" style={styles.logo}>SheMarket</Link>
// //       <nav style={styles.nav}>
// //         {user?.role === 'business' && (
// //           <>
// //             <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
// //             <button style={styles.button} onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {user?.role === 'seller' && (
// //           <>
// //             <Link to="/seller-dashboard" style={styles.link}>Products</Link>
// //             <button style={styles.button} onClick={handleLogout}>Logout</button>
// //           </>
// //         )}

// //         {!user && (
// //           <>
// //             <Link to="/" style={styles.link}>Home</Link>
// //             <Link to="/register" style={styles.link}>Register</Link>
// //             <Link to="/login" style={styles.link}>Login</Link>
// //           </>
// //         )}
// //       </nav>
// //     </header>
// //   );
// // }

// // export default Header;


// import { Link, useNavigate } from 'react-router-dom';

// function Header() {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem('loggedInUser'));

//   const handleLogout = () => {
//     localStorage.removeItem('loggedInUser');
//     navigate('/login');
//   };

//   const styles = {
//     header: {
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       right: 0,
//       zIndex: 999,
//       backgroundColor: '#ffffff',
//       padding: '12px 30px',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexWrap: 'wrap',
//     },
//     logo: {
//       fontSize: '1.8rem',
//       fontWeight: 'bold',
//       color: '#4e8cff',
//       textDecoration: 'none',
//     },
//     nav: {
//       display: 'flex',
//       gap: '18px',
//       alignItems: 'center',
//       flexWrap: 'wrap',
//     },
//     link: {
//       textDecoration: 'none',
//       color: '#333',
//       fontWeight: '500',
//       fontSize: '16px',
//     },
//     button: {
//       backgroundColor: '#ff4d4f',
//       color: '#fff',
//       padding: '8px 16px',
//       border: 'none',
//       borderRadius: '6px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       fontWeight: '500',
//     },
//     spacer: {
//       height: '70px', // Used to add top padding to all other pages so content doesn't hide behind header
//     },
//   };

//   return (
//     <>
//       <header style={styles.header}>
//         <Link to="/" style={styles.logo}>SheMarket</Link>
//         <nav style={styles.nav}>
//           {user?.role === 'business' && (
//             <>
//               <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
//               <button style={styles.button} onClick={handleLogout}>Logout</button>
//             </>
//           )}

//           {user?.role === 'seller' && (
//             <>
//               <Link to="/seller-dashboard" style={styles.link}>Products</Link>
//               <button style={styles.button} onClick={handleLogout}>Logout</button>
//             </>
//           )}

//           {!user && (
//             <>
//               <Link to="/" style={styles.link}>Home</Link>
//               <Link to="/register" style={styles.link}>Register</Link>
//               <Link to="/login" style={styles.link}>Login</Link>
//             </>
//           )}
//         </nav>
//       </header>

//       {/* Spacer div to prevent content from hiding behind the fixed header */}
//       <div style={styles.spacer}></div>
//     </>
//   );
// }

// export default Header;


import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/login');
  };

  const styles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      backgroundColor: '#ffffff',
      padding: '12px 30px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'nowrap',
    },
    logo: {
      fontSize: '1.8rem',
      fontWeight: 'bold',
      color: '#4e8cff',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    },
    nav: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      flexWrap: 'nowrap',
    },
    link: {
      textDecoration: 'none',
      color: '#333',
      fontWeight: '500',
      fontSize: '16px',
      whiteSpace: 'nowrap',
    },
    button: {
      backgroundColor: '#ff4d4f',
      color: '#fff',
      padding: '8px 16px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
    },
    spacer: {
      height: '70px',
    },
  };

  return (
    <>
      <header style={styles.header}>
        <Link to="/" style={styles.logo}>SheMarket</Link>
        <nav style={styles.nav}>
          {user?.role === 'business' && (
            <>
              <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
              <button style={styles.button} onClick={handleLogout}>Logout</button>
            </>
          )}

          {user?.role === 'seller' && (
            <>
              <Link to="/seller-dashboard" style={styles.link}>Products</Link>
              <button style={styles.button} onClick={handleLogout}>Logout</button>
            </>
          )}

          {!user && (
            <>
              <Link to="/" style={styles.link}>Home</Link>
              <Link to="/register" style={styles.link}>Register</Link>
              <Link to="/login" style={styles.link}>Login</Link>
            </>
          )}
        </nav>
      </header>

      {/* Spacer to prevent content hiding behind fixed header */}
      <div style={styles.spacer}></div>
    </>
  );
}

export default Header;
