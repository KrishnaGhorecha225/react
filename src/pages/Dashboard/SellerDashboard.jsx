// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from '../../components/Header';

// function SellerDashboard() {
//   const [user, setUser] = useState(null);
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));
//     if (!loggedUser || loggedUser.role !== 'seller') {
//       navigate('/login');
//     } else {
//       setUser(loggedUser);
//       const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
//       setProducts(storedProducts);
//     }
//   }, []);

//   const handlePurchase = (productName) => {
//     alert(`You purchased "${productName}"! (Demo only)`);
//   };

//   return (
//     <>
//       <Header />
//       <div className="container fade-in">
//         <h2>Welcome, {user?.email}</h2>
//         <p>You are logged in as a <strong>Seller</strong> user.</p>

//         <h3 style={{ marginTop: '30px' }}>Available Products</h3>

//         {products.length === 0 ? (
//           <p>No products available right now.</p>
//         ) : (
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
//             {products.map((product) => (
//               <div key={product.id} style={{
//                 border: '1px solid #ccc',
//                 padding: '10px',
//                 width: '220px',
//                 borderRadius: '6px'
//               }}>
//                 <h4>{product.name}</h4>
//                 <p>{product.description}</p>
//                 <p><strong>₹{product.price}</strong></p>
//                 <button onClick={() => handlePurchase(product.name)}>Purchase</button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default SellerDashboard;






// import { useEffect, useState } from 'react';
// import Header from '../../components/Header';

// function SellerDashboard() {
//   useEffect(() => {
//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f9f9f9';
//   }, []);

//   const [search, setSearch] = useState('');
//   const categories = ['Consumer Electronics', 'Health & Beauty', 'Home & Garden', 'Accessories', "Women's Clothing", "Men's Clothing"];

//   const products = [
//     {
//       id: 1,
//       title: 'Clean black',
//       description: 'Ergonomic wireless mouse',
//       price: '₹499',
//       image: 'https://via.placeholder.com/150?text=Mouse',
//     },
//     {
//       id: 2,
//       title: 'Folding Tableware',
//       description: 'Compact cutlery set',
//       price: '₹299',
//       image: 'https://via.placeholder.com/150?text=Cutlery',
//     },
//     {
//       id: 3,
//       title: 'Magic Beans',
//       description: 'Cute aroma humidifier',
//       price: '₹750',
//       image: 'https://via.placeholder.com/150?text=Humidifier',
//     },
//     {
//       id: 4,
//       title: 'PetStyler',
//       description: 'Pet hair dryer',
//       price: '₹899',
//       image: 'https://via.placeholder.com/150?text=PetDryer',
//     },
//   ];

//   const styles = {
//     container: {
//     //   padding: '0 5%',
//       marginTop: '20px',
//       width: '100vw',
//     },
//     banner: {
//       backgroundColor: '#fff7e6',
//       padding: '40px 20px',
//       borderRadius: '10px',
//       marginBottom: '30px',
//       textAlign: 'center',
//     },
//     bannerTitle: {
//       fontSize: '2.5rem',
//       color: '#333',
//     },
//     sectionTitle: {
//       fontSize: '1.8rem',
//       marginBottom: '20px',
//       color: '#333',
//     },
//     categories: {
//       display: 'flex',
//       flexWrap: 'wrap',
//       gap: '10px',
//       marginBottom: '30px',
//     },
//     categoryButton: {
//       backgroundColor: '#f0f0f0',
//       padding: '10px 16px',
//       borderRadius: '20px',
//       border: '1px solid #ddd',
//       fontSize: '14px',
//       cursor: 'pointer',
//     },
//     searchBar: {
//       width: '100%',
//       padding: '12px 16px',
//       fontSize: '16px',
//       borderRadius: '8px',
//       border: '1px solid #ccc',
//       marginBottom: '30px',
//     },
//     productGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
//       gap: '20px',
//     },
//     card: {
//       backgroundColor: '#fff',
//       padding: '20px',
//       borderRadius: '12px',
//       boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
//       transition: 'transform 0.3s ease',
//     },
//     image: {
//       width: '100%',
//       borderRadius: '10px',
//       marginBottom: '10px',
//     },
//     title: {
//       fontSize: '1.1rem',
//       fontWeight: '600',
//       color: '#333',
//       marginleft: '5px',

