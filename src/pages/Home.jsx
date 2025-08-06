// // import Header from '../components/Header';

// // function Home() {
// //   return (
// //     <>
// //       <Header />
// //       <div className="container fade-in">
// //         <h1>Welcome to SheMarket 🛍️</h1>
// //         <p>
// //           A platform for local businesses and sellers to connect. Register as a business to manage your products,
// //           or as a seller to explore and buy amazing items!
// //         </p>
// //       </div>
// //     </>
// //   );
// // }

// // export default Home;

// import Header from '../components/Header';

// function Home() {
//   return (
//     <>
//       <Header />
//       <div className="container fade-in">
//         <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Welcome to SheMarket 🛍️</h1>
//         <p style={{ fontSize: '16px', color: '#444' }}>
//           SheMarket empowers women entrepreneurs to grow their business by showcasing their products.
//           Register as a <strong>Business</strong> to manage your product listings, or join as a <strong>Seller</strong> to discover and purchase unique, handmade goods.
//         </p>

//         <div style={{ marginTop: '30px' }}>
//           <a href="/register">
//             <button>Get Started</button>
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;

import Header from '../components/Header';
import { useEffect } from 'react';

function Home() {
  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.fontFamily = "'Segoe UI', sans-serif";
    document.body.style.backgroundColor = '#f8f9fa';
  }, []);

  const styles = {
    wrapper: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      padding: '20px',
      textAlign: 'center',
    },
    heading: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '10px',
    },
    subtext: {
      fontSize: '1.2rem',
      color: '#555',
      maxWidth: '600px',
      lineHeight: '1.6',
    },
    emoji: {
      fontSize: '3rem',
      marginBottom: '15px',
    },
  };

  return (
    <>
      <Header />
      <div style={styles.wrapper}>
        <div style={styles.emoji}>🛍️</div>
        <h1 style={styles.heading}>Welcome to SheMarket</h1>
        <p style={styles.subtext}>
          Empowering home-based women entrepreneurs to sell and promote their unique handmade products. Join as a business or shop as a seller.
        </p>
      </div>
    </>
  );
}

export default Home;

