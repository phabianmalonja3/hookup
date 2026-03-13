// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // BrowserRouter, not Router
import NavigationBar from './components/NavigationBar';
// import Register from './pages/register';
import Login from './pages/login';
import Home from './pages/Home';
import ForgotPassword from './pages/password-forgot';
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
          {/* <Route path="/register" element={<Register />} /> */}
          {/* other routes */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;