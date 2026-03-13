// src/pages/SugarMummy.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form } from 'react-bootstrap';
import { 
  Heart, 
  GeoAlt, 
  Search,
  Filter,
  Star,
  ShieldCheck,
  Clock,
  ChatDots,
  Telephone,
  Whatsapp,
  Lock,
  Gem
} from 'react-bootstrap-icons';
import '../SugarMummy.css';

function SugarMummy() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for sugar mummies
  const sugarMummies = [
    {
      id: 1,
      name: "Grace M.",
      age: 42,
      location: "Dar es Salaam",
      occupation: "Business Woman",
      income: "High",
      lookingFor: "Young gentleman 25-35",
      bio: "Successful business owner looking for someone to spoil and enjoy life with.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      online: true,
      interests: ["Travel", "Fine dining", "Luxury cars"]
    },
    {
      id: 2,
      name: "Elizabeth K.",
      age: 38,
      location: "Arusha",
      occupation: "Hotel Owner",
      income: "High",
      lookingFor: "Adventurous partner",
      bio: "Love traveling and trying new things. Looking for someone to share experiences with.",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      online: false,
      interests: ["Travel", "Adventure", "Photography"]
    },
    {
      id: 3,
      name: "Sarah J.",
      age: 45,
      location: "Mwanza",
      occupation: "Doctor",
      income: "High",
      lookingFor: "Serious relationship",
      bio: "Busy professional seeking genuine connection. Love fine dining and travel.",
      image: "https://images.unsplash.com/photo-1494790108777-466fd103c8ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      online: true,
      interests: ["Medicine", "Travel", "Fine wine"]
    },
    {
      id: 4,
      name: "Mary N.",
      age: 41,
      location: "Mbeya",
      occupation: "Entrepreneur",
      income: "High",
      lookingFor: "Fun companion",
      bio: "Love nightlife and having fun. Looking for someone to enjoy life with.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: false,
      online: true,
      interests: ["Nightlife", "Shopping", "Travel"]
    },
    {
      id: 5,
      name: "Jane W.",
      age: 39,
      location: "Zanzibar",
      occupation: "Hotel Manager",
      income: "High",
      lookingFor: "Travel partner",
      bio: "Live in paradise and want someone to share it with. Love beach life.",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      online: false,
      interests: ["Beach", "Swimming", "Travel"]
    },
    {
      id: 6,
      name: "Susan P.",
      age: 44,
      location: "Dodoma",
      occupation: "Politician",
      income: "High",
      lookingFor: "Discreet relationship",
      bio: "Busy professional seeking private and discreet companionship.",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      online: false,
      interests: ["Politics", "Travel", "Fine dining"]
    }
  ];

  // Locations filter
  const locations = [
    'All Locations',
    'Dar es Salaam',
    'Arusha',
    'Mwanza',
    'Mbeya',
    'Zanzibar',
    'Dodoma',
    'Morogoro',
    'Tanga'
  ];

  // Age ranges
  const ageRanges = [
    'All Ages',
    '35-40',
    '41-45',
    '46-50',
    '50+'
  ];

  // Filter function
  const filteredMummies = sugarMummies.filter(mummy => {
    const matchesSearch = mummy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mummy.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || selectedLocation === 'All Locations' || 
                           mummy.location.toLowerCase() === selectedLocation.toLowerCase();
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="sugar-page">
      {/* Header Section */}
      <div className="sugar-header">
        <Container>
  <Row className="align-items-center">
    <Col lg={8}>
      <h1 className="sugar-title">
        Find Your <span className="highlight">Sugar Mommy</span>
      </h1>
      <p className="sugar-subtitle">
        Connect with successful, generous women looking for meaningful connections
      </p>
      
      {/* Stats */}
      <div className="sugar-stats">
        <div className="stat-item">
          <span className="stat-number">1,247</span>
          <span className="stat-label">Active Profiles</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">892</span>
          <span className="stat-label">Verified</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">156</span>
          <span className="stat-label">Online Now</span>
        </div>
      </div>
    </Col>
    
    {/* Premium CTA */}
    <Col lg={4} className="text-lg-end mt-4 mt-lg-0">
      <div className="premium-cta">
        <Gem size={24} className="premium-icon" />
        <h4>Go Premium</h4>
        <p>Unlock unlimited messages & see who viewed you</p>
        <Button variant="danger" className="premium-btn">
          Upgrade Now
        </Button>
      </div>
    </Col>
  </Row>
</Container>
      </div>

      {/* Search & Filter Section */}
      <div className="search-section">
        <Container>
          <Row className="g-3">
            <Col md={6}>
              <div className="search-wrapper">
                <Search className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by name or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </Col>
            
            <Col md={3}>
              <Form.Select 
                className="filter-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                {locations.map(loc => (
                  <option key={loc} value={loc === 'All Locations' ? 'all' : loc}>
                    {loc}
                  </option>
                ))}
              </Form.Select>
            </Col>
            
            <Col md={3}>
              <Form.Select 
                className="filter-select"
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
              >
                {ageRanges.map(age => (
                  <option key={age} value={age === 'All Ages' ? 'all' : age}>
                    {age}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Profiles Grid */}
      <Container className="py-5">
        <Row className="g-4">
          {filteredMummies.map(mummy => (
            <Col key={mummy.id} lg={4} md={6}>
              <Card className="sugar-card">
                {/* Image Section */}
                <div className="card-image-wrapper">
                  <Card.Img 
                    variant="top" 
                    src={mummy.image} 
                    className="card-image"
                  />
                  
                  {/* Verified Badge */}
                  {mummy.verified && (
                    <div className="verified-badge">
                      <ShieldCheck size={14} />
                      Verified
                    </div>
                  )}
                  
                  {/* Online Status */}
                  {mummy.online && (
                    <div className="online-status">
                      <span className="online-dot"></span>
                      Online
                    </div>
                  )}
                  
                  {/* Like Button */}
                  <button className="like-btn">
                    <Heart size={18} />
                  </button>
                </div>

                <Card.Body>
                  {/* Name & Age */}
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h3 className="profile-name">
                      {mummy.name} <span className="profile-age">{mummy.age}</span>
                    </h3>
                    <Badge bg="danger" className="income-badge">
                      {mummy.income}
                    </Badge>
                  </div>

                  {/* Location */}
                  <div className="profile-location">
                    <GeoAlt size={14} />
                    <span>{mummy.location}</span>
                  </div>

                  {/* Occupation */}
                  <div className="profile-occupation">
                    {mummy.occupation}
                  </div>

                  {/* Looking For */}
                  <div className="looking-for">
                    <strong>Looking for:</strong> {mummy.lookingFor}
                  </div>

                  {/* Bio */}
                  <p className="profile-bio">{mummy.bio}</p>

                  {/* Interests */}
                  <div className="interests">
                    {mummy.interests.map((interest, index) => (
                      <Badge key={index} className="interest-tag">
                        {interest}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="action-buttons">
                    <Button variant="danger" className="action-btn">
                      <Whatsapp size={16} className="me-2" />
                      Message
                    </Button>
                    
                    <Button variant="outline-danger" className="action-btn">
                      <Lock size={16} className="me-2" />
                      View Contact
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Load More */}
        <div className="text-center mt-5">
          <Button variant="outline-danger" className="load-more-btn">
            Load More Profiles
          </Button>
        </div>
      </Container>

      {/* Tips Section */}
      <div className="tips-section">
        <Container>
          <h2 className="tips-title">Tips for Sugar Dating</h2>
          <Row className="g-4">
            <Col md={4}>
              <div className="tip-card">
                <div className="tip-icon">💰</div>
                <h4>Be Clear About Expectations</h4>
                <p>Discuss arrangements openly and honestly from the start.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="tip-card">
                <div className="tip-icon">🤝</div>
                <h4>Respect Boundaries</h4>
                <p>Mutual respect is key to a successful sugar relationship.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="tip-card">
                <div className="tip-icon">⭐</div>
                <h4>Stay Safe</h4>
                <p>Always meet in public places and tell someone where you're going.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default SugarMummy;