//     //   marginBottom: '5px',
//     //   padding : '0 5px',
//     },
//     desc: {
//       fontSize: '14px',
//       color: '#777',
//       marginBottom: '8px',
//     },
//     price: {
//       fontSize: '16px',
//       color: '#4e8cff',
//       fontWeight: 'bold',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.container}>
//         <div style={styles.banner}>
//           <h1 style={styles.bannerTitle}>All Product</h1>
//         </div>

//         <h2 style={styles.sectionTitle}>Product Categories</h2>
//         <div style={styles.categories}>
//           {categories.map((cat, i) => (
//             <div key={i} style={styles.categoryButton}>{cat}</div>
//           ))}
//         </div>

//         <input
//           type="text"
//           placeholder="Search for product..."
//           style={styles.searchBar}
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <div style={styles.productGrid}>
//           {products
//             .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
//             .map((product) => (
//               <div key={product.id} style={styles.card}>
//                 <img src={product.image} alt={product.title} style={styles.image} />
//                 <div style={styles.title}>{product.title}</div>
//                 <div style={styles.desc}>{product.description}</div>
//                 <div style={styles.price}>{product.price}</div>
//               </div>
//             ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default SellerDashboard;


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';

function SellerDashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedUser || loggedUser.role !== 'seller') {
      navigate('/login');
    } else {
      setUser(loggedUser);
      const storedProducts = JSON.parse(localStorage.getItem('businessProducts')) || [];
      setProducts(storedProducts);
    }

    document.body.style.margin = 0;
    document.body.style.fontFamily = "'Segoe UI', sans-serif";
    document.body.style.backgroundColor = '#f9f9f9';
  }, []);

  const categories = ['Consumer Electronics', 'Health & Beauty', 'Home & Garden', 'Accessories', "Women's Clothing", "Men's Clothing"];

  const handlePurchase = (productName) => {
    alert(`You purchased "${productName}"! (Demo only)`);
  };

  const styles = {
    container: {
      marginTop: '20px',
      width: '100vw',
      padding: '0 5%',
    },
    banner: {
      backgroundColor: '#fff7e6',
      padding: '40px 20px',
      borderRadius: '10px',
      marginBottom: '30px',
      textAlign: 'center',
    },
    bannerTitle: {
      fontSize: '2.5rem',
      color: '#333',
    },
    sectionTitle: {
      fontSize: '1.8rem',
      marginBottom: '20px',
      color: '#333',
    },
    categories: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '30px',
    },
    categoryButton: {
      backgroundColor: '#f0f0f0',
      padding: '10px 16px',
      borderRadius: '20px',
      border: '1px solid #ddd',
      fontSize: '14px',
      cursor: 'pointer',
    },
    searchBar: {
      width: '100%',
      padding: '12px 16px',
      fontSize: '16px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      marginBottom: '30px',
    },
    productGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '20px',
    },
    card: {
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      transition: 'transform 0.3s ease',
    },
    image: {
      width: '100%',
      height: '180px',
      objectFit: 'cover',
      borderRadius: '10px',
      marginBottom: '10px',
    },
    title: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      marginLeft: '5px',
    },
    desc: {
      fontSize: '14px',
      color: '#777',
      marginBottom: '8px',
    },
    price: {
      fontSize: '16px',
      color: '#4e8cff',
      fontWeight: 'bold',
    },
    button: {
      marginTop: '10px',
      backgroundColor: '#4e8cff',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      padding: '10px 16px',
      fontSize: '14px',
      cursor: 'pointer',
    },
  };

  return (
    <>
      <Header />
      <div style={styles.container}>
        <div style={styles.banner}>
          <h1 style={styles.bannerTitle}>All Products</h1>
          <p>Welcome, <strong>{user?.email}</strong>! You're logged in as a <strong>Seller</strong>.</p>
        </div>

        <h2 style={styles.sectionTitle}>Product Categories</h2>
        <div style={styles.categories}>
          {categories.map((cat, i) => (
            <div key={i} style={styles.categoryButton}>{cat}</div>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search for product..."
          style={styles.searchBar}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {products.length === 0 ? (
          <p>No products available right now.</p>
        ) : (
          <div style={styles.productGrid}>
            {products
              .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
              .map((product) => (
                <div key={product.id} style={styles.card}>
                  {product.image && (
                    <img src={product.image} alt={product.name} style={styles.image} />
                  )}
                  <div style={styles.title}>{product.name}</div>
                  <div style={styles.desc}>{product.description}</div>
                  <div style={styles.price}>₹{product.price}</div>
                  <button style={styles.button} onClick={() => handlePurchase(product.name)}>Purchase</button>
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
}

export default SellerDashboard;
