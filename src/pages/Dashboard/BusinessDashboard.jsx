// // // // import { useEffect, useState } from 'react';
// // // // import { useNavigate } from 'react-router-dom';

// // // // function BusinessDashboard() {
// // // //   const [user, setUser] = useState(null);
// // // //   const navigate = useNavigate();

// // // //   useEffect(() => {
// // // //     const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));
// // // //     if (!loggedUser || loggedUser.role !== 'business') {
// // // //       navigate('/login');
// // // //     } else {
// // // //       setUser(loggedUser);
// // // //     }
// // // //   }, []);

// // // //   return (
// // // //     <div style={{ padding: '20px' }}>
// // // //       <h2>Welcome, {user?.businessName || user?.email}</h2>
// // // //       <p>You are logged in as a <strong>Business</strong> user.</p>

// // // //       <div style={{ marginTop: '20px' }}>
// // // //         <button onClick={() => alert('Add Product Clicked')}>Add Product</button>
// // // //         <button onClick={() => alert('Manage Product Clicked')}>Manage Products</button>
// // // //         <button onClick={() => alert('Delete Product Clicked')}>Delete Product</button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default BusinessDashboard;


// // // import { useEffect, useState } from 'react';
// // // import { useNavigate } from 'react-router-dom';
// // // import Header from '../../components/Header';

// // // function BusinessDashboard() {
// // //   const [user, setUser] = useState(null);
// // //   const [form, setForm] = useState({ name: '', description: '', price: '' });
// // //   const [products, setProducts] = useState([]);
// // //   const navigate = useNavigate();

// // //   useEffect(() => {
// // //     const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));
// // //     if (!loggedUser || loggedUser.role !== 'business') {
// // //       navigate('/login');
// // //     } else {
// // //       setUser(loggedUser);
// // //       const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
// // //       setProducts(storedProducts);
// // //     }
// // //   }, []);

// // //   const handleChange = (e) => {
// // //     setForm({ ...form, [e.target.name]: e.target.value });
// // //   };

// // //   const handleAddProduct = (e) => {
// // //     e.preventDefault();

// // //     const newProduct = {
// // //       ...form,
// // //       id: Date.now(),
// // //       owner: user.email,
// // //       price: Number(form.price),
// // //     };

// // //     const updatedProducts = [...products, newProduct];
// // //     setProducts(updatedProducts);
// // //     localStorage.setItem('products', JSON.stringify(updatedProducts));

// // //     setForm({ name: '', description: '', price: '' });
// // //     alert('Product added!');
// // //   };

// // //   const handleDeleteProduct = (id) => {
// // //     const filtered = products.filter((p) => p.id !== id);
// // //     setProducts(filtered);
// // //     localStorage.setItem('products', JSON.stringify(filtered));
// // //   };

// // //   return (
// // //     <>
// // //       <Header />
// // //       <div className="container fade-in">
// // //         <h2>Welcome, {user?.businessName || user?.email}</h2>
// // //         <p>You are logged in as a <strong>Business</strong> user.</p>

// // //         <h3 style={{ marginTop: '30px' }}>Add Product</h3>
// // //         <form onSubmit={handleAddProduct}>
// // //           <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
// // //           <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
// // //           <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
// // //           <button type="submit">Add Product</button>
// // //         </form>

// // //         <h3 style={{ marginTop: '40px' }}>Your Products</h3>
// // //         <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
// // //           {products.filter(p => p.owner === user.email).map((product) => (
// // //             <div key={product.id} style={{
// // //               border: '1px solid #ccc',
// // //               padding: '10px',
// // //               width: '220px',
// // //               borderRadius: '6px'
// // //             }}>
// // //               <h4>{product.name}</h4>
// // //               <p>{product.description}</p>
// // //               <p><strong>₹{product.price}</strong></p>
// // //               <button style={{ backgroundColor: '#e53e3e' }} onClick={() => handleDeleteProduct(product.id)}>
// // //                 Delete
// // //               </button>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // }

// // // export default BusinessDashboard;


