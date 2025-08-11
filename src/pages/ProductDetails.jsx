// // import { useParams, useNavigate } from "react-router-dom";
// // import { useEffect, useState } from "react";

// // function ProductDetails() {
// //   const { id } = useParams(); // product ID from URL
// //   const navigate = useNavigate();
// //   const [product, setProduct] = useState(null);

// //   useEffect(() => {
// //     const allKeys = Object.keys(localStorage);
// //     const productKeys = allKeys.filter((key) => key.startsWith("products_"));

// //     let foundProduct = null;
// //     for (let key of productKeys) {
// //       try {
// //         const productList = JSON.parse(localStorage.getItem(key));
// //         if (Array.isArray(productList)) {
// //           foundProduct = productList.find((p) => String(p.id) === id);
// //           if (foundProduct) break;
// //         }
// //       } catch (err) {
// //         console.error("Error parsing product", err);
// //       }
// //     }
// //     setProduct(foundProduct);
// //   }, [id]);

// //   if (!product) {
// //     return (
// //       <div style={styles.page}>
// //         <p>Loading product details...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div style={styles.page}>
// //       <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

// //       <div style={styles.container}>
// //         {/* IMAGE SECTION */}
// //         <div style={styles.imageWrapper}>
// //           <img src={product.image} alt={product.name} style={styles.image} />
// //         </div>

// //         {/* DETAILS SECTION */}
// //         <div style={styles.details}>
// //           <h1 style={styles.title}>{product.name}</h1>
// //           <p style={styles.price}>₹{product.price}</p>
// //           <p style={styles.description}>
// //             {product.description || "No description available for this product."}
// //           </p>

// //           <div style={styles.buttons}>
// //             <button style={styles.buyBtn}>Buy Now</button>
// //             <button style={styles.cartBtn}>Add to Cart</button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   page: {
// //     fontFamily: "'Poppins', sans-serif",
// //     padding: "40px 80px",
// //     backgroundColor: "#fdfdfd",
// //   },
// //   backBtn: {
// //     marginBottom: "20px",
// //     background: "none",
// //     border: "none",
// //     fontSize: "16px",
// //     cursor: "pointer",
// //     color: "#555",
// //   },
// //   container: {
// //     display: "flex",
// //     gap: "50px",
// //     flexWrap: "wrap",
// //     alignItems: "flex-start",
// //   },
// //   imageWrapper: {
// //     flex: "1",
// //     minWidth: "300px",
// //     maxWidth: "450px",
// //     backgroundColor: "#fff",
// //     borderRadius: "10px",
// //     padding: "20px",
// //     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
// //   },
// //   image: {
// //     width: "100%",
// //     height: "auto",
// //     objectFit: "contain",
// //     borderRadius: "8px",
// //   },
// //   details: {
// //     flex: "1",
// //     minWidth: "300px",
// //   },
// //   title: {
// //     fontSize: "28px",
// //     fontWeight: "bold",
// //     marginBottom: "10px",
// //   },
// //   price: {
// //     fontSize: "22px",
// //     color: "#f6b500",
// //     fontWeight: "bold",
// //     marginBottom: "20px",
// //   },
// //   description: {
// //     fontSize: "15px",
// //     color: "#555",
// //     lineHeight: "1.6",
// //     marginBottom: "30px",
// //   },
// //   buttons: {
// //     display: "flex",
// //     gap: "15px",
// //   },
// //   buyBtn: {
// //     backgroundColor: "#f6b500",
// //     color: "#fff",
// //     border: "none",
// //     padding: "12px 24px",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //     fontWeight: "bold",
// //   },
// //   cartBtn: {
// //     backgroundColor: "#fff",
// //     border: "1px solid #ccc",
// //     padding: "12px 24px",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //   },
// // };

// // export default ProductDetails;


// // import { useParams, useNavigate } from "react-router-dom";
// // import { useEffect, useState } from "react";

// // function ProductDetails() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();
// //   const [product, setProduct] = useState(null);
// //   const [selectedImage, setSelectedImage] = useState("");
// //   const [quantity, setQuantity] = useState(1);

// //   useEffect(() => {
// //     const allKeys = Object.keys(localStorage);
// //     const productKeys = allKeys.filter((key) => key.startsWith("products_"));

// //     let foundProduct = null;
// //     for (let key of productKeys) {
// //       try {
// //         const productList = JSON.parse(localStorage.getItem(key));
// //         if (Array.isArray(productList)) {
// //           foundProduct = productList.find((p) => String(p.id) === id);
// //           if (foundProduct) break;
// //         }
// //       } catch (err) {
// //         console.error("Error parsing product", err);
// //       }
// //     }

// //     if (foundProduct) {
// //       setProduct(foundProduct);
// //       setSelectedImage(foundProduct.images?.[0] || foundProduct.image);
// //     }
// //   }, [id]);

// //   if (!product) {
// //     return (
// //       <div style={styles.page}>
// //         <p>Loading product details...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div style={styles.page}>
// //       {/* BACK BUTTON */}
// //       <button style={styles.backBtn} onClick={() => navigate(-1)}>
// //         ← Back
// //       </button>

// //       <div style={styles.container}>
// //         {/* IMAGE GALLERY */}
// //         <div style={styles.imageSection}>
// //           <img src={selectedImage} alt={product.name} style={styles.mainImage} />

// //           <div style={styles.thumbnailContainer}>
// //             {product.images?.map((img, i) => (
// //               <img
// //                 key={i}
// //                 src={img}
// //                 alt={`thumb-${i}`}
// //                 style={{
// //                   ...styles.thumbnail,
// //                   border:
// //                     selectedImage === img
// //                       ? "2px solid #f6b500"
// //                       : "1px solid #ddd",
// //                 }}
// //                 onClick={() => setSelectedImage(img)}
// //               />
// //             ))}
// //           </div>
// //         </div>

// //         {/* PRODUCT INFO */}
// //         <div style={styles.details}>
// //           <h1 style={styles.title}>{product.name}</h1>
// //           <p style={styles.rating}>⭐⭐⭐⭐⭐ (4.9)</p>
// //           <p style={styles.price}>₹{product.price}</p>

// //           {/* SIZE OPTIONS */}
// //           <div>
// //             <p style={styles.sectionTitle}>Available Size</p>
// //             <div style={styles.optionGroup}>
// //               {["S", "M", "L"].map((size) => (
// //                 <button key={size} style={styles.optionBtn}>
// //                   {size}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>

// //           {/* COLOR OPTIONS */}
// //           <div>
// //             <p style={styles.sectionTitle}>Available Color</p>
// //             <div style={styles.optionGroup}>
// //               {["black", "gray"].map((color) => (
// //                 <div
// //                   key={color}
// //                   style={{
// //                     ...styles.colorCircle,
// //                     backgroundColor: color,
// //                   }}
// //                 ></div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* QUANTITY */}
// //           <div style={styles.qtyContainer}>
// //             <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
// //             <span>{quantity}</span>
// //             <button onClick={() => setQuantity(quantity + 1)}>+</button>
// //           </div>

// //           {/* BUTTONS */}
// //           <div style={styles.buttons}>
// //             <button style={styles.cartBtn}>Add to Cart</button>
// //             <button style={styles.buyBtn}>Buy Now</button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   page: {
// //     fontFamily: "'Poppins', sans-serif",
// //     padding: "40px 80px",
// //     backgroundColor: "#fff",
// //   },
// //   backBtn: {
// //     marginBottom: "20px",
// //     background: "none",
// //     border: "none",
// //     fontSize: "16px",
// //     cursor: "pointer",
// //     color: "#555",
// //   },
// //   container: {
// //     display: "flex",
// //     gap: "50px",
// //     flexWrap: "wrap",
// //     alignItems: "flex-start",
// //   },
// //   imageSection: {
// //     flex: "1",
// //     maxWidth: "500px",
// //   },
// //   mainImage: {
// //     width: "100%",
// //     borderRadius: "8px",
// //     boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
// //   },
// //   thumbnailContainer: {
// //     display: "flex",
// //     gap: "10px",
// //     marginTop: "15px",
// //   },
// //   thumbnail: {
// //     width: "80px",
// //     height: "80px",
// //     objectFit: "cover",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //   },
// //   details: {
// //     flex: "1",
// //     minWidth: "300px",
// //   },
// //   title: {
// //     fontSize: "28px",
// //     fontWeight: "bold",
// //     marginBottom: "5px",
// //   },
// //   rating: {
// //     color: "#ffb400",
// //     fontSize: "16px",
// //     marginBottom: "10px",
// //   },
// //   price: {
// //     fontSize: "24px",
// //     color: "#f6b500",
// //     fontWeight: "bold",
// //     marginBottom: "20px",
// //   },
// //   sectionTitle: {
// //     fontWeight: "600",
// //     marginBottom: "5px",
// //   },
// //   optionGroup: {
// //     display: "flex",
// //     gap: "10px",
// //     marginBottom: "15px",
// //   },
// //   optionBtn: {
// //     padding: "8px 14px",
// //     border: "1px solid #ccc",
// //     background: "#fff",
// //     cursor: "pointer",
// //     borderRadius: "4px",
// //   },
// //   colorCircle: {
// //     width: "25px",
// //     height: "25px",
// //     borderRadius: "50%",
// //     cursor: "pointer",
// //     border: "1px solid #ccc",
// //   },
// //   qtyContainer: {
// //     display: "flex",
// //     alignItems: "center",
// //     gap: "10px",
// //     margin: "15px 0",
// //   },
// //   buttons: {
// //     display: "flex",
// //     gap: "15px",
// //   },
// //   cartBtn: {
// //     backgroundColor: "#f6b500",
// //     color: "#fff",
// //     border: "none",
// //     padding: "12px 24px",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //     fontWeight: "bold",
// //   },
// //   buyBtn: {
// //     backgroundColor: "#000",
// //     color: "#fff",
// //     border: "none",
// //     padding: "12px 24px",
// //     borderRadius: "6px",
// //     cursor: "pointer",
// //   },
// // };

