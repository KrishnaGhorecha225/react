

// import { useEffect, useState } from 'react';
// import Header from '../../components/Header';

// function SellerDashboard() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const allKeys = Object.keys(localStorage);
//     const productKeys = allKeys.filter(key => key.startsWith('products_'));

//     const allProducts = [];

//     for (let key of productKeys) {
//       try {
//         const productList = JSON.parse(localStorage.getItem(key));
//         if (Array.isArray(productList)) {
//           allProducts.push(...productList);
//         }
//       } catch (err) {
//         console.error(`Failed to parse ${key}`, err);
//       }
//     }

//     setProducts(allProducts);
//   }, []);

//   return (
//     <div>
//       <Header />
//       <div style={styles.container}>
//         <h2 style={styles.title}>Available Products</h2>
//         <div style={styles.grid}>
//           {products.length > 0 ? (
//             products.map((product, index) => (
//               <div key={index} style={styles.card}>
//                 <img src={product.image} alt={product.name} style={styles.image} />
//                 <h3 style={styles.productName}>{product.name}</h3>
//                 <p style={styles.description}>{product.description}</p>
//                 <p style={styles.price}>₹{product.price}</p>
//                 <div style={styles.buttonGroup}>
//                   <button style={styles.viewBtn}>View Details</button>
//                   <button style={styles.buyBtn}>Buy Now</button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p style={styles.noProduct}>No products available.</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     padding: '40px',
//     backgroundColor: '#f5f5f5',
//     minHeight: '100vh',
//   },
//   title: {
//     textAlign: 'center',
//     marginBottom: '30px',
//     fontSize: '28px',
//     color: '#333',
//   },
//   grid: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//     gap: '30px',
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: '10px',
//     overflow: 'hidden',
//     boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//     transition: 'transform 0.3s, box-shadow 0.3s',
//     padding: '20px',
//     textAlign: 'center',
//     cursor: 'pointer',
//   },
//   image: {
//     width: '100%',
//     height: '200px',
//     objectFit: 'cover',
//     marginBottom: '15px',
//     borderRadius: '8px',
//   },
//   productName: {
//     fontSize: '20px',
//     color: '#333',
//     margin: '10px 0',
//   },
//   description: {
//     fontSize: '14px',
//     color: '#666',
//     marginBottom: '10px',
//   },
//   price: {
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     fontSize: '16px',
//     marginBottom: '15px',
//   },
//   buttonGroup: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '10px',
//   },
//   viewBtn: {
//     padding: '8px 12px',
//     backgroundColor: '#3498db',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   buyBtn: {
//     padding: '8px 12px',
//     backgroundColor: '#2ecc71',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   noProduct: {
//     textAlign: 'center',
//     fontSize: '18px',
//     color: '#888',
//   }
// };

// export default SellerDashboard;


// import { useEffect, useState } from 'react';
// import Header from '../../components/Header';

// function SellerDashboard() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const allKeys = Object.keys(localStorage);
//     const productKeys = allKeys.filter(key => key.startsWith('products_'));

//     const allProducts = [];
//     for (let key of productKeys) {
//       try {
//         const productList = JSON.parse(localStorage.getItem(key));
//         if (Array.isArray(productList)) {
//           allProducts.push(...productList);
//         }
//       } catch (err) {
//         console.error(`Failed to parse ${key}`, err);
//       }
//     }
//     setProducts(allProducts);
//   }, []);

//   return (
//     <div>
//       <Header />
//       <div style={styles.container}>
//         <h2 style={styles.title}>Available Products</h2>
//         <div style={styles.grid}>
//           {products.length > 0 ? (
//             products.map((product, index) => (
//               <div key={index} style={styles.card}>
//                 <div style={styles.imageWrapper}>
//                   <img src={product.image} alt={product.name} style={styles.image} />
//                 </div>
//                 <div style={styles.cardBody}>
//                   <h3 style={styles.productName}>{product.name}</h3>
//                   <p style={styles.price}>₹{product.price}</p>
//                   <p style={styles.description}>
//                     {product.description.length > 60
//                       ? product.description.slice(0, 60) + '...'
//                       : product.description}
//                   </p>
//                   <div style={styles.buttonGroup}>
//                     <button style={styles.viewBtn}>View Details</button>
//                     <button style={styles.buyBtn}>Buy Now</button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p style={styles.noProduct}>No products available.</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     padding: '40px',
//     backgroundColor: '#fafafa',
//     minHeight: '100vh',
//   },
//   title: {
//     textAlign: 'center',
//     marginBottom: '40px',
//     fontSize: '32px',
//     fontWeight: 'bold',
//     color: '#222',
//     letterSpacing: '1px',
//   },
//   grid: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//     gap: '25px',
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: '12px',
//     boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//     overflow: 'hidden',
//     display: 'flex',
//     flexDirection: 'column',
//     transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//   },
//   imageWrapper: {
//     width: '100%',
//     height: '200px',
//     overflow: 'hidden',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     objectFit: 'cover',
//     transition: 'transform 0.3s ease',
//   },
//   cardBody: {
//     padding: '15px',
//     textAlign: 'center',
//     flex: 1,
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//   },
//   productName: {
//     fontSize: '18px',
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: '5px',
//   },
//   price: {
//     fontWeight: 'bold',
//     color: '#e67e22',
//     fontSize: '18px',
//     marginBottom: '8px',
//   },
//   description: {
//     fontSize: '14px',
//     color: '#777',
//     marginBottom: '15px',
//   },
//   buttonGroup: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '10px',
//   },
//   viewBtn: {
//     padding: '8px 14px',
//     backgroundColor: '#3498db',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '14px',
//   },
//   buyBtn: {
//     padding: '8px 14px',
//     backgroundColor: '#2ecc71',
//     color: '#fff',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '14px',
//   },
//   noProduct: {
//     textAlign: 'center',
//     fontSize: '18px',
//     color: '#888',
//   },
// };

// export default SellerDashboard;


// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../../components/Header';
// import heroImg from '../../assets/hero-products.jpg'; // Replace with your actual hero image

// function SellerDashboard() {
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const allKeys = Object.keys(localStorage);
//     const productKeys = allKeys.filter(key => key.startsWith('products_'));

//     const allProducts = [];
//     for (let key of productKeys) {
//       try {
//         const productList = JSON.parse(localStorage.getItem(key));
//         if (Array.isArray(productList)) {
//           allProducts.push(...productList);
//         }
//       } catch (err) {
//         console.error(`Failed to parse ${key}`, err);
//       }
//     }
//     setProducts(allProducts);
//   }, []);

//   const handleViewDetails = (productId) => {
//     navigate(`/product/${productId}`); // navigates to product details page
//   };

//   return (
//     <div style={styles.page}>
//       <Header />

//       {/* HERO SECTION */}
//       <section style={styles.hero}>
//         <div style={styles.heroContent}>
//           <h1 style={styles.heroTitle}>
//             Everyone is beautiful, we just make it clear!
//           </h1>
//           <p style={styles.heroText}>
//             These beauty products are created to help bring out the real beauty inside you.
//             Cosmetics designed for everyone. These beauty products are created to help you shine inside out.
//           </p>
//           <div style={styles.heroButtons}>
//             <button style={styles.shopNowBtn}>Shop Now</button>
//             <button style={styles.videoBtn}>▶ Play video</button>
//           </div>
//         </div>
//         <div style={styles.heroImageWrapper}>
//           <img src={heroImg} alt="Beauty Products" style={styles.heroImage} />
//         </div>
//       </section>

//       {/* PRODUCT SECTION */}
//       <section style={styles.productsSection}>
//         <h2 style={styles.sectionTitle}>Our Popular Product</h2>
//         <p style={styles.sectionSubtitle}>
//           Cosmetic Marketing and Taglines: Women love cosmetics and with a growing variety
//           of cosmetic products being made for men as well.
//         </p>

