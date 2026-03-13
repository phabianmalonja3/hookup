// src/pages/ForgotPassword.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { 
  Envelope, 
  ArrowLeft,
  CheckCircle,
  Lock,
  Eye,
  EyeSlash,
  Send
} from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css'; // Import custom CSS for styling

function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: email, 2: verify, 3: new password
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']); // 6-digit code
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const navigate = useNavigate();

  // Handle email submission
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email) {
      setError('Tafadhali ingiza barua pepe yako');
      setLoading(false);
      return;
    }

    if (!email.includes('@')) {
      setError('Barua pepe si sahihi');
      setLoading(false);
      return;
    }

    // Simulate sending reset code
    setTimeout(() => {
      setSuccess('Namba ya uthibitisho imetumwa kwa barua pepe yako');
      setStep(2);
      startResendTimer();
      setLoading(false);
    }, 1500);
  };

  // Start resend timer
  const startResendTimer = () => {
    setResendTimer(60);
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle code input
  const handleCodeChange = (index, value) => {
    if (value.length > 1) return; // Only allow single digit

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  // Handle code verification
  const handleVerifyCode = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setError('Tafadhali ingiza namba kamili ya uthibitisho');
      setLoading(false);
      return;
    }

    // Simulate code verification
    setTimeout(() => {
      if (fullCode === '123456') { // Mock valid code
        setSuccess('Namba imethibitishwa. Sasa weka nenosiri jipya');
        setStep(3);
        setLoading(false);
      } else {
        setError('Namba ya uthibitisho si sahihi');
        setLoading(false);
      }
    }, 1500);
  };

  // Handle resend code
  const handleResendCode = () => {
    setError('');
    setSuccess('Namba mpya imetumwa');
    startResendTimer();
    // Simulate resending code
  };

  // Handle password reset
  const handlePasswordReset = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!newPassword || !confirmPassword) {
      setError('Tafadhali jaza nenosiri');
      setLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError('Nenosiri liwe na angalau herufi 6');
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Nenosiri hazilingani');
      setLoading(false);
      return;
    }

    // Simulate password reset
    setTimeout(() => {
      setSuccess('Nenosiri limebadilishwa kikamilifu!');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      setLoading(false);
    }, 1500);
  };

  // Render step indicators
  const renderStepIndicator = () => (
    <div className="step-indicator">
      <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
        <div className="step-number">{step > 1 ? <CheckCircle size={16} /> : 1}</div>
        <span>Barua Pepe</span>
      </div>
      <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
      <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
        <div className="step-number">{step > 2 ? <CheckCircle size={16} /> : 2}</div>
        <span>Thibitisha</span>
      </div>
      <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
      <div className={`step ${step >= 3 ? 'active' : ''}`}>
        <div className="step-number">3</div>
        <span>Nenosiri Jipya</span>
      </div>
    </div>
  );

  return (
    <div className="forgot-password-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="forgot-password-card">
              <Card.Body className="p-4 p-lg-5">
                {/* Back to Login Link */}
                <Link to="/login" className="back-link">
                  <ArrowLeft size={16} className="me-2" />
                  Rudi kwenye kuingia
                </Link>

                {/* Header */}
                <div className="text-center mb-4">
                  <h2 className="forgot-title">
                    {step === 1 && 'Badilisha Nenosiri'}
                    {step === 2 && 'Weka Namba ya Uthibitisho'}
                    {step === 3 && 'Weka Nenosiri Jipya'}
                  </h2>
                  <p className="forgot-subtitle">
                    {step === 1 && 'Tutakutumia namba ya uthibitisho kwenye email yako'}
                    {step === 2 && `Tumetuma code kwa ${email}`}
                    {step === 3 && 'Weka nenosiri jipya la akaunti yako'}
                  </p>
                </div>

                {/* Step Indicator */}
                {renderStepIndicator()}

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

                {/* Step 1: Email Form */}
                {step === 1 && (
                  <Form onSubmit={handleEmailSubmit}>
                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <Envelope className="me-2" size={16} />
                        Barua Pepe
                      </Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Ingiza barua pepe yako"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                        disabled={loading}
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      className="forgot-btn w-100"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Inatuma...
                        </>
                      ) : (
                        <>
                          <Send className="me-2" size={18} />
                          Tuma Namba ya Uthibitisho
                        </>
                      )}
                    </Button>
                  </Form>
                )}

                {/* Step 2: Verification Code */}
                {step === 2 && (
                  <Form onSubmit={handleVerifyCode}>
                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        Namba ya Uthibitisho
                      </Form.Label>
                      <div className="code-inputs">
                        {code.map((digit, index) => (
                          <input
                            key={index}
                            id={`code-${index}`}
                            type="text"
                            maxLength="1"
                            value={digit}
                            onChange={(e) => handleCodeChange(index, e.target.value)}
                            className="code-input"
                            disabled={loading}
                            autoFocus={index === 0}
                          />
                        ))}
                      </div>
                    </Form.Group>

                    <Button
                      type="submit"
                      className="forgot-btn w-100 mb-3"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Inathibitisha...
                        </>
                      ) : (
                        'Thibitisha'
                      )}
                    </Button>

                    <div className="text-center">
                      {resendTimer > 0 ? (
                        <p className="resend-text">
                          Tuma tena baada ya {resendTimer} sekunde
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResendCode}
                          className="resend-link"
                          disabled={loading}
                        >
                          Tuma namba tena
                        </button>
                      )}
                    </div>
                  </Form>
                )}

                {/* Step 3: New Password */}
                {step === 3 && (
                  <Form onSubmit={handlePasswordReset}>
                    <Form.Group className="mb-3">
                      <Form.Label className="form-label">
                        <Lock className="me-2" size={16} />
                        Nenosiri Jipya
                      </Form.Label>
                      <div className="input-group-custom password-input">
                        <Form.Control
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Ingiza nenosiri jipya"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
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

                    <Form.Group className="mb-4">
                      <Form.Label className="form-label">
                        <Lock className="me-2" size={16} />
                        Rudia Nenosiri
                      </Form.Label>
                      <div className="input-group-custom password-input">
                        <Form.Control
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Rudia nenosiri jipya"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="form-input"
                          disabled={loading}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </Form.Group>

                    <Button
                      type="submit"
                      className="forgot-btn w-100"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Inabadilisha...
                        </>
                      ) : (
                        'Badilisha Nenosiri'
                      )}
                    </Button>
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

export default ForgotPassword;