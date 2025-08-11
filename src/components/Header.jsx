// // // // import { Link, useNavigate } from 'react-router-dom';

// // // // function Header() {
// // // //   const navigate = useNavigate();
// // // //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// // // //   const handleLogout = () => {
// // // //     localStorage.removeItem('loggedInUser');
// // // //     navigate('/login');
// // // //   };

// // // //   return (
// // // //     <header className="header">
// // // //       <div className="logo">SheMarket 🚀</div>

// // // //       <nav className="nav-links">
// // // //         {user?.role === 'business' && (
// // // //           <>
// // // //             <Link to="/business-dashboard">Dashboard</Link>
// // // //             <button onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {user?.role === 'seller' && (
// // // //           <>
// // // //             <Link to="/seller-dashboard">Products</Link>
// // // //             <button onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {!user && (
// // // //           <>
// // // //             <Link to="/">Home</Link>
// // // //             <Link to="/register">Register</Link>
// // // //             <Link to="/login">Login</Link>
// // // //           </>
// // // //         )}
// // // //       </nav>
// // // //     </header>
// // // //   );
// // // // }

// // // // export default Header;

// // // // import { Link, useNavigate } from 'react-router-dom';

// // // // function Header() {
// // // //   const navigate = useNavigate();
// // // //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// // // //   const handleLogout = () => {
// // // //     localStorage.removeItem('loggedInUser');
// // // //     navigate('/login');
// // // //   };

// // // //   return (
// // // //     <header className="header">
// // // //       <div className="logo">SheMarket 🚀</div>

// // // //       <nav className="nav-links">
// // // //         {user?.role === 'business' && (
// // // //           <>
// // // //             <Link to="/business-dashboard">Dashboard</Link>
// // // //             <button onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {user?.role === 'seller' && (
// // // //           <>
// // // //             <Link to="/seller-dashboard">Products</Link>
// // // //             <button onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {!user && (
// // // //           <>
// // // //             <Link to="/">Home</Link>
// // // //             <Link to="/register">Register</Link>
// // // //             <Link to="/login">Login</Link>
// // // //           </>
// // // //         )}
// // // //       </nav>
// // // //     </header>
// // // //   );
// // // // }

// // // // export default Header;


// // // // import { Link, useNavigate } from 'react-router-dom';

// // // // function Header() {
// // // //   const navigate = useNavigate();
// // // //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// // // //   const handleLogout = () => {
// // // //     localStorage.removeItem('loggedInUser');
// // // //     navigate('/login');
// // // //   };

// // // //   const styles = {
// // // //     header: {
// // // //       backgroundColor: '#ffffff',
// // // //       padding: '15px 20px',
// // // //       boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
// // // //       display: 'flex',
// // // //       justifyContent: 'space-between',
// // // //       alignItems: 'center',
// // // //       flexWrap: 'wrap',
// // // //     },
// // // //     logo: {
// // // //       fontSize: '1.6rem',
// // // //       fontWeight: 'bold',
// // // //       color: '#4e8cff',
// // // //       textDecoration: 'none',
// // // //     },
// // // //     nav: {
// // // //       display: 'flex',
// // // //       gap: '15px',
// // // //       flexWrap: 'wrap',
// // // //       marginTop: '10px',
// // // //     },
// // // //     link: {
// // // //       textDecoration: 'none',
// // // //       color: '#333',
// // // //       fontWeight: '500',
// // // //     },
// // // //     button: {
// // // //       backgroundColor: '#ff4d4f',
// // // //       color: '#fff',
// // // //       padding: '8px 14px',
// // // //       border: 'none',
// // // //       borderRadius: '5px',
// // // //       cursor: 'pointer',
// // // //       fontSize: '14px',
// // // //     },
// // // //   };

// // // //   return (
// // // //     <header style={styles.header}>
// // // //       <Link to="/" style={styles.logo}>SheMarket</Link>
// // // //       <nav style={styles.nav}>
// // // //         {user?.role === 'business' && (
// // // //           <>
// // // //             <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
// // // //             <button style={styles.button} onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {user?.role === 'seller' && (
// // // //           <>
// // // //             <Link to="/seller-dashboard" style={styles.link}>Products</Link>
// // // //             <button style={styles.button} onClick={handleLogout}>Logout</button>
// // // //           </>
// // // //         )}

