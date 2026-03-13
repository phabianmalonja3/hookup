// src/pages/UserDashboard.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, ProgressBar, Badge } from 'react-bootstrap';
import { 
  Person, 
  Heart, 
  ChatDots, 
  Eye, 
  Star, 
  Gear, 
  CreditCard,
  Clock,
  CheckCircle,
  Camera,
  GeoAlt,
  Calendar,
  GraphUp
} from 'react-bootstrap-icons';
import './Dashboard.css';

function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="dashboard">
      <Container fluid>
        <Row>
          {/* ======================================== */}
          {/* SIDEBAR - LEFT MENU */}
          {/* ======================================== */}
          <Col lg={3} xl={2} className="dashboard-sidebar">
            <div className="sidebar-header">
              <h4>My Account</h4>
              <p>sarah@example.com</p>
            </div>
            
            <nav className="sidebar-nav">
              <button 
                className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <GraphUp size={18} />
                <span>Overview</span>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <Person size={18} />
                <span>My Profile</span>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'matches' ? 'active' : ''}`}
                onClick={() => setActiveTab('matches')}
              >
                <Heart size={18} />
                <span>My Matches</span>
                <Badge bg="danger" className="ms-auto">3</Badge>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'messages' ? 'active' : ''}`}
                onClick={() => setActiveTab('messages')}
              >
                <ChatDots size={18} />
                <span>Messages</span>
                <Badge bg="danger" className="ms-auto">5</Badge>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'views' ? 'active' : ''}`}
                onClick={() => setActiveTab('views')}
              >
                <Eye size={18} />
                <span>Profile Views</span>
                <Badge bg="secondary" className="ms-auto">24</Badge>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
                onClick={() => setActiveTab('favorites')}
              >
                <Star size={18} />
                <span>Favorites</span>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'subscription' ? 'active' : ''}`}
                onClick={() => setActiveTab('subscription')}
              >
                <CreditCard size={18} />
                <span>Subscription</span>
              </button>
              
              <button 
                className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <Gear size={18} />
                <span>Settings</span>
              </button>
            </nav>
            
            <div className="sidebar-footer">
              <Button variant="outline-danger" className="logout-btn">
                Logout
              </Button>
            </div>
          </Col>

          {/* ======================================== */}
          {/* MAIN CONTENT - RIGHT SIDE */}
          {/* ======================================== */}
          <Col lg={9} xl={10} className="dashboard-main">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="dashboard-content">
                <h2 className="content-title">Dashboard Overview</h2>
                
                {/* Stats Cards */}
                <Row className="g-4 mb-4">
                  <Col md={3}>
                    <Card className="stat-card">
                      <Card.Body>
                        <div className="stat-icon bg-primary-light">
                          <Eye size={24} />
                        </div>
                        <div className="stat-details">
                          <h3>1,247</h3>
                          <p>Profile Views</p>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  
                  <Col md={3}>
                    <Card className="stat-card">
                      <Card.Body>
                        <div className="stat-icon bg-success-light">
                          <Heart size={24} />
                        </div>
                        <div className="stat-details">
                          <h3>28</h3>
                          <p>Matches</p>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  
                  <Col md={3}>
                    <Card className="stat-card">
                      <Card.Body>
                        <div className="stat-icon bg-warning-light">
                          <ChatDots size={24} />
                        </div>
                        <div className="stat-details">
                          <h3>15</h3>
                          <p>Messages</p>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  
                  <Col md={3}>
                    <Card className="stat-card">
                      <Card.Body>
                        <div className="stat-icon bg-info-light">
                          <Star size={24} />
                        </div>
                        <div className="stat-details">
                          <h3>8</h3>
                          <p>Favorites</p>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                {/* Recent Activity */}
                <Row className="g-4">
                  <Col lg={8}>
                    <Card className="activity-card">
                      <Card.Header>
                        <h5>Recent Activity</h5>
                      </Card.Header>
                      <Card.Body>
                        <div className="activity-list">
                          {[1,2,3,4,5].map(item => (
                            <div key={item} className="activity-item">
                              <div className="activity-icon">
                                <Eye size={16} />
                              </div>
                              <div className="activity-details">
                                <p><strong>John D.</strong> viewed your profile</p>
                                <small>2 minutes ago</small>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  
                  <Col lg={4}>
                    <Card className="plan-card">
                      <Card.Header>
                        <h5>Current Plan</h5>
                      </Card.Header>
                      <Card.Body>
                        <div className="plan-info">
                          <Badge bg="warning" className="plan-badge">PREMIUM</Badge>
                          <h3 className="plan-price">Tsh 8,999<span>/month</span></h3>
                          <p className="plan-renewal">Renews on May 15, 2024</p>
                          
                          <div className="plan-features-mini">
                            <div className="feature">
                              <CheckCircle size={14} className="text-success" />
                              <span>Unlimited contacts</span>
                            </div>
                            <div className="feature">
                              <CheckCircle size={14} className="text-success" />
                              <span>Advanced filters</span>
                            </div>
                          </div>
                          
                          <Button variant="outline-danger" size="sm" className="w-100 mt-3">
                            Upgrade to Sponsor
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="dashboard-content">
                <h2 className="content-title">My Profile</h2>
                
                <Row>
                  <Col lg={4}>
                    <Card className="profile-card">
                      <Card.Body className="text-center">
                        <div className="profile-image-large">
                          <img src="https://images.unsplash.com/photo-1494790108777-466fd103c8ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Profile" />
                          <button className="camera-btn">
                            <Camera size={16} />
                          </button>
                        </div>
                        <h3 className="mt-3">Sarah Johnson</h3>
                        <p className="text-muted">Member since Jan 2024</p>
                        
                        <div className="profile-stats-mini">
                          <div className="stat">
                            <span className="value">87%</span>
                            <span className="label">Profile Strength</span>
                          </div>
                          <ProgressBar now={87} variant="danger" className="mt-2" />
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  
                  <Col lg={8}>
                    <Card>
                      <Card.Body>
                        <h5>Personal Information</h5>
                        
                        <div className="info-grid">
                          <div className="info-item">
                            <label>Full Name</label>
                            <p>Sarah Johnson</p>
                          </div>
                          <div className="info-item">
                            <label>Age</label>
                            <p>24 years</p>
                          </div>
                          <div className="info-item">
                            <label>Location</label>
                            <p><GeoAlt size={14} /> Dar es Salaam</p>
                          </div>
                          <div className="info-item">
                            <label>Member Since</label>
                            <p><Calendar size={14} /> January 15, 2024</p>
                          </div>
                          <div className="info-item">
                            <label>Email</label>
                            <p>sarah@example.com</p>
                          </div>
                          <div className="info-item">
                            <label>Phone</label>
                            <p>+255 712 345 678</p>
                          </div>
                        </div>
                        
                        <hr />
                        
                        <h5 className="mt-4">About Me</h5>
                        <p>I'm a passionate traveler who loves exploring new places. Looking for someone to share adventures with. I enjoy fine dining, beach holidays, and cultural experiences.</p>
                        
                        <h5 className="mt-4">Interests</h5>
                        <div className="interests-list">
                          <Badge bg="light" text="dark" className="interest-tag">Travel</Badge>
                          <Badge bg="light" text="dark" className="interest-tag">Photography</Badge>
                          <Badge bg="light" text="dark" className="interest-tag">Fine Dining</Badge>
                          <Badge bg="light" text="dark" className="interest-tag">Beach</Badge>
                          <Badge bg="light" text="dark" className="interest-tag">Music</Badge>
                        </div>
                        
                        <Button variant="danger" className="mt-4">
                          Edit Profile
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </div>
            )}

            {/* MATCHES TAB */}
            {activeTab === 'matches' && (
              <div className="dashboard-content">
                <h2 className="content-title">My Matches</h2>
                
                <Row className="g-4">
                  {[1,2,3,4,5,6].map(match => (
                    <Col key={match} lg={4} md={6}>
                      <Card className="match-card">
                        <div className="match-image">
                          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Match" />
                          <div className="match-online"></div>
                        </div>
                        <Card.Body>
                          <h5>John Doe, 28</h5>
                          <p className="text-muted"><GeoAlt size={12} /> Arusha</p>
                          <div className="match-actions">
                            <Button variant="outline-danger" size="sm">
                              <ChatDots size={14} /> Message
                            </Button>
                            <Button variant="danger" size="sm">
                              <Heart size={14} /> Match
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default UserDashboard;