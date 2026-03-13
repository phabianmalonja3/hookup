// src/pages/SponsorDashboard.jsx
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Gem, GraphUp, People, CurrencyExchange } from 'react-bootstrap-icons';

function SponsorDashboard() {
  return (
    <div className="sponsor-dashboard">
      <Container>
        <h2>Sponsor Dashboard</h2>
        
        {/* Earnings Overview */}
        <Row className="g-4">
          <Col md={4}>
            <Card className="earnings-card">
              <Card.Body>
                <h6>Total Earnings</h6>
                <h3>Tsh 45,890</h3>
                <p>+20% from last month</p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4}>
            <Card className="earnings-card">
              <Card.Body>
                <h6>Referrals</h6>
                <h3>28</h3>
                <p>5 pending commissions</p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4}>
            <Card className="earnings-card">
              <Card.Body>
                <h6>Profile Views</h6>
                <h3>1,247</h3>
                <p>Top 10% this week</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}