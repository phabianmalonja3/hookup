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
import ThemeToggle from './ThemeToggle'; // Import ThemeToggle

function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications] = useState(3);
  const [messages] = useState(5);
  const [favorites] = useState(2);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <Container className="d-flex justify-content-between align-items-center">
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
          <div className="d-flex align-items-center gap-3">
            <span className="text-danger">Wanachama wapya: 28</span>
            <span>|</span>
            <span>Hai sasa: 1,024</span>
            
            {/* Theme Toggle - Imeongezwa hapa */}
            <ThemeToggle />
          </div>
        </Container>
      </div>

      {/* Main Navigation */}
      <Navbar 
        expand="lg" 
        className={`main-navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <Container>
          {/* Logo */}
          <Navbar.Brand href="/" className="d-flex align-items-center">
            <span className="logo">
              Bongo<span className="logo-highlight">HookUp</span>
            </span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" className="custom-toggler" />
          
          <Navbar.Collapse id="main-navbar">
            <Nav className="mx-auto">
              <Nav.Link href="/">Nyumbani</Nav.Link>
              <Nav.Link href="/browse">Tafuta</Nav.Link>
              <Nav.Link href="/sugar">Sugar</Nav.Link>
              <Nav.Link href="/massage">Massage</Nav.Link>
              <Nav.Link href="/pricing">Bei</Nav.Link>
            </Nav>

            <div className="d-flex align-items-center gap-2">
              <Button variant="link" className="nav-icon">
                <Search size={18} />
              </Button>
              
              <Button variant="link" className="nav-icon position-relative">
                <Heart size={18} />
                {favorites > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {favorites}
                  </Badge>
                )}
              </Button>

              <Button variant="link" className="nav-icon position-relative">
                <ChatDots size={18} />
                {messages > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {messages}
                  </Badge>
                )}
              </Button>

              <Button variant="link" className="nav-icon position-relative">
                <Bell size={18} />
                {notifications > 0 && (
                  <Badge bg="danger" className="notification-badge">
                    {notifications}
                  </Badge>
                )}
              </Button>

              <Button variant="link" className="nav-icon">
                <Link to="/login" variant="outline-light" size="sm" className="rounded-pill px-4 auth-btn text-decoration-none">
              <Person size={18} />
              </Link>
                
              </Button>
              
              <Button variant="danger" size="sm" className="rounded-pill px-4 auth-btn">
                Jiunge
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavigationBar;