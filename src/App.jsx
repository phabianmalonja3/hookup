// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // BrowserRouter, not Router
import NavigationBar from './components/NavigationBar';
// import Register from './pages/register';
import Login from './pages/login';
import Home from './pages/Home';
import ForgotPassword from './pages/password-forgot';
import Pricing from './pages/Pricing';
import SugarMummy from './pages/sugar-mumy';
import { ToastContainer } from 'react-toastify';

import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import Join from './pages/Join';
import SponsorRegistration from './pages/SponsorRegistration';
import Massage from './pages/Massage';

// ... other imports

function App() {
  return (
    <BrowserRouter> {/* Use BrowserRouter here, not Router */}
      <div className="App">
        <NavigationBar />
        <Routes>
          <Route path="/" index element={<Home />} /> {/* Remove 'index' attribute */}
          <Route path="/login" element={<Login />} />
          <Route path="/password-reset" element={<ForgotPassword />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/join" element={<Join />} />
          <Route path="/sponsor/register"  element={<SponsorRegistration />} />
          <Route path="/massage"  element={<Massage />} />
          
           {/* Assuming Join component is used for registration */}
          
          <Route path="/sugar-mumy" element={<SugarMummy />} />
          <Route path="*" element={<NotFound />} />


          {/* other routes */}
        </Routes>
      </div>

      <ToastContainer 
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;