// // // //         {!user && (
// // // //           <>
// // // //             <Link to="/" style={styles.link}>Home</Link>
// // // //             <Link to="/register" style={styles.link}>Register</Link>
// // // //             <Link to="/login" style={styles.link}>Login</Link>
// // // //           </>
// // // //         )}
// // // //       </nav>
// // // //     </header>
// // // //   );
// // // // }

// // // // export default Header;


// // // import { Link, useNavigate } from 'react-router-dom';

// // // function Header() {
// // //   const navigate = useNavigate();
// // //   const user = JSON.parse(localStorage.getItem('loggedInUser'));

// // //   const handleLogout = () => {
// // //     localStorage.removeItem('loggedInUser');
// // //     navigate('/login');
// // //   };

// // //   const styles = {
// // //     header: {
// // //       position: 'fixed',
// // //       top: 0,
// // //       left: 0,
// // //       right: 0,
// // //       zIndex: 999,
// // //       backgroundColor: '#ffffff',
// // //       padding: '12px 30px',
// // //       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
// // //       display: 'flex',
// // //       justifyContent: 'space-between',
// // //       alignItems: 'center',
// // //       flexWrap: 'wrap',
// // //     },
// // //     logo: {
// // //       fontSize: '1.8rem',
// // //       fontWeight: 'bold',
// // //       color: '#4e8cff',
// // //       textDecoration: 'none',
// // //     },
// // //     nav: {
// // //       display: 'flex',
// // //       gap: '18px',
// // //       alignItems: 'center',
// // //       flexWrap: 'wrap',
// // //     },
// // //     link: {
// // //       textDecoration: 'none',
// // //       color: '#333',
// // //       fontWeight: '500',
// // //       fontSize: '16px',
// // //     },
// // //     button: {
// // //       backgroundColor: '#ff4d4f',
// // //       color: '#fff',
// // //       padding: '8px 16px',
// // //       border: 'none',
// // //       borderRadius: '6px',
// // //       cursor: 'pointer',
// // //       fontSize: '14px',
// // //       fontWeight: '500',
// // //     },
// // //     spacer: {
// // //       height: '70px', // Used to add top padding to all other pages so content doesn't hide behind header
// // //     },
// // //   };

// // //   return (
// // //     <>
// // //       <header style={styles.header}>
// // //         <Link to="/" style={styles.logo}>SheMarket</Link>
// // //         <nav style={styles.nav}>
// // //           {user?.role === 'business' && (
// // //             <>
// // //               <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
// // //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// // //             </>
// // //           )}

// // //           {user?.role === 'seller' && (
// // //             <>
// // //               <Link to="/seller-dashboard" style={styles.link}>Products</Link>
// // //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// // //             </>
// // //           )}

// // //           {!user && (
// // //             <>
// // //               <Link to="/" style={styles.link}>Home</Link>
// // //               <Link to="/register" style={styles.link}>Register</Link>
// // //               <Link to="/login" style={styles.link}>Login</Link>
// // //             </>
// // //           )}
// // //         </nav>
// // //       </header>

// // //       {/* Spacer div to prevent content from hiding behind the fixed header */}
// // //       <div style={styles.spacer}></div>
// // //     </>
// // //   );
// // // }