//         <div style={styles.productGrid}>
//           {products.length > 0 ? (
//             products.map((product, index) => (
//               <div key={index} style={styles.productCard}>
//                 <div style={styles.productImageWrapper}>
//                   <img src={product.image} alt={product.name} style={styles.productImage} />
//                 </div>
//                 <h3 style={styles.productName}>{product.name}</h3>
//                 <p style={styles.productPrice}>₹{product.price}</p>
//                 <button style={styles.buyNowBtn}>Buy Now</button>
//                 &nbsp;
                
//                 <button
//                   style={styles.buyNowBtn}
//                   onClick={() => handleViewDetails(product.id)} 
//                 >
//                   View Details
//                 </button>
                
//               </div>
//             ))
//           ) : (
//             <p style={styles.noProduct}>No products available.</p>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     fontFamily: "'Poppins', sans-serif",
//     backgroundColor: '#fff',
//   },

//   /* HERO */
//   hero: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     background: 'linear-gradient(90deg, #f8e3c8, #f3d4a0)',
    
//     padding: '60px 80px',
//     flexWrap: 'wrap',
//   },
//   heroContent: {
//     flex: '1',
//     maxWidth: '500px',
//   },
//   heroTitle: {
//     fontSize: '36px',
//     fontWeight: 'bold',
//     marginBottom: '20px',
//     color: '#2b2b2b',
//   },
//   heroText: {
//     fontSize: '16px',
//     color: '#444',
//     marginBottom: '30px',
//     lineHeight: '1.6',
//   },
//   heroButtons: {
//     display: 'flex',
//     gap: '15px',
//   },
//   shopNowBtn: {
//     backgroundColor: '#f6b500',
//     color: '#fff',
//     border: 'none',
//     padding: '12px 24px',
//     fontSize: '14px',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontWeight: 'bold',
//   },
//   videoBtn: {
//     backgroundColor: '#fff',
//     border: '1px solid #ccc',
//     padding: '12px 20px',
//     fontSize: '14px',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   heroImageWrapper: {
//     flex: '1',
//     textAlign: 'center',
//   },
//   heroImage: {
//     maxWidth: '100%',
//     height: 'auto',
    
//   },

//   /* PRODUCTS SECTION */
//   productsSection: {
//     padding: '60px 80px',
//     textAlign: 'center',
//   },
//   sectionTitle: {
//     fontSize: '28px',
//     fontWeight: 'bold',
//     marginBottom: '10px',
//     color: '#2b2b2b',
//   },
//   sectionSubtitle: {
//     fontSize: '14px',
//     color: '#777',
//     maxWidth: '600px',
//     margin: '0 auto 40px',
//   },
//   productGrid: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
//     gap: '25px',
//   },
//   productCard: {
//     backgroundColor: '#fff',
//     border: '1px solid #eee',
//     borderRadius: '10px',
//     padding: '20px',
//     textAlign: 'center',
//     transition: 'transform 0.2s ease',
//   },
//   productCardHover: {
//     transform: 'translateY(-5px)',
//   },
//   productImageWrapper: {
//     width: '100%',
//     height: '200px',
//     marginBottom: '15px',
//   },
//   productImage: {
//     width: '100%',
//     height: '100%',
//     objectFit: 'contain',
//   },
//   productName: {
//     fontSize: '16px',
//     fontWeight: '500',
//     marginBottom: '8px',
//     color: '#333',
//   },
//   productPrice: {
//     color: '#f6b500',
//     fontWeight: 'bold',
//     marginBottom: '15px',
//   },
//   buyNowBtn: {
//     backgroundColor: '#f6b500',
//     color: '#fff',
//     border: 'none',
//     padding: '10px 20px',
//     fontSize: '14px',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
//   noProduct: {
//     fontSize: '16px',
//     color: '#888',
//   },
// };

