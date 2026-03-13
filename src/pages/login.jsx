// src/pages/Login.js
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Person, Lock, Envelope, Eye, EyeSlash, Google, Facebook } from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css'; // Import custom CSS for styling

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simple validation
    if (!email || !password) {
      setError('Tafadhali jaza barua pepe na nenosiri');
      setLoading(false);
      return;
    }

    // Simulate login - Replace with actual API call
    setTimeout(() => {
      // Mock successful login
      if (email === 'test@example.com' && password === 'password') {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify({ email, name: 'John Doe' }));
        navigate('/');
      } else {
        setError('Barua pepe au nenosiri si sahihi');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="login-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="login-card">
              <Card.Body className="p-4 p-lg-5">
                {/* Logo na Header */}
                <div className="text-center mb-4">
                  <h2 className="login-title">Karibu Tena</h2>
                  <p className="login-subtitle">
                    Ingia kuendelea na BongoHookUp
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <Alert variant="danger" className="mb-4">
                    {error}
                  </Alert>
                )}

                {/* Login Form */}
                <Form onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <Form.Group className="mb-4">
                    <Form.Label className="form-label">
                      <Envelope className="me-2" size={16} />
                      Barua Pepe
                    </Form.Label>
                    <div className="input-group-custom">
                      <Form.Control
                        type="email"
                        placeholder="Ingiza barua pepe yako"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                        disabled={loading}
                      />
                    </div>
                  </Form.Group>

                  {/* Password Field */}
                  <Form.Group className="mb-4">
                    <Form.Label className="form-label">
                      <Lock className="me-2" size={16} />
                      Nenosiri
                    </Form.Label>
                    <div className="input-group-custom password-input">
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Ingiza nenosiri lako"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input"
                        disabled={loading}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </Form.Group>

                  {/* Remember Me & Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Form.Check
                      type="checkbox"
                      id="rememberMe"
                      label="Nikumbuke"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="remember-check"
                    />
                    <Link to="/password-reset" className="forgot-link">
                      Umesahau nenosiri?
                    </Link>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="login-btn w-100 mb-4"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Inaingia...
                      </>
                    ) : (
                      <>
                        <Person className="me-2" size={18} />
                        Ingia
                      </>
                    )}
                  </Button>

                  {/* Social Login */}
                  <div className="social-login">
                    <p className="divider">
                      <span>Au ingia kwa</span>
                    </p>
                    
                    <div className="social-buttons">
                      <Button variant="outline-secondary" className="social-btn google">
                        <Google size={18} className="me-2" />
                        Google
                      </Button>
                      <Button variant="outline-secondary" className="social-btn facebook">
                        <Facebook size={18} className="me-2" />
                        Facebook
                      </Button>
                    </div>
                  </div>

                  {/* Register Link */}
                  <div className="text-center mt-4">
                    <p className="register-text">
                      Huna akaunti?{' '}
                      <Link to="/register" className="register-link">
                        Jisajili hapa
                      </Link>
                    </p>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;