// // // export default Header;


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
// //       position: 'fixed',
// //       top: 0,
// //       left: 0,
// //       right: 0,
// //       zIndex: 999,
// //       backgroundColor: '#ffffff',
// //       padding: '12px 30px',
// //       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
// //       display: 'flex',
// //       justifyContent: 'space-between',
// //       alignItems: 'center',
// //       flexWrap: 'nowrap',
// //     },
// //     logo: {
// //       fontSize: '1.8rem',
// //       fontWeight: 'bold',
// //       color: '#4e8cff',
// //       textDecoration: 'none',
// //       whiteSpace: 'nowrap',
// //     },
// //     nav: {
// //       display: 'flex',
// //       gap: '20px',
// //       alignItems: 'center',
// //       flexWrap: 'nowrap',
// //     },
// //     link: {
// //       textDecoration: 'none',
// //       color: '#333',
// //       fontWeight: '500',
// //       fontSize: '16px',
// //       whiteSpace: 'nowrap',
// //     },
// //     button: {
// //       backgroundColor: '#ff4d4f',
// //       color: '#fff',
// //       padding: '8px 16px',
// //       border: 'none',
// //       borderRadius: '6px',
// //       cursor: 'pointer',
// //       fontSize: '14px',
// //       fontWeight: '500',
// //     },
// //     spacer: {
// //       height: '70px',
// //     },
// //   };

// //   return (
// //     <>
// //       <header style={styles.header}>
// //         <Link to="/" style={styles.logo}>SheMarket</Link>
// //         <nav style={styles.nav}>
// //           {user?.role === 'business' && (
// //             <>
// //               <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {user?.role === 'seller' && (
// //             <>
// //               <Link to="/seller-dashboard" style={styles.link}>Products</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {user?.role === 'admin' && (
// //             <>
// //               <Link to="/admin-dashboard" style={styles.link}>Admin Dashboard</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {!user && (
// //             <>
// //               <Link to="/" style={styles.link}>Home</Link>
// //               <Link to="/register" style={styles.link}>Register</Link>
// //               <Link to="/login" style={styles.link}>Login</Link>
// //             </>
// //           )}
// //         </nav>
// //       </header>

// //       {/* Spacer to prevent content hiding behind fixed header */}
// //       <div style={styles.spacer}></div>
// //     </>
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
// //       position: 'fixed',
// //       top: 0,
// //       left: 0,
// //       right: 0,
// //       zIndex: 999,
// //       backgroundColor: '#ffffff',
// //       padding: '12px 30px',
// //       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
// //       display: 'flex',
// //       justifyContent: 'space-between',
// //       alignItems: 'center',
// //       flexWrap: 'nowrap',
// //     },
// //     logo: {
// //       fontSize: '1.8rem',
// //       fontWeight: 'bold',
// //       color: '#4e8cff',
// //       textDecoration: 'none',
// //       whiteSpace: 'nowrap',
// //     },
// //     nav: {
// //       display: 'flex',
// //       gap: '20px',
// //       alignItems: 'center',
// //       flexWrap: 'nowrap',
// //     },
// //     link: {
// //       textDecoration: 'none',
// //       color: '#333',
// //       fontWeight: '500',
// //       fontSize: '16px',
// //       whiteSpace: 'nowrap',
// //     },
// //     button: {
// //       backgroundColor: '#ff4d4f',
// //       color: '#fff',
// //       padding: '8px 16px',
// //       border: 'none',
// //       borderRadius: '6px',
// //       cursor: 'pointer',
// //       fontSize: '14px',
// //       fontWeight: '500',
// //     },
// //     spacer: {
// //       height: '70px',
// //     },
// //   };

// //   return (
// //     <>
// //       <header style={styles.header}>
// //         <Link to="/" style={styles.logo}>SheMarket</Link>
// //         <nav style={styles.nav}>
// //           {user?.role === 'business' && (
// //             <>
// //               <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {user?.role === 'seller' && (
// //             <>
// //               <Link to="/" style={styles.link}>Home</Link>
// //               <Link to="/seller-dashboard" style={styles.link}>Products</Link>
// //               <Link to="/about" style={styles.link}>About</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {user?.role === 'admin' && (
// //             <>
// //               <Link to="/admin-dashboard" style={styles.link}>Admin Dashboard</Link>
// //               <button style={styles.button} onClick={handleLogout}>Logout</button>
// //             </>
// //           )}

// //           {!user && (
// //             <>
// //               <Link to="/" style={styles.link}>Home</Link>
// //               <Link to="/register" style={styles.link}>Register</Link>
// //               <Link to="/login" style={styles.link}>Login</Link>
// //             </>
// //           )}
// //         </nav>
// //       </header>

