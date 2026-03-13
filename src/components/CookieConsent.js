// src/components/CookieConsent.js
import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { 
  Cookie, 
  Lock, 
  Unlock, 
  Gem, 
  X,
  CheckCircle,
  ArrowRight
} from 'react-bootstrap-icons';
import '../CookieConsent.css' // Tutaunda CSS file maalum;

function CookieConsent() {
  const [showPopup, setShowPopup] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Check if user has already accepted/closed
  useEffect(() => {
    const hasVisited = localStorage.getItem('cookieConsent');
    const hasPaid = localStorage.getItem('hasPaidAccess');
    
    if (!hasVisited && !hasPaid) {
      // Show popup after 2 seconds
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShowPopup(false);
    localStorage.setItem('cookieConsent', 'closed');
  };

  const handleAccept = () => {
    setShowPopup(false);
    setShowPayment(true);
  };

  const handlePayment = (plan) => {
    setSelectedPlan(plan);
    
    // Simulate payment processing
    setTimeout(() => {
      localStorage.setItem('hasPaidAccess', 'true');
      localStorage.setItem('userPlan', plan);
      setShowPayment(false);
      
      // Show success message (you can use toast here)
      alert('Payment successful! You now have full access.');
      
      // Refresh or update app state
      window.location.reload();
    }, 1500);
  };

  const handleDecline = () => {
    setShowPopup(false);
    localStorage.setItem('cookieConsent', 'declined');
    
    // Show limited access message
    alert('You can browse limited profiles. Upgrade for full access!');
  };

  // Don't show if user has paid
  if (localStorage.getItem('hasPaidAccess') === 'true') {
    return null;
  }

  return (
    <>
      {/* Main Cookie/Payment Popup */}
      {showPopup && (
        <div className="cookie-overlay">
          <div className="cookie-popup">
            <button className="close-btn" onClick={handleClose}>
              <X size={20} />
            </button>
            
            <div className="cookie-icon">
              <Cookie size={48} />
            </div>
            
            <h3 className="cookie-title">
              Get Full Access to All Profiles
            </h3>
            
            <p className="cookie-text">
              We use cookies to enhance your experience. To view all profiles, 
              unlock contacts, and send unlimited messages, please upgrade your account.
            </p>
            
            <div className="cookie-features">
              <div className="feature">
                <CheckCircle size={16} className="feature-icon" />
                <span>View all 1,200+ profiles</span>
              </div>
              <div className="feature">
                <CheckCircle size={16} className="feature-icon" />
                <span>Unlock WhatsApp & phone numbers</span>
              </div>
              <div className="feature">
                <CheckCircle size={16} className="feature-icon" />
                <span>Send unlimited messages</span>
              </div>
              <div className="feature">
                <CheckCircle size={16} className="feature-icon" />
                <span>See who viewed your profile</span>
              </div>
            </div>
            
            <div className="cookie-actions">
              <Button 
                variant="danger" 
                className="accept-btn"
                onClick={handleAccept}
              >
                <Unlock className="me-2" size={16} />
                Upgrade Now - From Tsh 2,999
              </Button>
              
              <Button 
                variant="outline-secondary" 
                className="decline-btn"
                onClick={handleDecline}
              >
                <Lock className="me-2" size={16} />
                Continue with Limited Access
              </Button>
            </div>
            
            <p className="cookie-note">
              <small>
                You can close this window and browse limited profiles for free. 
                Upgrade anytime for full access.
              </small>
            </p>
          </div>
        </div>
      )}

      {/* Payment Options Modal */}
      {showPayment && (
        <div className="payment-overlay">
          <div className="payment-popup">
            <button className="close-btn" onClick={() => setShowPayment(false)}>
              <X size={20} />
            </button>
            
            <div className="payment-icon">
              <Gem size={48} className="text-warning" />
            </div>
            
            <h3 className="payment-title">Choose Your Plan</h3>
            
            <div className="plan-list">
              {/* Daily Plan */}
              <div className="plan-item" onClick={() => handlePayment('daily')}>
                <div className="plan-info">
                  <h4>Daily Access</h4>
                  <p>Perfect for trying out</p>
                </div>
                <div className="plan-price">
                  <span className="amount">Tsh 2,999</span>
                  <span className="period">/day</span>
                  <ArrowRight className="arrow" />
                </div>
              </div>
              
              {/* Weekly Plan */}
              <div className="plan-item popular" onClick={() => handlePayment('weekly')}>
                <div className="popular-badge">MOST POPULAR</div>
                <div className="plan-info">
                  <h4>Weekly Access</h4>
                  <p>Best value for money</p>
                </div>
                <div className="plan-price">
                  <span className="amount">Tsh 8,999</span>
                  <span className="period">/week</span>
                  <ArrowRight className="arrow" />
                </div>
              </div>
              
              {/* Monthly Plan */}
              <div className="plan-item" onClick={() => handlePayment('monthly')}>
                <div className="plan-info">
                  <h4>Monthly Access</h4>
                  <p>Unlimited everything</p>
                </div>
                <div className="plan-price">
                  <span className="amount">Tsh 19,999</span>
                  <span className="period">/month</span>
                  <ArrowRight className="arrow" />
                </div>
              </div>
            </div>
            
            <div className="payment-footer">
              <p className="secure-note">
                <Lock size={12} className="me-1" />
                Secure payment via M-Pesa, Tigo Pesa, Airtel Money
              </p>
              
              <Button 
                variant="link" 
                className="back-link"
                onClick={() => {
                  setShowPayment(false);
                  setShowPopup(true);
                }}
              >
                ← Back
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CookieConsent;