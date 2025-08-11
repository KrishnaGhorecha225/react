
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Register from './pages/Register';
// import Login from './pages/Login';
// import BusinessDashboard from './pages/Dashboard/BusinessDashboard';
// import SellerDashboard from './pages/Dashboard/SellerDashboard';
// import NotFound from './pages/NotFound';

// function App() {
//   return (
    
    
//     <BrowserRouter>
//       <Routes>
//       {/* <Route path="/" element={<Home />} /> */}
//       <Route path="/" element={<Register />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/business-dashboard" element={<BusinessDashboard />} />
//       <Route path="/seller-dashboard" element={<SellerDashboard />} />
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import { Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import BusinessDashboard from './pages/Dashboard/BusinessDashboard';
import SellerDashboard from './pages/Dashboard/SellerDashboard';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/business-dashboard" element={<BusinessDashboard />} />
      <Route path="/seller-dashboard" element={<SellerDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />;
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