// //       {/* Spacer to prevent content hiding behind fixed header */}
// //       <div style={styles.spacer}></div>
// //     </>
// //   );
// // }

// // export default Header;


// import { Link, useNavigate } from 'react-router-dom';
// import { FaShoppingBasket, FaBars } from 'react-icons/fa';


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
//       backgroundColor: '#0f0f0fff',
//       padding: '12px 30px',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexWrap: 'nowrap',
//     },
//     logo: {
//       fontSize: '1.8rem',
//       fontWeight: 'bold',
//       color: '#4e8cff',
//       textDecoration: 'none',
//       whiteSpace: 'nowrap',
//     },
//     nav: {
//       display: 'flex',
//       gap: '20px',
//       alignItems: 'center',
//       flexWrap: 'nowrap',
//     },
//     link: {
//       textDecoration: 'none',
//       color: '#333',
//       fontWeight: '500',
//       fontSize: '16px',
//       whiteSpace: 'nowrap',
//     },
//     button: {
//       backgroundColor: '#ff4d4f',
//       color: '#0f0f0fff',
//       padding: '8px 16px',
//       border: 'none',
//       borderRadius: '6px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       fontWeight: '500',
//     },
//     spacer: {
//       height: '70px',
//     },
//   };

//   const sellerStyles = {
//     header: {
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       right: 0,
//       zIndex: 999,
//       background: 'linear-gradient(90deg, #f5d5abff, #f3d4a0)',
//       padding: '15px 40px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//     },
//     logo: {
//       color: '#0f0f0fff',
//       fontSize: '24px',
//       fontWeight: 'bold',
//       textDecoration: 'none',
//     },
//     nav: {
//       display: 'flex',
//       gap: '30px',
//     },
//     link: {
//       color: '#0f0f0fff',
//       fontSize: '16px',
//       textDecoration: 'none',
//       fontWeight: '500',
//       transition: 'color 0.3s',
//     },
//     linkHover: {
//       color: '#000',
//     },
//     rightIcons: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '15px',
//     },
//     cartWrapper: {
//       position: 'relative',
//       cursor: 'pointer',
//     },
//     cartDot: {
//       position: 'absolute',
//       top: '-5px',
//       right: '-5px',
//       background: 'red',
//       color: 'white',
//       borderRadius: '50%',
//       fontSize: '10px',
//       padding: '2px 5px',
//     },
//   };

//   return (
//     <>
//       {user?.role === 'seller' ? (
//         <>
//           <header style={sellerStyles.header}>
//             {/* Logo */}
//             <Link to="/" style={sellerStyles.logo}>SheMarket</Link>

//             {/* Seller Menu */}
//             <nav style={sellerStyles.nav}>
//               <Link to="/seller-dashboard" style={sellerStyles.link}>Product</Link>
//               {/* <Link to="/shop" style={sellerStyles.link}>Shop</Link> */}
//               <Link to="/about" style={sellerStyles.link}>About</Link>
//               <Link to="/blog" style={sellerStyles.link}>Blog</Link>
//               <span
//                 onClick={handleLogout}
//                 style={{ ...sellerStyles.link, cursor: 'pointer' }}
//               >
//                 Logout
//               </span>
//             </nav>

//             {/* Right Icons */}
//             <div style={sellerStyles.rightIcons}>
//               <div style={sellerStyles.cartWrapper}>
//                 <FaShoppingBasket size={20} color="#fff" />
//                 <span style={sellerStyles.cartDot}>1</span>
//               </div>
//               <FaBars size={20} color="#fff" />
//             </div>
//           </header>
//           <div style={styles.spacer}></div>
//         </>
//       ) : (
//         <>
//           <header style={sellerStyles.header}>
//             <Link to="/" style={sellerStyles.logo}>SheMarket</Link>
//             <nav style={styles.nav}>
//               {user?.role === 'business' && (
//                 <>
//                   <Link to="/business-dashboard" style={styles.link}>Dashboard</Link>
//                   <button style={styles.button} onClick={handleLogout}>Logout</button>
//                 </>
//               )}
//               {user?.role === 'admin' && (
//                 <>
//                   <Link to="/admin-dashboard" style={styles.link}>Admin Dashboard</Link>
//                   <button style={styles.button} onClick={handleLogout}>Logout</button>
//                 </>
//               )}
//               {!user && (
//                 <>
//                   <Link to="/" style={sellerStyles.link}>Register</Link>
//                   {/* <Link to="/register" style={styles.link}>Register</Link> */}
//                   <Link to="/login" style={styles.link}>Login</Link>
//                 </>
//               )}
//             </nav>
//           </header>
//           <div style={styles.spacer}></div>
//         </>
//       )}
//     </>
//   );
// }