// // export default ProductDetails;


// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Header from "../components/Header";

// function ProductDetails() {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [product, setProduct] = useState(null);
//     const [selectedImage, setSelectedImage] = useState("");
//     const [quantity, setQuantity] = useState(1);

//     // Rating & reviews
//     const [reviews, setReviews] = useState([]);
//     const [sortType, setSortType] = useState("newest");
//     const [rating, setRating] = useState(0);
//     const [reviewText, setReviewText] = useState("");

//     useEffect(() => {
//         // Load product from localStorage
//         const allKeys = Object.keys(localStorage);
//         const productKeys = allKeys.filter((key) => key.startsWith("products_"));

//         let foundProduct = null;
//         for (let key of productKeys) {
//             try {
//                 const productList = JSON.parse(localStorage.getItem(key));
//                 if (Array.isArray(productList)) {
//                     foundProduct = productList.find((p) => String(p.id) === id);
//                     if (foundProduct) break;
//                 }
//             } catch (err) {
//                 console.error("Error parsing product", err);
//             }
//         }

//         if (foundProduct) {
//             setProduct(foundProduct);
//             setSelectedImage(foundProduct.images?.[0] || foundProduct.image);
//         }

//         // Load reviews from localStorage
//         const storedReviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
//         setReviews(storedReviews);
//     }, [id]);

//     const handleReviewSubmit = () => {
//         if (rating === 0 || reviewText.trim() === "") {
//             alert("Please give a rating and write a review.");
//             return;
//         }

//         const newReview = {
//             id: Date.now(),
//             rating,
//             text: reviewText,
//             date: new Date().toISOString(),
//         };

//         const updatedReviews = [newReview, ...reviews];
//         setReviews(updatedReviews);
//         localStorage.setItem(`reviews_${id}`, JSON.stringify(updatedReviews));
//         setRating(0);
//         setReviewText("");
//     };

//     const sortedReviews = [...reviews].sort((a, b) => {
//         if (sortType === "highest") return b.rating - a.rating;
//         return new Date(b.date) - new Date(a.date); // newest
//     });

//     const averageRating =
//         reviews.length > 0
//             ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
//             : null;

//     if (!product) {
//         return (
//             <div style={styles.page}>
//                 <p>Loading product details...</p>
//             </div>
//         );
//     }

//     return (
//         <div style={styles.page}>
//             <Header />

//             {/* BACK BUTTON */}
//             <button style={styles.backBtn} onClick={() => navigate(-1)}>
//                 ← Back
//             </button>

//             <div style={styles.container}>
//                 {/* IMAGE GALLERY */}
//                 <div style={styles.imageSection}>
//                     <img src={selectedImage} alt={product.name} style={styles.mainImage} />

//                     <div style={styles.thumbnailContainer}>
//                         {product.images?.map((img, i) => (
//                             <img
//                                 key={i}
//                                 src={img}
//                                 alt={`thumb-${i}`}
//                                 style={{
//                                     ...styles.thumbnail,
//                                     border:
//                                         selectedImage === img
//                                             ? "2px solid #f6b500"
//                                             : "1px solid #ddd",
//                                 }}
//                                 onClick={() => setSelectedImage(img)}
//                             />
//                         ))}
//                     </div>
//                 </div>

