// src/pages/SponsorRegistration.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Alert } from 'react-bootstrap';
import { 
  Gem, 
  CheckCircle, 
  Lock, 
  Unlock, 
  Star, 
  Heart,
  Person,
  Envelope,
  Phone,
  CreditCard,
  Cash,
  ShieldCheck,
  ArrowRight,
  Clock,
  Headset,
  Infinity,
  ChatDots,
  Eye
} from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import '../SponsorRegistration.css';

function SponsorRegistration() {
  const [step, setStep] = useState(1); // 1: choose plan, 2: personal info, 3: payment, 4: success
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    taxId: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Sponsor Plans
  const sponsorPlans = [
    {
      id: 'basic',
      name: 'Basic Sponsor',
      price: { monthly: 29999, yearly: 299990 },
      icon: <Gem size={32} />,
      features: [
        'Unlimited contacts access',
        'Profile appears on top',
        'Verified sponsor badge',
        'Priority messages',
        '20% commission on referrals'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Sponsor',
      price: { monthly: 49999, yearly: 499990 },
      icon: <Gem size={32} />,
      popular: true,
      features: [
        'Everything in Basic',
        'Featured profile rotation',
        'Dedicated account manager',
        'Analytics dashboard',
        '30% commission on referrals',
        'Exclusive events access'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise Sponsor',
      price: { monthly: 99999, yearly: 999990 },
      icon: <Gem size={32} />,
      features: [
        'Everything in Premium',
        'API access',
        'Custom integrations',
        'Multiple profiles',
        'White-label options',
        'Priority support 24/7',
        '40% commission on referrals'
      ]
    }
  ];

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setStep(2);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 2) {
      // Validate personal info
      if (!formData.fullName || !formData.email || !formData.phone) {
        setError('Please fill in all required fields');
        return;
      }
      if (!formData.email.includes('@')) {
        setError('Please enter a valid email');
        return;
      }
      setError('');
      setStep(3);
    } else if (step === 3) {
      // Validate payment
      if (!paymentMethod) {
        setError('Please select a payment method');
        return;
      }
      if (!agreeTerms) {
        setError('Please agree to the terms and conditions');
        return;
      }
      setError('');
      setLoading(true);
      
      // Simulate payment processing
      setTimeout(() => {
        setLoading(false);
        setStep(4);
      }, 2000);
    }
  };

  const handlePreviousStep = () => {
    setStep(step - 1);
    setError('');
  };

  const calculateSavings = (monthly, yearly) => {
    const monthlyTotal = monthly * 12;
    const savings = monthlyTotal - yearly;
    return Math.round((savings / monthlyTotal) * 100);
  };

  return (
    <div className="sponsor-registration">
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="sponsor-title">
            Become a <span className="highlight">Sponsor</span>
          </h1>
          <p className="sponsor-subtitle">
            Unlock premium features and earn commissions by referring others
          </p>
        </div>

        {/* Progress Steps */}
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-number">{step > 1 ? <CheckCircle size={16} /> : 1}</div>
            <span className="step-label">Choose Plan</span>
          </div>
          <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
          <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="step-number">{step > 2 ? <CheckCircle size={16} /> : 2}</div>
            <span className="step-label">Information</span>
          </div>
          <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
          <div className={`step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
            <div className="step-number">{step > 3 ? <CheckCircle size={16} /> : 3}</div>
            <span className="step-label">Payment</span>
          </div>
          <div className={`step-line ${step >= 4 ? 'active' : ''}`}></div>
          <div className={`step ${step >= 4 ? 'active' : ''}`}>
            <div className="step-number">4</div>
            <span className="step-label">Complete</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Alert variant="danger" className="mb-4" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <Row className="justify-content-center">
          <Col lg={step === 1 ? 10 : 8}>
            <Card className="sponsor-card">
              <Card.Body className="p-4 p-lg-5">
                
                {/* Step 1: Choose Plan */}
                {step === 1 && (
                  <>
                    <h3 className="section-title">Select Your Sponsor Plan</h3>
                    
                    {/* Billing Toggle */}
                    <div className="billing-toggle-wrapper">
                      <div className="billing-toggle">
                        <button
                          className={`toggle-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
                          onClick={() => setBillingCycle('monthly')}
                        >
                          Monthly
                        </button>
                        <button
                          className={`toggle-btn ${billingCycle === 'yearly' ? 'active' : ''}`}
                          onClick={() => setBillingCycle('yearly')}
                        >
                          Yearly
                          <Badge bg="danger" className="save-badge">Save 20%</Badge>
                        </button>
                      </div>
                    </div>

                    {/* Plan Cards */}
                    <Row className="g-4 mt-2">
                      {sponsorPlans.map((plan) => (
                        <Col md={4} key={plan.id}>
                          <Card 
                            className={`plan-card ${plan.popular ? 'popular' : ''} ${selectedPlan?.id === plan.id ? 'selected' : ''}`}
                            onClick={() => setSelectedPlan(plan)}
                          >
                            {plan.popular && <div className="popular-badge">MOST POPULAR</div>}
                            <Card.Body className="text-center">
                              <div className="plan-icon">{plan.icon}</div>
                              <h4 className="plan-name">{plan.name}</h4>
                              <div className="plan-price">
                                <span className="currency">Tsh</span>
                                <span className="amount">{plan.price[billingCycle].toLocaleString()}</span>
                                <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                              </div>
                              {billingCycle === 'yearly' && (
                                <div className="savings-badge">
                                  Save {calculateSavings(plan.price.monthly, plan.price.yearly)}%
                                </div>
                              )}
                              <div className="plan-features">
                                {plan.features.slice(0, 4).map((feature, idx) => (
                                  <div key={idx} className="feature-item">
                                    <CheckCircle size={14} className="feature-check" />
                                    <span>{feature}</span>
                                  </div>
                                ))}
                                {plan.features.length > 4 && (
                                  <div className="feature-item">
                                    <span className="text-muted">+{plan.features.length - 4} more</span>
                                  </div>
                                )}
                              </div>
                              <Button 
                                variant={selectedPlan?.id === plan.id ? "danger" : "outline-danger"}
                                className="select-plan-btn"
                                onClick={() => handleSelectPlan(plan)}
                              >
                                {selectedPlan?.id === plan.id ? 'Selected' : 'Select Plan'}
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <div className="text-center mt-4">
                      <Button 
                        variant="danger" 
                        size="lg"
                        disabled={!selectedPlan}
                        onClick={() => setStep(2)}
                      >
                        Continue <ArrowRight className="ms-2" />
                      </Button>
                    </div>
                  </>
                )}

                {/* Step 2: Personal Information */}
                {step === 2 && (
                  <>
                    <h3 className="section-title">Personal Information</h3>
                    
                    <Form>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <Person className="me-2" size={16} />
                              Full Name <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              placeholder="John Doe"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <Envelope className="me-2" size={16} />
                              Email <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="john@example.com"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <Phone className="me-2" size={16} />
                              Phone Number <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="+255 712 345 678"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <Gem className="me-2" size={16} />
                              Company (Optional)
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleInputChange}
                              placeholder="Your company name"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <Gem className="me-2" size={16} />
                              Website (Optional)
                            </Form.Label>
                            <Form.Control
                              type="url"
                              name="website"
                              value={formData.website}
                              onChange={handleInputChange}
                              placeholder="https://example.com"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <CreditCard className="me-2" size={16} />
                              Tax ID (Optional)
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="taxId"
                              value={formData.taxId}
                              onChange={handleInputChange}
                              placeholder="Business registration number"
                              className="form-input"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      {/* Selected Plan Summary */}
                      <div className="selected-plan-summary">
                        <h5>Selected Plan: {selectedPlan?.name}</h5>
                        <p className="price">
                          Tsh {selectedPlan?.price[billingCycle].toLocaleString()}
                          <small>/{billingCycle === 'monthly' ? 'month' : 'year'}</small>
                        </p>
                      </div>

                      <div className="d-flex justify-content-between mt-4">
                        <Button variant="outline-secondary" onClick={handlePreviousStep}>
                          Back
                        </Button>
                        <Button variant="danger" onClick={handleNextStep}>
                          Continue to Payment
                        </Button>
                      </div>
                    </Form>
                  </>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <>
                    <h3 className="section-title">Payment Information</h3>
                    
                    <div className="payment-summary">
                      <h5>Order Summary</h5>
                      <div className="summary-item">
                        <span>{selectedPlan?.name} ({billingCycle})</span>
                        <span className="price">Tsh {selectedPlan?.price[billingCycle].toLocaleString()}</span>
                      </div>
                      <div className="summary-item">
                        <span>Tax</span>
                        <span className="price">Tsh 0</span>
                      </div>
                      <div className="summary-total">
                        <span>Total</span>
                        <span className="total-price">Tsh {selectedPlan?.price[billingCycle].toLocaleString()}</span>
                      </div>
                    </div>

                    <Form>
                      <Form.Group className="mb-4">
                        <Form.Label>Select Payment Method</Form.Label>
                        <div className="payment-methods">
                          <div 
                            className={`payment-method ${paymentMethod === 'mpesa' ? 'selected' : ''}`}
                            onClick={() => setPaymentMethod('mpesa')}
                          >
                            <input type="radio" name="payment" checked={paymentMethod === 'mpesa'} readOnly />
                            <span>M-Pesa</span>
                            <span className="method-detail">+255 7** *** ***</span>
                          </div>
                          
                          <div 
                            className={`payment-method ${paymentMethod === 'tigo' ? 'selected' : ''}`}
                            onClick={() => setPaymentMethod('tigo')}
                          >
                            <input type="radio" name="payment" checked={paymentMethod === 'tigo'} readOnly />
                            <span>Tigo Pesa</span>
                            <span className="method-detail">+255 7** *** ***</span>
                          </div>
                          
                          <div 
                            className={`payment-method ${paymentMethod === 'airtel' ? 'selected' : ''}`}
                            onClick={() => setPaymentMethod('airtel')}
                          >
                            <input type="radio" name="payment" checked={paymentMethod === 'airtel'} readOnly />
                            <span>Airtel Money</span>
                            <span className="method-detail">+255 7** *** ***</span>
                          </div>
                          
                          <div 
                            className={`payment-method ${paymentMethod === 'card' ? 'selected' : ''}`}
                            onClick={() => setPaymentMethod('card')}
                          >
                            <input type="radio" name="payment" checked={paymentMethod === 'card'} readOnly />
                            <span>Credit/Debit Card</span>
                            <span className="method-detail">Visa, Mastercard</span>
                          </div>
                        </div>
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Check
                          type="checkbox"
                          label="I agree to the Sponsor Terms and Conditions"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                        />
                      </Form.Group>

                      <div className="d-flex justify-content-between">
                        <Button variant="outline-secondary" onClick={handlePreviousStep}>
                          Back
                        </Button>
                        <Button 
                          variant="danger" 
                          onClick={handleNextStep}
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" />
                              Processing...
                            </>
                          ) : (
                            'Complete Payment'
                          )}
                        </Button>
                      </div>
                    </Form>
                  </>
                )}

                {/* Step 4: Success */}
                {step === 4 && (
                  <div className="success-screen text-center">
                    <div className="success-icon">
                      <CheckCircle size={64} />
                    </div>
                    <h3 className="success-title">Congratulations!</h3>
                    <p className="success-message">
                      You are now a BongoHookUp Sponsor! Your account has been upgraded.
                    </p>
                    
                    <div className="success-details">
                      <div className="detail-item">
                        <Gem size={20} className="me-2" />
                        <span>{selectedPlan?.name}</span>
                      </div>
                      <div className="detail-item">
                        <Clock size={20} className="me-2" />
                        <span>{billingCycle === 'monthly' ? 'Monthly' : 'Yearly'} subscription</span>
                      </div>
                      <div className="detail-item">
                        <ShieldCheck size={20} className="me-2" />
                        <span>Sponsor benefits activated</span>
                      </div>
                    </div>

                    <div className="benefits-highlight">
                      <h5>Your New Benefits:</h5>
                      <div className="benefits-grid">
                        <div className="benefit">
                          <CheckCircle size={14} className="text-success" />
                          <span>Unlimited contacts</span>
                        </div>
                        <div className="benefit">
                          <CheckCircle size={14} className="text-success" />
                          <span>Profile on top</span>
                        </div>
                        <div className="benefit">
                          <CheckCircle size={14} className="text-success" />
                          <span>Verified badge</span>
                        </div>
                        <div className="benefit">
                          <CheckCircle size={14} className="text-success" />
                          <span>Priority messages</span>
                        </div>
                        <div className="benefit">
                          <CheckCircle size={14} className="text-success" />
                          <span>{selectedPlan?.id === 'basic' ? '20%' : selectedPlan?.id === 'premium' ? '30%' : '40%'} commission</span>
                        </div>
                      </div>
                    </div>

                    <div className="success-actions">
                      <Button 
                        variant="danger" 
                        size="lg" 
                        className="me-3"
                        onClick={() => navigate('/dashboard')}
                      >
                        Go to Dashboard
                      </Button>
                      <Button 
                        variant="outline-secondary" 
                        size="lg"
                        onClick={() => navigate('/browse')}
                      >
                        Browse Profiles
                      </Button>
                    </div>

                    <p className="email-confirmation mt-4">
                      <Envelope size={14} className="me-1" />
                      Confirmation email sent to {formData.email}
                    </p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Trust Badges */}
        {step < 4 && (
          <Row className="trust-badges mt-5">
            <Col md={3} sm={6} className="mb-3">
              <div className="trust-item">
                <ShieldCheck size={24} className="text-danger" />
                <div>
                  <h6>Secure Payment</h6>
                  <p>256-bit SSL encrypted</p>
                </div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <div className="trust-item">
                <Lock size={24} className="text-danger" />
                <div>
                  <h6>Data Protection</h6>
                  <p>Your info is safe</p>
                </div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <div className="trust-item">
                <Cash size={24} className="text-danger" />
                <div>
                  <h6>Money Back Guarantee</h6>
                  <p>7-day refund policy</p>
                </div>
              </div>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <div className="trust-item">
                <Headset size={24} className="text-danger" />
                <div>
                  <h6>24/7 Support</h6>
                  <p>We're here to help</p>
                </div>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}

export default SponsorRegistration;