// export default Header;


import { Link, useNavigate } from "react-router-dom";
import { FaShoppingBasket, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const sellerStyles = {
    header: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 999,
      background: "linear-gradient(90deg, #f5d5abff, #f3d4a0)",
      padding: "15px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    logo: {
      color: "#0f0f0fff",
      fontSize: "24px",
      fontWeight: "bold",
      textDecoration: "none",
    },
    nav: {
      display: "flex",
      gap: "30px",
    },
    mobileMenu: {
      position: "absolute",
      top: "60px",
      right: "0",
      background: "#fff",
      width: "200px",
      boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      padding: "15px",
      borderRadius: "8px",
    },
    link: {
      color: "#0f0f0fff",
      fontSize: "16px",
      textDecoration: "none",
      fontWeight: "500",
      padding: "8px 0",
    },
    rightIcons: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    cartWrapper: {
      position: "relative",
      cursor: "pointer",
    },
    cartDot: {
      position: "absolute",
      top: "-5px",
      right: "-5px",
      background: "red",
      color: "white",
      borderRadius: "50%",
      fontSize: "10px",
      padding: "2px 5px",
    },
    spacer: {
      height: "70px",
    },
  };

  return (
    <>
      <header style={sellerStyles.header}>
        {/* Logo */}
        <Link to="/" style={sellerStyles.logo}>
          SheMarket
        </Link>

        {/* Desktop Menu */}
        <nav className="desktop-menu" style={{ display: "none" }}>
          {user?.role === "seller" && (
            <>
              <Link to="/seller-dashboard" style={sellerStyles.link}>
                Product
              </Link>
              <Link to="/about" style={sellerStyles.link}>
                About
              </Link>
              <Link to="/blog" style={sellerStyles.link}>
                Blog
              </Link>
              <span
                onClick={handleLogout}
                style={{ ...sellerStyles.link, cursor: "pointer" }}
              >
                Logout
              </span>
            </>
          )}
        </nav>

        {/* Right Icons */}
        <div style={sellerStyles.rightIcons}>
          <div style={sellerStyles.cartWrapper}>
            <FaShoppingBasket size={20} color="#fff" />
            <span style={sellerStyles.cartDot}>1</span>
          </div>
          {menuOpen ? (
            <FaTimes size={20} color="#fff" onClick={toggleMenu} />
          ) : (
            <FaBars size={20} color="#fff" onClick={toggleMenu} />
          )}
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={sellerStyles.mobileMenu}>
            <Link to="/seller-dashboard" style={sellerStyles.link} onClick={toggleMenu}>
              Product
            </Link>
            <Link to="/about" style={sellerStyles.link} onClick={toggleMenu}>
              About
            </Link>
            <Link to="/blog" style={sellerStyles.link} onClick={toggleMenu}>
              Blog
            </Link>
            <span
              onClick={() => {
                toggleMenu();
                handleLogout();
              }}
              style={{ ...sellerStyles.link, cursor: "pointer" }}
            >
              Logout
            </span>
          </div>
        )}
      </header>

      <div style={sellerStyles.spacer}></div>

      {/* CSS for responsiveness */}
      <style>
        {`
          @media (min-width: 768px) {
            .desktop-menu {
              display: flex !important;
              gap: 30px;
            }
            .mobile-menu {
              display: none !important;
            }
            svg[onclick] {
              display: none !important;
            }
          }
        `}
      </style>
    </>
  );
}

export default Header;
