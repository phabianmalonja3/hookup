// src/components/UpgradeBanner.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Modal } from 'react-bootstrap';
import { 
  Lock, 
  Unlock, 
  Gem,
  CheckCircle,
  XCircle,
  Stars
} from 'react-bootstrap-icons';
import '../UpgradeBanner.css'; // Tutaunda CSS file maalum

function UpgradeBanner() {
  const [showPlans, setShowPlans] = useState(false);
  const [showSponsor, setShowSponsor] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  const handleChoosePlan = (plan) => {
    setSelectedPlan(plan);
    setShowPlans(false);
    setShowPayment(true);
  };

  return (
    <>
      {/* Banner - Sasa ina Lock icon badala ya WhatsApp */}
      <div className="upgrade-banner">
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <div className="banner-text">
                <Lock className="banner-icon" size={24} />
                <span>Upgrade to view contacts</span>
                <span className="mx-2">—</span>
                <span>unlock all profiles instantly</span>
              </div>
            </Col>
            <Col md={5} className="text-end">
              <button 
                className="plans-link"
                onClick={() => setShowPlans(true)}
              >
                See Plans from Tsh 2,999 →
              </button>
              <button 
                className="sponsor-btn"
                onClick={() => setShowSponsor(true)}
              >
                <Gem className="me-2" size={16} />
                Become a Sponsor
              </button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Plans Modal - Sasa ina Lock icons kwenye cards */}
      <Modal 
        show={showPlans} 
        onHide={() => setShowPlans(false)} 
        centered 
        className="plans-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <Lock className="me-2 text-danger" size={20} />
            Fungua Mawasiliano
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="plans-list">
            {/* Daily Plan */}
            <div className="plan-card" onClick={() => handleChoosePlan('daily')}>
              <div className="plan-info">
                <Lock size={16} className="plan-icon" />
                <div>
                  <h5>1 Day Access</h5>
                  <p className="plan-desc">24 hours access</p>
                </div>
              </div>
              <div className="plan-price">
                <span className="amount">Tsh 2,999</span>
                <button className="choose-btn">
                  <Unlock size={14} className="me-1" />
                  Choose
                </button>
              </div>
            </div>
            
            {/* Weekly Plan - Popular */}
            <div className="plan-card popular">
              <div className="popular-badge">Most Popular</div>
              <div className="plan-info">
                <Unlock size={16} className="plan-icon popular-icon" />
                <div>
                  <h5>7 Days Access</h5>
                  <p className="plan-desc">Best value for money</p>
                </div>
              </div>
              <div className="plan-price">
                <span className="amount">Tsh 8,999</span>
                <button className="choose-btn">
                  <Unlock size={14} className="me-1" />
                  Choose
                </button>
              </div>
            </div>
            
            {/* Monthly Plan */}
            <div className="plan-card" onClick={() => handleChoosePlan('monthly')}>
              <div className="plan-info">
                <Stars size={16} className="plan-icon" />
                <div>
                  <h5>30 Days Access</h5>
                  <p className="plan-desc">Full month unlimited</p>
                </div>
              </div>
              <div className="plan-price">
                <span className="amount">Tsh 19,999</span>
                <button className="choose-btn">
                  <Unlock size={14} className="me-1" />
                  Choose
                </button>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* Sponsor Modal */}
      <Modal 
        show={showSponsor} 
        onHide={() => setShowSponsor(false)} 
        centered 
        className="sponsor-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <Gem className="me-2 text-warning" size={20} />
            Become a Sponsor
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="sponsor-benefits">
            <h6>Sponsor Benefits:</h6>
            <div className="benefits-grid">
              <div className="benefit-item">
                <Unlock className="benefit-icon" size={18} />
                <span>Unlimited contacts access</span>
              </div>
              <div className="benefit-item">
                <Gem className="benefit-icon" size={18} />
                <span>Profile appears on top</span>
              </div>
              <div className="benefit-item">
                <CheckCircle className="benefit-icon" size={18} />
                <span>Verified sponsor badge</span>
              </div>
              <div className="benefit-item">
                <Stars className="benefit-icon" size={18} />
                <span>Priority messages</span>
              </div>
              <div className="benefit-item">
                <Lock className="benefit-icon" size={18} />
                <span>20% commission on referrals</span>
              </div>
            </div>
          </div>
          
          <div className="sponsor-pricing">
            <div className="price-card">
              <div className="price-header">
                <Lock size={16} className="mb-2" />
                <h5>Monthly</h5>
                <div className="price">Tsh 29,999<span>/mo</span></div>
              </div>
              <button className="sponsor-now-btn">
                <Gem className="me-2" size={14} />
                Become Sponsor
              </button>
            </div>
            
            <div className="price-card popular">
              <div className="save-badge">Save 15%</div>
              <div className="price-header">
                <Unlock size={16} className="mb-2" />
                <h5>Quarterly</h5>
                <div className="price">Tsh 79,999<span>/3mo</span></div>
              </div>
              <button className="sponsor-now-btn">
                <Gem className="me-2" size={14} />
                Become Sponsor
              </button>
            </div>
            
            <div className="price-card">
              <div className="price-header">
                <Stars size={16} className="mb-2" />
                <h5>Yearly</h5>
                <div className="price">Tsh 249,999<span>/yr</span></div>
              </div>
              <button className="sponsor-now-btn">
                <Gem className="me-2" size={14} />
                Become Sponsor
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* Payment Modal */}
      <Modal 
        show={showPayment} 
        onHide={() => setShowPayment(false)} 
        centered 
        className="payment-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <Lock className="me-2 text-danger" size={20} />
            Complete Payment
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="payment-details">
            <div className="selected-plan-info">
              <Lock size={24} className="mb-3 text-danger" />
              <h5>Selected Plan: {selectedPlan}</h5>
              <p className="price highlight">
                {selectedPlan === 'daily' && 'Tsh 2,999'}
                {selectedPlan === 'weekly' && 'Tsh 8,999'}
                {selectedPlan === 'monthly' && 'Tsh 19,999'}
              </p>
            </div>

            <p className="text-muted mb-3">Choose payment method:</p>
            
            <div className="payment-methods">
              <div className="payment-method">
                <input type="radio" name="payment" id="mpesa" />
                <label htmlFor="mpesa">M-Pesa</label>
              </div>
              <div className="payment-method">
                <input type="radio" name="payment" id="tigo" />
                <label htmlFor="tigo">Tigo Pesa</label>
              </div>
              <div className="payment-method">
                <input type="radio" name="payment" id="airtel" />
                <label htmlFor="airtel">Airtel Money</label>
              </div>
            </div>
            
            <button className="payment-btn mt-4">
              <Unlock className="me-2" size={16} />
              Confirm Payment
            </button>

            <p className="small text-muted mt-3">
              <Lock size={12} className="me-1" />
              Your payment is secure and encrypted
            </p>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default UpgradeBanner;