// export default SellerDashboard;


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import heroImg from '../../assets/hero-products.jpg';

function SellerDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const allKeys = Object.keys(localStorage);
    const productKeys = allKeys.filter(key => key.startsWith('products_'));

    const allProducts = [];
    for (let key of productKeys) {
      try {
        const productList = JSON.parse(localStorage.getItem(key));
        if (Array.isArray(productList)) {
          allProducts.push(...productList);
        }
      } catch (err) {
        console.error(`Failed to parse ${key}`, err);
      }
    }
    setProducts(allProducts);
  }, []);

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div style={styles.page}>
      <Header />

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Everyone is beautiful, we just make it clear!
          </h1>
          <p style={styles.heroText}>
            These beauty products are created to help bring out the real beauty inside you.
            Cosmetics designed for everyone.
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.shopNowBtn}>Shop Now</button>
            <button style={styles.videoBtn}>▶ Play video</button>
          </div>
        </div>
        <div style={styles.heroImageWrapper}>
          <img src={heroImg} alt="Beauty Products" style={styles.heroImage} />
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section style={styles.productsSection}>
        <h2 style={styles.sectionTitle}>Our Popular Product</h2>
        <p style={styles.sectionSubtitle}>
          Cosmetic Marketing and Taglines: Women love cosmetics and with a growing variety
          of cosmetic products being made for men as well.
        </p>

        <div style={styles.productGrid}>
          {products.length > 0 ? (
            products.map((product, index) => (
              <div key={index} style={styles.productCard}>
                <div style={styles.productImageWrapper}>
                  <img src={product.image} alt={product.name} style={styles.productImage} />
                </div>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.productPrice}>₹{product.price}</p>
                <button style={styles.buyNowBtn}>Buy Now</button>
                &nbsp;
                <button
                  style={styles.buyNowBtn}
                  onClick={() => handleViewDetails(product.id)}
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <p style={styles.noProduct}>No products available.</p>
          )}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: '#fff',
  },
  hero: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(90deg, #f8e3c8, #f3d4a0)',
    padding: '40px 20px',
    flexWrap: 'wrap',
  },
  heroContent: {
    flex: '1',
    minWidth: '280px',
    maxWidth: '500px',
    padding: '10px',
  },
  heroTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#2b2b2b',
  },
  heroText: {
    fontSize: '1rem',
    color: '#444',
    marginBottom: '30px',
    lineHeight: '1.6',
  },
  heroButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  shopNowBtn: {
    backgroundColor: '#f6b500',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    fontSize: '14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  videoBtn: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    padding: '10px 18px',
    fontSize: '14px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  heroImageWrapper: {
    flex: '1',
    textAlign: 'center',
    minWidth: '250px',
    padding: '10px',
  },
  heroImage: {
    maxWidth: '100%',
    height: 'auto',
  },
  productsSection: {
    padding: '40px 20px',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#2b2b2b',
  },
  sectionSubtitle: {
    fontSize: '14px',
    color: '#777',
    maxWidth: '600px',
    margin: '0 auto 30px',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  productCard: {
    backgroundColor: '#fff',
    border: '1px solid #eee',
    borderRadius: '10px',
    padding: '15px',
    textAlign: 'center',
    transition: 'transform 0.2s ease',
  },
  productImageWrapper: {
    width: '100%',
    height: '180px',
    marginBottom: '10px',
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
  productName: {
    fontSize: '1rem',
    fontWeight: '500',
    marginBottom: '5px',
    color: '#333',
  },
  productPrice: {
    color: '#f6b500',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  buyNowBtn: {
    backgroundColor: '#f6b500',
    color: '#fff',
    border: 'none',
    padding: '8px 14px',
    fontSize: '13px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  noProduct: {
    fontSize: '14px',
    color: '#888',
  },
};

export default SellerDashboard;
