// src/pages/NotFound.jsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { 
  EmojiFrown, 
  HouseDoor, 
  ArrowLeft,
  Search,
  QuestionCircle,
  Compass
} from 'react-bootstrap-icons';
import '../App.css';

function NotFound() {
  return (
    <div className="not-found-page">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8} xl={6}>
            
            {/* 404 Image/Icon */}
            <div className="not-found-icon">
              <span className="number">4</span>
              <div className="icon-wrapper">
                <EmojiFrown size={80} className="frown-icon" />
              </div>
              <span className="number">4</span>
            </div>

            {/* Error Message */}
            <h1 className="not-found-title">Page Not Found</h1>
            
            <p className="not-found-text">
              Oops! The page you're looking for doesn't exist or has been moved.
              <br />
              Let's get you back on track!
            </p>

            {/* Suggestions */}
            <div className="suggestions-box">
              <h5>You might want to:</h5>
              <ul>
                <li>
                  <Compass size={16} className="me-2" />
                  Check the URL for typos
                </li>
                <li>
                  <Search size={16} className="me-2" />
                  Search for what you're looking for
                </li>
                <li>
                  <HouseDoor size={16} className="me-2" />
                  Go back to our homepage
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <Button 
                as={Link} 
                to="/" 
                variant="danger" 
                size="lg" 
                className="home-btn"
              >
                <HouseDoor className="me-2" size={20} />
                Go to Homepage
              </Button>
              
              <Button 
                as={Link} 
                to="/browse" 
                variant="outline-secondary" 
                size="lg" 
                className="browse-btn"
              >
                <Search className="me-2" size={20} />
                Browse Profiles
              </Button>
            </div>

            {/* Help Link */}
            <div className="help-link mt-4">
              <QuestionCircle size={14} className="me-1" />
              Need help? <Link to="/contact">Contact Support</Link>
            </div>

            {/* Fun Fact */}
            <div className="fun-fact mt-5">
              <small className="text-muted">
                🔍 Fun fact: This page gets 404 visits more than our actual content!
              </small>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default NotFound;