//                 {/* PRODUCT INFO */}
//                 <div style={styles.details}>
//                     <h1 style={styles.title}>{product.name}</h1>
//                     {averageRating && (
//                         <p style={styles.rating}>
//                             ⭐ {averageRating} ({reviews.length} reviews)
//                         </p>
//                     )}
//                     <p style={styles.price}>₹{product.price}</p>

//                     {/* SIZE OPTIONS */}
//                     <div>
//                         <p style={styles.sectionTitle}>Available Size</p>
//                         <div style={styles.optionGroup}>
//                             {["S", "M", "L"].map((size) => (
//                                 <button key={size} style={styles.optionBtn}>
//                                     {size}
//                                 </button>
//                             ))}
//                         </div>
//                     </div>

//                     {/* COLOR OPTIONS */}
//                     <div>
//                         <p style={styles.sectionTitle}>Available Color</p>
//                         <div style={styles.optionGroup}>
//                             {["black", "gray"].map((color) => (
//                                 <div
//                                     key={color}
//                                     style={{
//                                         ...styles.colorCircle,
//                                         backgroundColor: color,
//                                     }}
//                                 ></div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* QUANTITY */}
//                     <div style={styles.qtyContainer}>
//                         <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
//                         <span>{quantity}</span>
//                         <button onClick={() => setQuantity(quantity + 1)}>+</button>
//                     </div>

//                     {/* BUTTONS */}
//                     <div style={styles.buttons}>
//                         <button style={styles.cartBtn}>Add to Cart</button>
//                         <button style={styles.buyBtn}>Buy Now</button>
//                     </div>
//                 </div>
//             </div>

//             {/* REVIEW SECTION */}
//             <div style={styles.reviewSection}>
//                 <h2>Ratings & Reviews</h2>

//                 {/* Add Review Form */}
//                 <div style={styles.reviewForm}>
//                     <div>
//                         {[1, 2, 3, 4, 5].map((star) => (
//                             <span
//                                 key={star}
//                                 style={{
//                                     fontSize: "22px",
//                                     cursor: "pointer",
//                                     color: star <= rating ? "#ffb400" : "#ccc",
//                                 }}
//                                 onClick={() => setRating(star)}
//                             >
//                                 ★
//                             </span>
//                         ))}
//                     </div>
//                     <textarea
//                         placeholder="Write your review..."
//                         value={reviewText}
//                         onChange={(e) => setReviewText(e.target.value)}
//                         style={styles.textarea}
//                     />
//                     <button style={styles.cartBtn} onClick={handleReviewSubmit}>
//                         Submit Review
//                     </button>
//                 </div>

//                 {/* Sort Options */}
//                 {/* <div style={{ marginTop: "20px" }}>
//                     <label>Sort by: </label>
//                     <select
//                         value={sortType}
//                         onChange={(e) => setSortType(e.target.value)}
//                         style={{ padding: "6px" }}
//                     >
//                         <option value="newest">Newest</option>
//                         <option value="highest">Highest Rating</option>
//                     </select>
//                 </div> */}

//                 {/* Review List */}
//                 <div style={{ marginTop: "20px" }}>
//                     {sortedReviews.length > 0 ? (
//                         sortedReviews.map((r) => (
//                             <div key={r.id} style={styles.reviewCard}>
//                                 <p style={{ margin: 0 }}>
//                                     {"★".repeat(r.rating)}
//                                     {"☆".repeat(5 - r.rating)}
//                                 </p>
//                                 <p style={{ margin: "5px 0" }}>{r.text}</p>
//                                 <small>{new Date(r.date).toLocaleString()}</small>
//                             </div>
//                         ))
//                     ) : (
//                         <p>No reviews yet.</p>
//                     )}
//                 </div>
//             </div>
            
//         </div>
//     );
// }