// // import { useEffect, useState } from 'react';
// // import Header from '../../components/Header';

// // function BusinessDashboard() {
// //   const [user, setUser] = useState(null);

// //   useEffect(() => {
// //     const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
// //     setUser(loggedInUser);
// //     document.body.style.margin = 0;
// //     document.body.style.fontFamily = "'Segoe UI', sans-serif";
// //     document.body.style.backgroundColor = '#f8f9fa';
// //   }, []);

// //   const styles = {
// //     wrapper: {
// //       minHeight: '100vh',
// //         width: '100vw',
// //     //   padding: '30px 20px',
// //       display: 'flex',
// //       flexDirection: 'column',
// //       alignItems: 'center',
// //     },
// //     title: {
// //       fontSize: '2rem',
// //       marginBottom: '10px',
// //       fontWeight: '600',
// //     },
// //     subtitle: {
// //       marginBottom: '30px',
// //       fontSize: '1rem',
// //       color: '#555',
// //     },
// //     btnGroup: {
// //       display: 'flex',
// //       flexWrap: 'wrap',
// //       gap: '15px',
// //       justifyContent: 'center',
// //     },
// //     button: {
// //       padding: '12px 20px',
// //       fontSize: '16px',
// //       backgroundColor: '#4e8cff',
// //       color: '#fff',
// //       border: 'none',
// //       borderRadius: '6px',
// //       cursor: 'pointer',
// //       transition: 'background-color 0.2s ease',
// //     },
// //   };

// //   return (
// //     <>
// //       <Header />
// //       <div style={styles.wrapper}>
// //         <h2 style={styles.title}>
// //           Welcome, {user?.email}
// //         </h2>
// //         <p style={styles.subtitle}>You are logged in as a <strong>Business</strong> user.</p>

// //         <div style={styles.btnGroup}>
// //           <button style={styles.button}>Add Product</button>
// //           <button style={styles.button}>Manage Product</button>
// //           <button style={styles.button}>Delete Product</button>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default BusinessDashboard;


// // import { useState, useEffect } from 'react';
// // import Header from '../../components/Header';

// // function BusinessDashboard() {
// //   const [products, setProducts] = useState([]);
// //   const [form, setForm] = useState({ name: '', description: '', price: '', id: null });

// //   useEffect(() => {
// //     document.body.style.margin = 0;
// //     document.body.style.fontFamily = "'Segoe UI', sans-serif";
// //     document.body.style.backgroundColor = '#f9f9f9';
// //   }, []);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (form.id) {
// //       const updated = products.map((p) =>
// //         p.id === form.id ? { ...form } : p
// //       );
// //       setProducts(updated);
// //     } else {
// //       setProducts([...products, { ...form, id: Date.now() }]);
// //     }
// //     setForm({ name: '', description: '', price: '', id: null });
// //   };

// //   const handleEdit = (product) => {
// //     setForm(product);
// //   };

// //   const handleDelete = (id) => {
// //     const filtered = products.filter((p) => p.id !== id);
// //     setProducts(filtered);
// //   };

