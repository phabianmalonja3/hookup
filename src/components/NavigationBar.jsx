// src/components/NavigationBar.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, Button } from 'react-bootstrap';
import { 
  Heart, 
  ChatDots, 
  Bell, 
  Person, 
  Search,
  List,
  X,
  GeoAlt,
  Telephone,
  Whatsapp
} from 'react-bootstrap-icons';
import ThemeToggle from './ThemeToggle';
import '../NavigationBar.css'; // Fixed: Correct path (./ not ../)

function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications] = useState(3);
  const [messages] = useState(5);
  const [favorites] = useState(2);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check login status
  useEffect(() => {
    const user = localStorage.getItem('isAuthenticated');
    setIsLoggedIn(!!user);
  }, []);

  // Close mobile menu when window resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setShowMobileMenu(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* ============================================ */}
      {/* TOP BAR - Contact Info & Stats */}
      {/* ============================================ */}
      <div className="top-bar">
        <Container className="d-flex justify-content-between align-items-center">
          {/* Left Side - Contact Info */}
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex align-items-center">
              <Telephone size={14} className="me-2 text-danger" />
              <span>+255 123 456 789</span>
            </div>
            <div className="d-flex align-items-center">
              <Whatsapp size={14} className="me-2 text-success" />
              <span>+255 789 123 456</span>
            </div>
            <div className="d-flex align-items-center">
              <GeoAlt size={14} className="me-2 text-danger" />
              <span>Dar es Salaam</span>
            </div>
          </div>

          {/* Right Side - Stats & Theme Toggle */}
          <div className="d-flex align-items-center gap-3">
            <span className="text-danger">New members: 28</span>
            <span>|</span>
            <span>Online now: 1,024</span>
            <ThemeToggle />
          </div>
        </Container>
      </div>

      {/* ============================================ */}
      {/* MAIN NAVIGATION BAR */}
      {/* ============================================ */}
      <Navbar 
        expand="lg" 
        className={`main-navbar ${scrolled ? 'scrolled' : ''}`}
        expanded={showMobileMenu}
      >
        <Container>
          {/* ---------------------------------------- */}
          {/* LOGO */}
          {/* ---------------------------------------- */}
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <span className="logo">
              Bongo<span className="logo-highlight">HookUp</span>
            </span>
          </Navbar.Brand>

          {/* ---------------------------------------- */}
          {/* MOBILE TOGGLE - With Theme Toggle */}
          {/* ---------------------------------------- */}
          <div className="d-flex align-items-center gap-2 d-lg-none">
            <ThemeToggle />
            <Button
              variant="link"
              className="mobile-toggle"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Toggle menu"
            >
              {showMobileMenu ? <X size={24} /> : <List size={24} />}
            </Button>
          </div>

          {/* ======================================== */}
          {/* COLLAPSIBLE MENU - Mobile/Desktop */}
          {/* ======================================== */}
          <Navbar.Collapse in={showMobileMenu} id="main-navbar">
            
            {/* -------------------------------------- */}
            {/* SECTION 1: MAIN NAVIGATION LINKS */}
            {/* -------------------------------------- */}
            <Nav className="mx-auto mb-2 mb-lg-0">
              <Nav.Link as={Link} to="/" onClick={() => setShowMobileMenu(false)}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/browse" onClick={() => setShowMobileMenu(false)}>
                Browse
              </Nav.Link>
              <Nav.Link as={Link} to="/sugar-mumy" onClick={() => setShowMobileMenu(false)}>
                Sugar
              </Nav.Link>
              <Nav.Link as={Link} to="/massage" onClick={() => setShowMobileMenu(false)}>
                Massage
              </Nav.Link>
              <Nav.Link as={Link} to="/pricing" onClick={() => setShowMobileMenu(false)}>
                Pricing
              </Nav.Link>
            </Nav>

            {/* -------------------------------------- */}
            {/* SECTION 2: RIGHT SIDE ICONS & ACTIONS */}
            {/* -------------------------------------- */}
            <div className="d-flex align-items-center gap-2">
              
              {/* ----- ICON: FAVORITES ----- */}
              <Button 
                as={Link} 
                to="/favorites" 
                variant="link" 
                className="nav-icon position-relative"
                onClick={() => setShowMobileMenu(false)}
                aria-label="Favorites"
              >
                <Heart size={18} /> {/* FIXED: Changed from 58 to 18 */}
                {favorites > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {favorites}
                  </Badge>
                )}
              </Button>

              {/* ----- ICON: MESSAGES ----- */}
              <Button 
                as={Link} 
                to="/messages" 
                variant="link" 
                className="nav-icon position-relative"
                onClick={() => setShowMobileMenu(false)}
                aria-label="Messages"
              >
                <ChatDots size={18} />
                {messages > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {messages}
                  </Badge>
                )}
              </Button>

              {/* ----- ICON: NOTIFICATIONS ----- */}
              <Button 
                as={Link} 
                to="/notifications" 
                variant="link" 
                className="nav-icon position-relative"
                onClick={() => setShowMobileMenu(false)}
                aria-label="Notifications"
              >
                <Bell size={18} />
                {notifications > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {notifications}
                  </Badge>
                )}
              </Button>

              {/* ----- USER ACTIONS (CONDITIONAL) ----- */}
              {isLoggedIn ? (
                /* CASE 1: User is Logged In */
                <Button 
                  as={Link}
                  to="/profile"
                  variant="outline-light" 
                  size="sm" 
                  className="profile-btn"
                  onClick={() => setShowMobileMenu(false)}
                  aria-label="Profile"
                >
                  <Person size={18} className="me-2" />
                  Profile
                </Button>
              ) : (
                /* CASE 2: User is Guest */
                <div className="d-flex align-items-center gap-2">
                  <Button 
                    as={Link}
                    to="/login"
                    variant="outline-light" 
                    size="sm" 
                    className="login-btn"
                    onClick={() => setShowMobileMenu(false)}
                    aria-label="Login"
                  >
                    Login
                  </Button>
                  
                  <Button 
                    as={Link}
                    to="/join"
                    variant="danger" 
                    size="sm" 
                    className="register-btn"
                    onClick={() => setShowMobileMenu(false)}
                    aria-label="Join"
                  >
                    Join
                  </Button>
                </div>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavigationBar;