import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import { useSeoMeta } from './utils/seoMeta.jsx';
import Home from './components/home.jsx';
import CosmoCommunication from './components/cosmoCommunication.jsx';
import ProductAndServices from './components/productAndServices.jsx';
import ContactUs from './components/contactUs.jsx';
import Blog from './components/blog.jsx';
import AdminApp from './admin/AdminApp.jsx';

function AppContent() {
  // This hook must be called inside Router to have access to location
  useSeoMeta();
  
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<CosmoCommunication />} />
      <Route path="/product-and-services" element={<ProductAndServices />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="/" />} /> {/* Redirects all unknown routes to home */}
    </Routes>
  );
}

function App() {
  return (
    <React.Fragment>
      <Router>
        <AppContent />
      </Router>
    </React.Fragment>
  );
}

export default App;
