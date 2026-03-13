// src/components/ProfileCard.js
import React, { useState } from 'react';
import { Badge, Modal, Form, Button } from 'react-bootstrap';
import { 
  Heart, 
  GeoAlt, 
  Lock,
  Whatsapp,
  Telephone,
  Cash,
  CheckCircle,
  XCircle,
  Phone
} from 'react-bootstrap-icons';
import '../ProfileCard.css'; // Badili kutoka App.css

function ProfileCard({ profile }) {
  const [liked, setLiked] = useState(false);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('');
  const [paymentStep, setPaymentStep] = useState('form');
  const [contactInfo, setContactInfo] = useState(null);

  const {
    name = "Sarah",
    age = 24,
    location = "Dar es Salaam",
    hobby = "Kahawa • Safari • Muziki",
    verified = true,
    image = "https://images.unsplash.com/photo-1494790108777-466fd103c8ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    price = 2000
  } = profile;

  const handleCardClick = () => {
    if (!showContact) {
      setShowPaymentPopup(true);
    }
  };

  const handlePaymentSubmit = () => {
    if (!phoneNumber || !selectedProvider) {
      alert('Tafadhali jaza namba ya simu na chagua provider');
      return;
    }

    setPaymentStep('processing');

    setTimeout(() => {
      setPaymentStep('success');
      
      setTimeout(() => {
        setContactInfo({
          whatsapp: '+255 712 345 678',
          phone: '+255 712 345 678',
          email: 'sarah@example.com'
        });
        
        setShowContact(true);
        setPaymentStep('form');
        setShowPaymentPopup(false);
        setPhoneNumber('');
        setSelectedProvider('');
      }, 2000);
    }, 2000);
  };

  const resetPayment = () => {
    setPaymentStep('form');
    setPhoneNumber('');
    setSelectedProvider('');
  };

  const handleClosePopup = () => {
    setShowPaymentPopup(false);
    resetPayment();
  };

  return (
    <>
      <div 
        className={`profile-card ${showContact ? 'unlocked' : ''}`}
        onClick={handleCardClick}
      >
        <div className="profile-image-container">
          <img 
            src={image}
            alt={name}
            className="profile-image"
          />
          
          {verified && (
            <div className="verified-badge">
              ✓ Imethibitishwa
            </div>
          )}

          <button
            className={`like-button ${liked ? 'liked' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
          >
            <Heart size={16} />
          </button>
        </div>

        <div className="profile-info">
          <h4 className="profile-name">
            {name}, {age}
          </h4>
          
          <div className="profile-location">
            <GeoAlt size={12} />
            <span>{location}</span>
          </div>

          <p className="profile-hobby">
            {hobby}
          </p>

          {showContact ? (
            <div className="contact-unlocked">
              <div className="contact-item">
                <Whatsapp size={16} />
                <span>{contactInfo?.whatsapp}</span>
                <button className="copy-btn">Copy</button>
              </div>
              <div className="contact-item">
                <Telephone size={16} />
                <span>{contactInfo?.phone}</span>
                <button className="copy-btn">Call</button>
              </div>
            </div>
          ) : (
            <div className="contact-locked">
              <Lock size={14} />
              <span>Bonyeza kuona mawasiliano</span>
              <Badge className="price-badge">
                Tsh {price.toLocaleString()}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Payment Popup */}
      <Modal 
        show={showPaymentPopup} 
        onHide={handleClosePopup}
        centered
        className="payment-popup"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <Lock className="me-2" size={20} />
            Fungua Mawasiliano ya {name}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {paymentStep === 'form' && (
            <>
              <div className="price-info">
                <span className="price-label">Kiasi cha malipo:</span>
                <span className="price-amount">Tsh {price.toLocaleString()}</span>
              </div>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>
                    <Phone className="me-2" size={16} />
                    Namba yako ya simu:
                  </Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="+255 XXX XXX XXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="phone-input"
                  />
                  <Form.Text className="text-muted">
                    Tuma pesa kwa namba hii
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Chagua provider:</Form.Label>
                  <div className="provider-options">
                    <div 
                      className={`provider-option ${selectedProvider === 'mpesa' ? 'selected' : ''}`}
                      onClick={() => setSelectedProvider('mpesa')}
                    >
                      <input 
                        type="radio" 
                        name="provider" 
                        checked={selectedProvider === 'mpesa'}
                        onChange={() => setSelectedProvider('mpesa')}
                      />
                      <span>M-Pesa</span>
                    </div>
                    
                    <div 
                      className={`provider-option ${selectedProvider === 'tigo' ? 'selected' : ''}`}
                      onClick={() => setSelectedProvider('tigo')}
                    >
                      <input 
                        type="radio" 
                        name="provider" 
                        checked={selectedProvider === 'tigo'}
                        onChange={() => setSelectedProvider('tigo')}
                      />
                      <span>Tigo Pesa</span>
                    </div>
                    
                    <div 
                      className={`provider-option ${selectedProvider === 'airtel' ? 'selected' : ''}`}
                      onClick={() => setSelectedProvider('airtel')}
                    >
                      <input 
                        type="radio" 
                        name="provider" 
                        checked={selectedProvider === 'airtel'}
                        onChange={() => setSelectedProvider('airtel')}
                      />
                      <span>Airtel Money</span>
                    </div>
                  </div>
                </Form.Group>

                {selectedProvider && (
                  <div className="payment-instructions">
                    <h6>Maagizo ya malipo:</h6>
                    <p>
                      Tuma Tsh {price.toLocaleString()} kwa namba: <br />
                      <strong>
                        {selectedProvider === 'mpesa' && '0764 123 456'}
                        {selectedProvider === 'tigo' && '0712 123 456'}
                        {selectedProvider === 'airtel' && '0782 123 456'}
                      </strong>
                    </p>
                    <p className="small text-muted">
                      Baada ya kutuma, bonyeza "Nimalie Malipo"
                    </p>
                  </div>
                )}

                <Button 
                  variant="danger" 
                  className="w-100 mt-3"
                  onClick={handlePaymentSubmit}
                  disabled={!phoneNumber || !selectedProvider}
                >
                  <Cash className="me-2" size={16} />
                  Nimalie Malipo
                </Button>
              </Form>
            </>
          )}

          {paymentStep === 'processing' && (
            <div className="payment-processing">
              <div className="spinner"></div>
              <h5>Tunachakata malipo yako...</h5>
              <p className="text-muted">Tafadhali subiri</p>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="payment-success">
              <CheckCircle size={48} className="mb-3" />
              <h5>Malipo yamekubaliwa!</h5>
              <p className="text-muted mb-3">
                Tunakutumia mawasiliano ya {name} kwa njia ya push...
              </p>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ProfileCard;