// const styles = {
//     page: { fontFamily: "'Poppins', sans-serif", padding: "40px 80px", backgroundColor: "#fff" },
//     backBtn: { marginBottom: "20px", background: "none", border: "none", fontSize: "16px", cursor: "pointer", color: "#555" },
//     container: { display: "flex", gap: "50px", flexWrap: "wrap", alignItems: "flex-start" },
//     imageSection: { flex: "1", maxWidth: "500px" },
//     mainImage: { width: "100%", borderRadius: "8px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" },
//     thumbnailContainer: { display: "flex", gap: "10px", marginTop: "15px" },
//     thumbnail: { width: "80px", height: "80px", objectFit: "cover", borderRadius: "6px", cursor: "pointer" },
//     details: { flex: "1", minWidth: "300px" },
//     title: { fontSize: "28px", fontWeight: "bold", marginBottom: "5px" },
//     rating: { color: "#ffb400", fontSize: "16px", marginBottom: "10px" },
//     price: { fontSize: "24px", color: "#f6b500", fontWeight: "bold", marginBottom: "20px" },
//     sectionTitle: { fontWeight: "600", marginBottom: "5px" },
//     optionGroup: { display: "flex", gap: "10px", marginBottom: "15px" },
//     optionBtn: { padding: "8px 14px", border: "1px solid #ccc", background: "#fff", cursor: "pointer", borderRadius: "4px" },
//     colorCircle: { width: "25px", height: "25px", borderRadius: "50%", cursor: "pointer", border: "1px solid #ccc" },
//     qtyContainer: { display: "flex", alignItems: "center", gap: "10px", margin: "15px 0" },
//     buttons: { display: "flex", gap: "15px" },
//     cartBtn: { backgroundColor: "#f6b500", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
//     buyBtn: { backgroundColor: "#000", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "6px", cursor: "pointer" },
//     reviewSection: { marginTop: "40px" },
//     reviewForm: { display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" },
//     textarea: { padding: "8px", minHeight: "80px", border: "1px solid #ccc", borderRadius: "4px" },
//     reviewCard: { background: "#f9f9f9", padding: "10px", borderRadius: "6px", marginBottom: "10px" }
// };

// export default ProductDetails;