// //   const styles = {
// //     container: {
// //       display: 'flex',
// //       height: '100vh',
// //       width: '100vw',
// //     },
// //     sidebar: {
// //       width: '240px',
// //       backgroundColor: '#96a1b4ff',
// //       padding: '20px',
// //       color: '#fff',
// //       fontWeight: 'bold',
// //     },
// //     main: {
// //       flex: 1,
// //       padding: '30px',
// //       backgroundColor: '#f2f2f2',
// //     },
// //     navItem: {
// //       marginBottom: '20px',
// //       cursor: 'pointer',
// //     },
// //     form: {
// //       background: '#fff',
// //       padding: '20px',
// //       borderRadius: '10px',
// //       boxShadow: '0 0 10px rgba(0,0,0,0.05)',
// //       marginBottom: '30px',
// //       maxWidth: '500px',
// //     },
// //     input: {
// //       width: '100%',
// //       padding: '10px',
// //       marginBottom: '15px',
// //       border: '1px solid #ddd',
// //       borderRadius: '5px',
// //     },
// //     button: {
// //       background: '#4e8cff',
// //       color: '#fff',
// //       padding: '10px 20px',
// //       border: 'none',
// //       borderRadius: '5px',
// //       cursor: 'pointer',
// //     },
// //     productCard: {
// //       background: '#fff',
// //       padding: '15px',
// //       borderRadius: '8px',
// //       marginBottom: '15px',
// //       boxShadow: '0 0 6px rgba(0,0,0,0.05)',
// //       display: 'flex',
// //       justifyContent: 'space-between',
// //       alignItems: 'center',
// //     },
// //     cardText: {
// //       flex: 1,
// //     },
// //     cardButtons: {
// //       display: 'flex',
// //       gap: '10px',
// //     },
// //     editBtn: {
// //       backgroundColor: '#ffa500',
// //       color: '#fff',
// //       padding: '6px 10px',
// //       border: 'none',
// //       borderRadius: '4px',
// //       cursor: 'pointer',
// //     },
// //     deleteBtn: {
// //       backgroundColor: '#ff4d4f',
// //       color: '#fff',
// //       padding: '6px 10px',
// //       border: 'none',
// //       borderRadius: '4px',
// //       cursor: 'pointer',
// //     },
// //   };

// //   return (
// //     <>
// //       <Header />
// //       <div style={styles.container}>
// //         {/* Sidebar */}
// //         <div style={styles.sidebar}>
// //           <div style={styles.navItem}>Add Product</div>
// //           <div style={styles.navItem}>Manage Products</div>
// //             <div style={styles.navItem}>Delete Product</div>
// //         </div>

// //         {/* Main Content */}
// //         <div style={styles.main}>
// //           {/* Product Form */}
// //           <form style={styles.form} onSubmit={handleSubmit}>
// //             <h2>{form.id ? 'Edit Product' : 'Add Product'}</h2>
// //             <input
// //               type="text"
// //               placeholder="Product Name"
// //               name="name"
// //               value={form.name}
// //               onChange={handleChange}
// //               style={styles.input}
// //               required
// //             />
// //             <input
// //               type="text"
// //               placeholder="Description"
// //               name="description"
// //               value={form.description}
// //               onChange={handleChange}
// //               style={styles.input}
// //               required
// //             />
// //             <input
// //               type="number"
// //               placeholder="Price"
// //               name="price"
// //               value={form.price}
// //               onChange={handleChange}
// //               style={styles.input}
// //               required
// //             />
// //             <button style={styles.button} type="submit">
// //               {form.id ? 'Update' : 'Add'} Product
// //             </button>
// //           </form>

// //           {/* Product List */}
// //           {products.map((p) => (
// //             <div key={p.id} style={styles.productCard}>
// //               <div style={styles.cardText}>
// //                 <h4>{p.name}</h4>
// //                 <p>{p.description}</p>
// //                 <p>₹{p.price}</p>
// //               </div>
// //               <div style={styles.cardButtons}>
// //                 <button style={styles.editBtn} onClick={() => handleEdit(p)}>
// //                   Edit
// //                 </button>
// //                 <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>
// //                   Delete
// //                 </button>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default BusinessDashboard;

// import { useState, useEffect } from 'react';
// import Header from '../../components/Header';

// function BusinessDashboard() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({ name: '', description: '', price: '', id: null });

//   // Load from localStorage on mount
//   useEffect(() => {
//     const saved = localStorage.getItem('businessProducts');
//     if (saved) {
//       setProducts(JSON.parse(saved));
//     }

//     document.body.style.margin = 0;
//     document.body.style.fontFamily = "'Segoe UI', sans-serif";
//     document.body.style.backgroundColor = '#f9f9f9';
//   }, []);

//   // Save to localStorage whenever products update
//   useEffect(() => {
//     localStorage.setItem('businessProducts', JSON.stringify(products));
//   }, [products]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (form.id) {
//       const updated = products.map((p) => (p.id === form.id ? { ...form } : p));
//       setProducts(updated);
//     } else {
//       setProducts([...products, { ...form, id: Date.now() }]);
//     }
//     setForm({ name: '', description: '', price: '', id: null });
//   };

//   const handleEdit = (product) => {
//     setForm(product);
//   };

//   const handleDelete = (id) => {
//     const filtered = products.filter((p) => p.id !== id);
//     setProducts(filtered);
//   };

//   const styles = {
//     container: {
//       display: 'flex',
//       height: '100vh',
//       width: '100vw',
//     },
//     sidebar: {
//       width: '240px',
//       backgroundColor: '#96a1b4ff',
//       padding: '20px',
//       color: '#fff',
//       fontWeight: 'bold',
//     },
//     main: {
//       flex: 1,
//       padding: '30px',
//       backgroundColor: '#f2f2f2',
//       overflowY: 'auto',
//     },
//     navItem: {
//       marginBottom: '20px',
//       cursor: 'pointer',
//     },
//     form: {
//       background: '#fff',
//       padding: '20px',
//       borderRadius: '10px',
//       boxShadow: '0 0 10px rgba(0,0,0,0.05)',
//       marginBottom: '30px',
//       maxWidth: '500px',
//     },
//     input: {
//       width: '100%',
//       padding: '10px',
//       marginBottom: '15px',
//       border: '1px solid #ddd',
//       borderRadius: '5px',
//     },
//     button: {
//       background: '#4e8cff',
//       color: '#fff',
//       padding: '10px 20px',
//       border: 'none',
//       borderRadius: '5px',
//       cursor: 'pointer',
//     },
//     productCard: {
//       background: '#fff',
//       padding: '15px',
//       borderRadius: '8px',
//       marginBottom: '15px',
//       boxShadow: '0 0 6px rgba(0,0,0,0.05)',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//     },
//     cardText: {
//       flex: 1,
//     },
//     cardButtons: {
//       display: 'flex',
//       gap: '10px',
//     },
//     editBtn: {
//       backgroundColor: '#ffa500',
//       color: '#fff',
//       padding: '6px 10px',
//       border: 'none',
//       borderRadius: '4px',
//       cursor: 'pointer',
//     },
//     deleteBtn: {
//       backgroundColor: '#ff4d4f',
//       color: '#fff',
//       padding: '6px 10px',
//       border: 'none',
//       borderRadius: '4px',
//       cursor: 'pointer',
//     },
//   };

//   return (
//     <>
//       <Header />
//       <div style={styles.container}>
//         {/* Sidebar */}
//         <div style={styles.sidebar}>
//           <div style={styles.navItem}>Add Product</div>
//           <div style={styles.navItem}>Manage Products</div>
//           <div style={styles.navItem}>Delete Product</div>
//         </div>

//         {/* Main Content */}
//         <div style={styles.main}>
//           {/* Product Form */}
//           <form style={styles.form} onSubmit={handleSubmit}>
//             <h2>{form.id ? 'Edit Product' : 'Add Product'}</h2>
//             <input
//               type="text"
//               placeholder="Product Name"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               style={styles.input}
//               required
//             />
//             <input
//               type="text"
//               placeholder="Description"
//               name="description"
//               value={form.description}
//               onChange={handleChange}
//               style={styles.input}
//               required
//             />
//             <input
//               type="number"
//               placeholder="Price"
//               name="price"
//               value={form.price}
//               onChange={handleChange}
//               style={styles.input}
//               required
//             />
//             <button style={styles.button} type="submit">
//               {form.id ? 'Update' : 'Add'} Product
//             </button>
//           </form>

//           {/* Product List */}
//           {products.map((p) => (
//             <div key={p.id} style={styles.productCard}>
//               <div style={styles.cardText}>
//                 <h4>{p.name}</h4>
//                 <p>{p.description}</p>
//                 <p>₹{p.price}</p>
//               </div>
//               <div style={styles.cardButtons}>
//                 <button style={styles.editBtn} onClick={() => handleEdit(p)}>
//                   Edit
//                 </button>
//                 <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default BusinessDashboard;


import { useState, useEffect } from 'react';
import Header from '../../components/Header';

function BusinessDashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '', id: null });
  const [userId, setUserId] = useState('');

  // ✅ Use 'loggedInUser' instead of 'user'
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (user?.email) {
      setUserId(user.email);
      const saved = localStorage.getItem(`products_${user.email}`);
      if (saved) {
        setProducts(JSON.parse(saved));
      }
    }

    document.body.style.margin = 0;
    document.body.style.fontFamily = "'Segoe UI', sans-serif";
    document.body.style.backgroundColor = '#f9f9f9';
  }, []);

  // Save products based on user
  useEffect(() => {
    if (userId) {
      localStorage.setItem(`products_${userId}`, JSON.stringify(products));
    }
  }, [products, userId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image' && files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => {
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(files[0]);
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      const updated = products.map((p) => (p.id === form.id ? { ...form } : p));
      setProducts(updated);
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', description: '', price: '', image: '', id: null });
  };

  const handleEdit = (product) => {
    setForm(product);
  };

  const handleDelete = (id) => {
    const filtered = products.filter((p) => p.id !== id);
    setProducts(filtered);
  };

  const styles = {
    container: {
      display: 'flex',
      height: '100vh',
      width: '100vw',
    },
    sidebar: {
      width: '240px',
      backgroundColor: '#f3d4a0',
      padding: '20px',
      color: '#fff',
      fontWeight: 'bold',
      
    },
    main: {
      flex: 1,
      padding: '30px',
      backgroundColor: '#f2f2f2',
      overflowY: 'auto',
    },
    navItem: {
      marginBottom: '20px',
      cursor: 'pointer',
      color: '#050505ff',
      fontSize: '20px',
    },
    form: {
      background: '#fff',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0,0,0,0.05)',
      marginBottom: '30px',
      maxWidth: '500px',
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
    },
    button: {
      background: '#4e8cff',
      color: '#fff',
      padding: '10px 20px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
    },
    productCard: {
      background: '#fff',
      padding: '15px',
      borderRadius: '8px',
      marginBottom: '15px',
      boxShadow: '0 0 6px rgba(0,0,0,0.05)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardText: {
      flex: 1,
    },
    productImage: {
      width: '100px',
      height: '100px',
      objectFit: 'cover',
      marginRight: '15px',
      borderRadius: '8px',
    },
    cardButtons: {
      display: 'flex',
      gap: '10px',
    },
    editBtn: {
      backgroundColor: '#ffa500',
      color: '#fff',
      padding: '6px 10px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    deleteBtn: {
      backgroundColor: '#ff4d4f',
      color: '#fff',
      padding: '6px 10px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
  };

  return (
    <>
      <Header />
      <div style={styles.container}>
        <div style={styles.sidebar}>
          <div style={styles.navItem}>Add Product</div>
          {/* <div style={styles.navItem}>Manage Products</div>
          <div style={styles.navItem}>Delete Product</div> */}
        </div>

        <div style={styles.main}>
          <form style={styles.form} onSubmit={handleSubmit}>
            <h2>{form.id ? 'Edit Product' : 'Add Product'}</h2>
            <input
              type="text"
              placeholder="Product Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="text"
              placeholder="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="number"
              placeholder="Price"
              name="price"
              value={form.price}
              onChange={handleChange}
              style={styles.input}
              required
            />
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              style={styles.input}
            />
            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                style={{ width: '100px', height: '100px', marginBottom: '10px', borderRadius: '8px' }}
              />
            )}
            <button style={styles.button} type="submit">
              {form.id ? 'Update' : 'Add'} Product
            </button>
          </form>

          {products.map((p) => (
            <div key={p.id} style={styles.productCard}>
              {p.image && <img src={p.image} alt={p.name} style={styles.productImage} />}
              <div style={styles.cardText}>
                <h4>{p.name}</h4>
                <p>{p.description}</p>
                <p>₹{p.price}</p>
              </div>
              <div style={styles.cardButtons}>
                <button style={styles.editBtn} onClick={() => handleEdit(p)}>Edit</button>
                <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default BusinessDashboard;
