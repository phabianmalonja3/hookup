// src/pages/Pricing.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { 
  CheckCircle, 
  Lock, 
  Unlock, 
  Gem, 
  Stars, 
  Whatsapp, 
  Telephone,
  Cash,
  Clock,
  Infinity,
  Heart,
  Person,
  ShieldCheck,
  Headset
} from 'react-bootstrap-icons';
import '../Pricing.css';

function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly or yearly
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSponsorModal, setShowSponsorModal] = useState(false);

  // Pricing Plans
  const plans = {
    basic: {
      name: 'Basic',
      price: { monthly: 2999, yearly: 29990 },
      icon: <Lock size={24} />,
      description: 'Perfect for getting started',
      features: [
        { text: 'View 5 contacts per day', included: true },
        { text: 'Basic search filters', included: true },
        { text: 'Send 10 messages per day', included: true },
        { text: 'See who viewed you', included: false },
        { text: 'Priority support', included: false },
        { text: 'Verified badge', included: false },
        { text: 'Profile highlighted', included: false }
      ]
    },
    premium: {
      name: 'Premium',
      price: { monthly: 8999, yearly: 89990 },
      icon: <Unlock size={24} />,
      description: 'Most popular choice',
      popular: true,
      features: [
        { text: 'Unlimited contacts', included: true },
        { text: 'Advanced search filters', included: true },
        { text: 'Unlimited messages', included: true },
        { text: 'See who viewed you', included: true },
        { text: 'Priority support', included: true },
        { text: 'Verified badge', included: false },
        { text: 'Profile highlighted', included: false }
      ]
    },
    sponsor: {
      name: 'Sponsor',
      price: { monthly: 29999, yearly: 299990 },
      icon: <Gem size={24} />,
      description: 'For serious connections',
      features: [
        { text: 'Unlimited contacts', included: true },
        { text: 'Advanced search filters', included: true },
        { text: 'Unlimited messages', included: true },
        { text: 'See who viewed you', included: true },
        { text: 'Priority support', included: true },
        { text: 'Verified sponsor badge', included: true },
        { text: 'Profile appears on top', included: true },
        { text: '20% commission on referrals', included: true },
        { text: 'Exclusive events access', included: true }
      ]
    }
  };

  // Calculate savings percentage
  const calculateSavings = (monthly, yearly) => {
    const monthlyTotal = monthly * 12;
    const savings = monthlyTotal - yearly;
    return Math.round((savings / monthlyTotal) * 100);
  };

  const handleSelectPlan = (planName) => {
    setSelectedPlan({ ...plans[planName], name: planName });
    if (planName === 'sponsor') {
      setShowSponsorModal(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  return (
    <div className="pricing-page">
      <Container>
        {/* Header Section */}
        <div className="pricing-header text-center">
          <Badge bg="danger" className="pricing-badge mb-3">Simple Pricing</Badge>
          <h1 className="pricing-title">
            Choose Your Perfect Plan
          </h1>
          <p className="pricing-subtitle">
            Unlock premium features and start connecting with amazing people today
          </p>
        </div>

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

        {/* Pricing Cards */}
        <Row className="pricing-cards">
          {/* Basic Plan */}
          <Col lg={4} md={6} className="mb-4">
            <Card className={`pricing-card ${billingCycle === 'yearly' ? 'yearly' : ''}`}>
              <Card.Body>
                <div className="plan-icon basic">
                  {plans.basic.icon}
                </div>
                
                <h3 className="plan-name">{plans.basic.name}</h3>
                <p className="plan-description">{plans.basic.description}</p>
                
                <div className="plan-price">
                  <span className="currency">Tsh</span>
                  <span className="amount">
                    {plans.basic.price[billingCycle].toLocaleString()}
                  </span>
                  <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>

                {billingCycle === 'yearly' && (
                  <div className="savings-badge">
                    Save {calculateSavings(plans.basic.price.monthly, plans.basic.price.yearly)}%
                  </div>
                )}

                <div className="plan-features">
                  {plans.basic.features.map((feature, index) => (
                    <div key={index} className={`feature-item ${!feature.included ? 'disabled' : ''}`}>
                      <CheckCircle 
                        size={16} 
                        className={feature.included ? 'text-success' : 'text-muted'} 
                      />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline-danger" 
                  className="select-plan-btn"
                  onClick={() => handleSelectPlan('basic')}
                >
                  <Lock className="me-2" size={16} />
                  Get Started
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Premium Plan - Popular */}
          <Col lg={4} md={6} className="mb-4">
            <Card className={`pricing-card popular ${billingCycle === 'yearly' ? 'yearly' : ''}`}>
              <div className="popular-badge">MOST POPULAR</div>
              <Card.Body>
                <div className="plan-icon premium">
                  {plans.premium.icon}
                </div>
                
                <h3 className="plan-name">{plans.premium.name}</h3>
                <p className="plan-description">{plans.premium.description}</p>
                
                <div className="plan-price">
                  <span className="currency">Tsh</span>
                  <span className="amount">
                    {plans.premium.price[billingCycle].toLocaleString()}
                  </span>
                  <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>

                {billingCycle === 'yearly' && (
                  <div className="savings-badge">
                    Save {calculateSavings(plans.premium.price.monthly, plans.premium.price.yearly)}%
                  </div>
                )}

                <div className="plan-features">
                  {plans.premium.features.map((feature, index) => (
                    <div key={index} className={`feature-item ${!feature.included ? 'disabled' : ''}`}>
                      <CheckCircle 
                        size={16} 
                        className={feature.included ? 'text-success' : 'text-muted'} 
                      />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="danger" 
                  className="select-plan-btn"
                  onClick={() => handleSelectPlan('premium')}
                >
                  <Unlock className="me-2" size={16} />
                  Choose Premium
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Sponsor Plan */}
          <Col lg={4} md={6} className="mb-4">
            <Card className={`pricing-card sponsor ${billingCycle === 'yearly' ? 'yearly' : ''}`}>
              <Card.Body>
                <div className="plan-icon sponsor">
                  {plans.sponsor.icon}
                </div>
                
                <h3 className="plan-name">{plans.sponsor.name}</h3>
                <p className="plan-description">{plans.sponsor.description}</p>
                
                <div className="plan-price">
                  <span className="currency">Tsh</span>
                  <span className="amount">
                    {plans.sponsor.price[billingCycle].toLocaleString()}
                  </span>
                  <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                </div>

                {billingCycle === 'yearly' && (
                  <div className="savings-badge">
                    Save {calculateSavings(plans.sponsor.price.monthly, plans.sponsor.price.yearly)}%
                  </div>
                )}

                <div className="plan-features">
                  {plans.sponsor.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <CheckCircle size={16} className="text-success" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="warning" 
                  className="select-plan-btn"
                  onClick={() => handleSelectPlan('sponsor')}
                >
                  <Gem className="me-2" size={16} />
                  Become a Sponsor
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Features Comparison */}
        <div className="comparison-section">
          <h2 className="section-title">Compare All Features</h2>
          <Row className="comparison-grid">
            <Col md={4}>
              <div className="feature-group">
                <h4>Contact Access</h4>
                <ul>
                  <li><CheckCircle className="text-success" size={16} /> View phone numbers</li>
                  <li><CheckCircle className="text-success" size={16} /> WhatsApp direct chat</li>
                  <li><CheckCircle className="text-success" size={16} /> Email addresses</li>
                  <li><CheckCircle className="text-success" size={16} /> Social media links</li>
                </ul>
              </div>
            </Col>
            <Col md={4}>
              <div className="feature-group">
                <h4>Search & Filters</h4>
                <ul>
                  <li><CheckCircle className="text-success" size={16} /> Basic search</li>
                  <li><CheckCircle className="text-success" size={16} /> Advanced filters</li>
                  <li><CheckCircle className="text-success" size={16} /> Location based</li>
                  <li><CheckCircle className="text-success" size={16} /> Interest matching</li>
                </ul>
              </div>
            </Col>
            <Col md={4}>
              <div className="feature-group">
                <h4>Premium Features</h4>
                <ul>
                  <li><CheckCircle className="text-success" size={16} /> Verified badge</li>
                  <li><CheckCircle className="text-success" size={16} /> Priority support</li>
                  <li><CheckCircle className="text-success" size={16} /> Profile highlight</li>
                  <li><CheckCircle className="text-success" size={16} /> Who viewed me</li>
                </ul>
              </div>
            </Col>
          </Row>
        </div>

        {/* Trust Badges */}
        <Row className="trust-badges">
          <Col md={3} sm={6} className="mb-3">
            <div className="trust-item">
              <div className="trust-icon">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h6>Secure Payments</h6>
                <p>100% safe & encrypted</p>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <div className="trust-item">
              <div className="trust-icon">
                <Clock size={24} />
              </div>
              <div>
                <h6>Instant Access</h6>
                <p>Start immediately</p>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <div className="trust-item">
              <div className="trust-icon">
                <Heart size={24} />
              </div>
              <div>
                <h6>10,000+ Users</h6>
                <p>Happy customers</p>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <div className="trust-item">
              <div className="trust-icon">
                <Headset size={24} />
              </div>
              <div>
                <h6>24/7 Support</h6>
                <p>We're here to help</p>
              </div>
            </div>
          </Col>
        </Row>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <Row>
            <Col md={6}>
              <div className="faq-item">
                <h5>Can I change my plan later?</h5>
                <p>Yes, you can upgrade or downgrade your plan at any time. The price difference will be prorated.</p>
              </div>
              <div className="faq-item">
                <h5>Is there a free trial?</h5>
                <p>We offer a 3-day free trial on our Premium plan so you can test all features before committing.</p>
              </div>
              <div className="faq-item">
                <h5>What payment methods do you accept?</h5>
                <p>We accept M-Pesa, Tigo Pesa, Airtel Money, and all major credit/debit cards.</p>
              </div>
            </Col>
            <Col md={6}>
              <div className="faq-item">
                <h5>Can I cancel anytime?</h5>
                <p>Absolutely! You can cancel your subscription anytime. No questions asked.</p>
              </div>
              <div className="faq-item">
                <h5>Will I see phone numbers?</h5>
                <p>Yes, after subscribing you'll get access to phone numbers and WhatsApp contacts of members.</p>
              </div>
              <div className="faq-item">
                <h5>Is my information secure?</h5>
                <p>We use bank-level encryption to protect your data and payments.</p>
              </div>
            </Col>
          </Row>
        </div>

        {/* CTA Section */}
        <div className="pricing-cta">
          <h3>Still not sure?</h3>
          <p>Try our Premium plan free for 3 days. No credit card required.</p>
          <Button variant="danger" size="lg" className="cta-btn">
            Start Free Trial
          </Button>
        </div>
      </Container>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} centered className="payment-modal">
        <Modal.Header closeButton>
          <Modal.Title>
            <Lock className="me-2 text-danger" size={20} />
            Complete Your Purchase
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="payment-summary">
            <div className="selected-plan">
              <h5>{selectedPlan?.name} Plan - {billingCycle === 'monthly' ? 'Monthly' : 'Yearly'}</h5>
              <p className="price">
                Tsh {selectedPlan?.price[billingCycle].toLocaleString()}
                <small>/{billingCycle === 'monthly' ? 'month' : 'year'}</small>
              </p>
            </div>

            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number (M-Pesa/Tigo/Airtel)</Form.Label>
                <Form.Control 
                  type="tel" 
                  placeholder="+255 XXX XXX XXX" 
                  className="payment-input"
                />
                <Form.Text className="text-muted">
                  We'll send payment instructions to this number
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Select Payment Method</Form.Label>
                <div className="payment-methods">
                  {[
                    { id: 'mpesa', name: 'M-Pesa', icon: '📱' },
                    { id: 'tigo', name: 'Tigo Pesa', icon: '📱' },
                    { id: 'airtel', name: 'Airtel Money', icon: '📱' },
                    { id: 'card', name: 'Credit/Debit Card', icon: '💳' }
                  ].map((method) => (
                    <div key={method.id} className="payment-method">
                      <Form.Check 
                        type="radio"
                        name="paymentMethod"
                        id={method.id}
                        label={
                          <span>
                            <span className="method-icon">{method.icon}</span>
                            {method.name}
                          </span>
                        }
                      />
                    </div>
                  ))}
                </div>
              </Form.Group>

              <Button variant="danger" className="w-100 py-3" onClick={() => setShowPaymentModal(false)}>
                <Cash className="me-2" size={18} />
                Confirm Payment
              </Button>

              <p className="text-center text-muted small mt-3">
                <Lock size={12} className="me-1" />
                Your payment information is secure and encrypted
              </p>
            </Form>
          </div>
        </Modal.Body>
      </Modal>

      {/* Sponsor Modal */}
      <Modal show={showSponsorModal} onHide={() => setShowSponsorModal(false)} centered className="sponsor-modal">
        <Modal.Header closeButton style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <Modal.Title>
            <Gem className="me-2" size={24} />
            Become a Sponsor
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="sponsor-details">
            <div className="sponsor-benefits">
              <h5>✨ Sponsor Benefits:</h5>
              <ul>
                <li><CheckCircle className="text-success me-2" size={16} />Unlimited contacts access</li>
                <li><CheckCircle className="text-success me-2" size={16} />Profile appears on top of searches</li>
                <li><CheckCircle className="text-success me-2" size={16} />Verified sponsor badge</li>
                <li><CheckCircle className="text-success me-2" size={16} />Priority message delivery</li>
                <li><CheckCircle className="text-success me-2" size={16} />20% commission on referrals</li>
                <li><CheckCircle className="text-success me-2" size={16} />Exclusive events access</li>
                <li><CheckCircle className="text-success me-2" size={16} />Dedicated account manager</li>
              </ul>
            </div>

            <div className="sponsor-pricing">
              <h3 className="text-center text-warning">
                Tsh {plans.sponsor.price[billingCycle].toLocaleString()}
                <small>/{billingCycle === 'monthly' ? 'month' : 'year'}</small>
              </h3>
              
              <Form.Group className="mb-3">
                <Form.Label>Choose Payment Method</Form.Label>
                <Form.Select className="sponsor-select">
                  <option>M-Pesa</option>
                  <option>Tigo Pesa</option>
                  <option>Airtel Money</option>
                  <option>Bank Transfer</option>
                </Form.Select>
              </Form.Group>

              <Button variant="warning" className="w-100 py-3" onClick={() => setShowSponsorModal(false)}>
                <Gem className="me-2" size={18} />
                Become a Sponsor Now
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Pricing;