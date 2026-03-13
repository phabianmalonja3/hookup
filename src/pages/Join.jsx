// src/pages/Join.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, InputGroup } from 'react-bootstrap';
import { 
  Person, 
  Lock, 
  Envelope, 
  Eye, 
  EyeSlash,
  Google,
  Facebook,
  Phone,
  CheckCircle,
  GeoAlt,
  Calendar,
  GenderAmbiguous,
  Heart,
  ShieldCheck
} from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import '../join.css';

function Join() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    gender: '',
    age: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    agreeMarketing: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: form, 2: verification

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Validate form
  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError('Please enter your full name');
      return false;
    }

    if (!formData.email.trim()) {
      setError('Please enter your email');
      return false;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email');
      return false;
    }

    if (!formData.phone.trim()) {
      setError('Please enter your phone number');
      return false;
    }

    if (!formData.location) {
      setError('Please select your location');
      return false;
    }

    if (!formData.gender) {
      setError('Please select your gender');
      return false;
    }

    if (!formData.age) {
      setError('Please enter your age');
      return false;
    }

    if (formData.age < 18) {
      setError('You must be at least 18 years old');
      return false;
    }

    if (!formData.password) {
      setError('Please enter a password');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (!formData.agreeTerms) {
      setError('Please agree to the terms and conditions');
      return false;
    }

    return true;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate registration API call
    setTimeout(() => {
      setSuccess('Registration successful! We sent a verification code to your email.');
      setStep(2);
      setLoading(false);
    }, 1500);
  };

  // Handle verification
  const handleVerification = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate verification
    setTimeout(() => {
      setSuccess('Account verified successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      setLoading(false);
    }, 1500);
  };

  // Locations in Tanzania
  const locations = [
    'Dar es Salaam', 'Arusha', 'Mwanza', 'Mbeya', 'Zanzibar',
    'Dodoma', 'Morogoro', 'Tanga', 'Kilimanjaro', 'Kigoma',
    'Manyara', 'Kagera', 'Ruvuma', 'Rukwa', 'Njombe',
    'Tabora', 'Shinyanga', 'Simiyu', 'Geita', 'Katavi',
    'Songwe', 'Lindi', 'Mtwara', 'Pwani', 'Iringa'
  ];

  return (
    <div className="join-page">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="join-card">
              <Card.Body className="p-5">
                
                {/* Header */}
                <div className="text-center mb-4">
                  <h1 className="join-title">Join BongoHookUp</h1>
                  <p className="join-subtitle">
                    Create your account and start connecting with amazing people
                  </p>
                </div>

                {/* Progress Steps */}
                <div className="progress-steps">
                  <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                    <div className="step-number">{step > 1 ? <CheckCircle size={16} /> : 1}</div>
                    <span className="step-label">Account</span>
                  </div>
                  <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
                  <div className={`step ${step >= 2 ? 'active' : ''}`}>
                    <div className="step-number">2</div>
                    <span className="step-label">Verify</span>
                  </div>
                </div>

                {/* Messages */}
                {error && (
                  <Alert variant="danger" className="mb-4" dismissible onClose={() => setError('')}>
                    {error}
                  </Alert>
                )}
                
                {success && (
                  <Alert variant="success" className="mb-4">
                    <CheckCircle className="me-2" size={18} />
                    {success}
                  </Alert>
                )}

                {/* Step 1: Registration Form */}
                {step === 1 && (
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      {/* Full Name */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Person className="me-2" size={16} />
                            Full Name <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="fullName"
                            placeholder="John Doe"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                          />
                        </Form.Group>
                      </Col>

                      {/* Email */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Envelope className="me-2" size={16} />
                            Email <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      {/* Phone */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Phone className="me-2" size={16} />
                            Phone Number <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            placeholder="+255 712 345 678"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                          />
                        </Form.Group>
                      </Col>

                      {/* Location */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <GeoAlt className="me-2" size={16} />
                            Location <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Select
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                          >
                            <option value="">Select your city</option>
                            {locations.map(loc => (
                              <option key={loc} value={loc}>{loc}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      {/* Gender */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <GenderAmbiguous className="me-2" size={16} />
                            Gender <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                          >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      {/* Age */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Calendar className="me-2" size={16} />
                            Age <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="number"
                            name="age"
                            placeholder="25"
                            value={formData.age}
                            onChange={handleChange}
                            className="form-input"
                            disabled={loading}
                            min="18"
                            max="100"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      {/* Password */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Lock className="me-2" size={16} />
                            Password <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup className="password-input-group">
                            <Form.Control
                              type={showPassword ? 'text' : 'password'}
                              name="password"
                              placeholder="Min. 6 characters"
                              value={formData.password}
                              onChange={handleChange}
                              className="form-input"
                              disabled={loading}
                            />
                            <Button
                              variant="outline-secondary"
                              className="password-toggle"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeSlash size={16} /> : <Eye size={16} />}
                            </Button>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      {/* Confirm Password */}
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="form-label">
                            <Lock className="me-2" size={16} />
                            Confirm Password <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup className="password-input-group">
                            <Form.Control
                              type={showConfirmPassword ? 'text' : 'password'}
                              name="confirmPassword"
                              placeholder="Re-enter password"
                              value={formData.confirmPassword}
                              onChange={handleChange}
                              className="form-input"
                              disabled={loading}
                            />
                            <Button
                              variant="outline-secondary"
                              className="password-toggle"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                              {showConfirmPassword ? <EyeSlash size={16} /> : <Eye size={16} />}
                            </Button>
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    {/* Terms and Conditions */}
                    <Form.Group className="mb-4">
                      <Form.Check
                        type="checkbox"
                        name="agreeTerms"
                        label={
                          <span className="terms-label">
                            I agree to the{' '}
                            <Link to="/terms" className="terms-link">Terms of Service</Link>
                            {' '}and{' '}
                            <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                          </span>
                        }
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        className="terms-check"
                      />
                    </Form.Group>

                    {/* Marketing Consent */}
                    <Form.Group className="mb-4">
                      <Form.Check
                        type="checkbox"
                        name="agreeMarketing"
                        label={
                          <span className="terms-label">
                            I want to receive special offers and updates
                          </span>
                        }
                        checked={formData.agreeMarketing}
                        onChange={handleChange}
                        className="terms-check"
                      />
                    </Form.Group>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="join-btn w-100 mb-4"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <Heart className="me-2" size={18} />
                          Create Account
                        </>
                      )}
                    </Button>

                    {/* Social Login */}
                    <div className="social-join">
                      <p className="divider">Or join with</p>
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

                    {/* Login Link */}
                    <div className="text-center mt-4">
                      <p className="login-text">
                        Already have an account?{' '}
                        <Link to="/login" className="login-link">
                          Sign in here
                        </Link>
                      </p>
                    </div>
                  </Form>
                )}

                {/* Step 2: Verification */}
                {step === 2 && (
                  <Form onSubmit={handleVerification} className="verification-form">
                    <div className="verification-icon">
                      <Envelope size={48} />
                    </div>
                    
                    <h4 className="verification-title">Verify Your Email</h4>
                    
                    <p className="verification-text">
                      We sent a verification code to <strong>{formData.email}</strong>
                    </p>

                    <div className="code-inputs">
                      {[1,2,3,4,5,6].map((num) => (
                        <input
                          key={num}
                          type="text"
                          maxLength="1"
                          className="code-input"
                          disabled={loading}
                        />
                      ))}
                    </div>

                    <Button
                      type="submit"
                      className="verify-btn w-100 mt-4"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Verifying...
                        </>
                      ) : (
                        'Verify Account'
                      )}
                    </Button>

                    <div className="text-center mt-3">
                      <p className="resend-text">
                        Didn't receive code?{' '}
                        <button
                          type="button"
                          className="resend-link"
                          onClick={() => {
                            setSuccess('New code sent!');
                          }}
                        >
                          Resend
                        </button>
                      </p>
                    </div>
                  </Form>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Join;