import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [reviews, setReviews] = useState([]);
    const [sortType, setSortType] = useState("newest");
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState("");

    useEffect(() => {
        const allKeys = Object.keys(localStorage);
        const productKeys = allKeys.filter((key) => key.startsWith("products_"));
        let foundProduct = null;

        for (let key of productKeys) {
            try {
                const productList = JSON.parse(localStorage.getItem(key));
                if (Array.isArray(productList)) {
                    foundProduct = productList.find((p) => String(p.id) === id);
                    if (foundProduct) break;
                }
            } catch (err) {
                console.error("Error parsing product", err);
            }
        }

        if (foundProduct) {
            setProduct(foundProduct);
            setSelectedImage(foundProduct.images?.[0] || foundProduct.image);
        }

        const storedReviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
        setReviews(storedReviews);
    }, [id]);

    const handleReviewSubmit = () => {
        if (rating === 0 || reviewText.trim() === "") {
            alert("Please give a rating and write a review.");
            return;
        }

        const newReview = {
            id: Date.now(),
            rating,
            text: reviewText,
            date: new Date().toISOString(),
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`reviews_${id}`, JSON.stringify(updatedReviews));
        setRating(0);
        setReviewText("");
    };

    const sortedReviews = [...reviews].sort((a, b) => {
        if (sortType === "highest") return b.rating - a.rating;
        return new Date(b.date) - new Date(a.date);
    });

    const averageRating =
        reviews.length > 0
            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
            : null;

    if (!product) {
        return <div style={styles.page}><p>Loading product details...</p></div>;
    }

    return (
        <div style={styles.page}>
            <Header />

            <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

            <div style={styles.container}>
                {/* IMAGE SECTION */}
                <div style={styles.imageSection}>
                    <img src={selectedImage} alt={product.name} style={styles.mainImage} />
                    <div style={styles.thumbnailContainer}>
                        {product.images?.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={`thumb-${i}`}
                                style={{
                                    ...styles.thumbnail,
                                    border: selectedImage === img
                                        ? "2px solid #f6b500"
                                        : "1px solid #ddd",
                                }}
                                onClick={() => setSelectedImage(img)}
                            />
                        ))}
                    </div>
                </div>

                {/* PRODUCT DETAILS */}
                <div style={styles.details}>
                    <h1 style={styles.title}>{product.name}</h1>
                    {averageRating && (
                        <p style={styles.rating}>⭐ {averageRating} ({reviews.length} reviews)</p>
                    )}
                    <p style={styles.price}>₹{product.price}</p>

                    {/* SIZE OPTIONS */}
                    <p style={styles.sectionTitle}>Available Size</p>
                    <div style={styles.optionGroup}>
                        {["S", "M", "L"].map((size) => (
                            <button key={size} style={styles.optionBtn}>{size}</button>
                        ))}
                    </div>

                    {/* COLOR OPTIONS */}
                    <p style={styles.sectionTitle}>Available Color</p>
                    <div style={styles.optionGroup}>
                        {["black", "gray"].map((color) => (
                            <div key={color} style={{ ...styles.colorCircle, backgroundColor: color }}></div>
                        ))}
                    </div>

                    {/* QUANTITY */}
                    <div style={styles.qtyContainer}>
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)}>+</button>
                    </div>

                    {/* BUTTONS */}
                    <div style={styles.buttons}>
                        <button style={styles.cartBtn}>Add to Cart</button>
                        <button style={styles.buyBtn}>Buy Now</button>
                    </div>
                </div>
            </div>

            {/* REVIEWS */}
            <div style={styles.reviewSection}>
                <h2>Ratings & Reviews</h2>
                <div style={styles.reviewForm}>
                    <div>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <span
                                key={star}
                                style={{
                                    fontSize: "22px",
                                    cursor: "pointer",
                                    color: star <= rating ? "#ffb400" : "#ccc",
                                }}
                                onClick={() => setRating(star)}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                    <textarea
                        placeholder="Write your review..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        style={styles.textarea}
                    />
                    <button style={styles.cartBtn} onClick={handleReviewSubmit}>
                        Submit Review
                    </button>
                </div>

                <div style={{ marginTop: "20px" }}>
                    {sortedReviews.length > 0 ? (
                        sortedReviews.map((r) => (
                            <div key={r.id} style={styles.reviewCard}>
                                <p>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                                <p>{r.text}</p>
                                <small>{new Date(r.date).toLocaleString()}</small>
                            </div>
                        ))
                    ) : (
                        <p>No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

/* STYLES WITH RESPONSIVE MEDIA QUERIES */
const styles = {
    page: {
        fontFamily: "'Poppins', sans-serif",
        padding: "40px 80px",
        backgroundColor: "#fff",
    },
    backBtn: {
        marginBottom: "20px",
        background: "none",
        border: "none",
        fontSize: "16px",
        cursor: "pointer",
        color: "#555",
    },
    container: {
        display: "flex",
        gap: "50px",
        flexWrap: "wrap",
        alignItems: "flex-start",
    },
    imageSection: {
        flex: "1",
        maxWidth: "500px",
        minWidth: "280px",
    },
    mainImage: {
        width: "100%",
        borderRadius: "8px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    },
    thumbnailContainer: {
        display: "flex",
        gap: "10px",
        marginTop: "15px",
        flexWrap: "wrap",
    },
    thumbnail: {
        width: "80px",
        height: "80px",
        objectFit: "cover",
        borderRadius: "6px",
        cursor: "pointer",
    },
    details: {
        flex: "1",
        minWidth: "280px",
    },
    title: {
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "5px",
    },
    rating: {
        color: "#ffb400",
        fontSize: "16px",
        marginBottom: "10px",
    },
    price: {
        fontSize: "24px",
        color: "#f6b500",
        fontWeight: "bold",
        marginBottom: "20px",
    },
    sectionTitle: {
        fontWeight: "600",
        marginBottom: "5px",
    },
    optionGroup: {
        display: "flex",
        gap: "10px",
        marginBottom: "15px",
        flexWrap: "wrap",
    },
    optionBtn: {
        padding: "8px 14px",
        border: "1px solid #ccc",
        background: "#fff",
        cursor: "pointer",
        borderRadius: "4px",
    },
    colorCircle: {
        width: "25px",
        height: "25px",
        borderRadius: "50%",
        cursor: "pointer",
        border: "1px solid #ccc",
    },
    qtyContainer: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        margin: "15px 0",
    },
    buttons: {
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
    },
    cartBtn: {
        backgroundColor: "#f6b500",
        color: "#fff",
        border: "none",
        padding: "12px 24px",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
    },
    buyBtn: {
        backgroundColor: "#000",
        color: "#fff",
        border: "none",
        padding: "12px 24px",
        borderRadius: "6px",
        cursor: "pointer",
    },
    reviewSection: {
        marginTop: "40px",
    },
    reviewForm: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginTop: "10px",
    },
    textarea: {
        padding: "8px",
        minHeight: "80px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        resize: "vertical",
    },
    reviewCard: {
        background: "#f9f9f9",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "10px",
    },

    /* MOBILE FRIENDLY ADJUSTMENTS */
    "@media (max-width: 768px)": {
        page: { padding: "20px" },
        container: { flexDirection: "column" },
        title: { fontSize: "22px" },
        price: { fontSize: "20px" },
        cartBtn: { padding: "10px 20px" },
        buyBtn: { padding: "10px 20px" },
    },
};

export default ProductDetails;
