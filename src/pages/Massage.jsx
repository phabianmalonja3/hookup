// src/pages/Massage.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, Modal } from 'react-bootstrap';
import { 
  Search,
  GeoAlt,
  Star,
  Clock,
  Telephone,
  Whatsapp,
  Heart,
  ShieldCheck,
  Gem,
  Person,
  Calendar,
  ChevronRight,
  Filter,
  Map,
  Wifi,
  Cup,
  Snow,
  Fire
} from 'react-bootstrap-icons';
import { Link } from 'react-router-dom';
import '../Massage.css';

function Massage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Massage Services Data
  const massageServices = [
    {
      id: 1,
      name: "Serenity Spa & Massage",
      location: "Dar es Salaam, Msasani",
      distance: "2.5 km",
      rating: 4.8,
      reviews: 342,
      price: 45000,
      duration: "60 min",
      type: "Swedish Massage",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      featured: true,
      open: true,
      closes: "10:00 PM",
      phone: "+255 712 345 678",
      whatsapp: "+255 712 345 678",
      description: "Professional Swedish massage to relax your muscles and improve circulation. Our therapists are certified with over 10 years experience.",
      amenities: ["Free WiFi", "Shower", "Changing Room", "Refreshments"],
      therapists: [
        { name: "Sarah", gender: "Female", experience: "8 years" },
        { name: "Grace", gender: "Female", experience: "5 years" }
      ]
    },
    {
      id: 2,
      name: "Tranquil Hands Therapy",
      location: "Dar es Salaam, Masaki",
      distance: "3.8 km",
      rating: 4.9,
      reviews: 256,
      price: 55000,
      duration: "90 min",
      type: "Deep Tissue",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734ab2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      featured: false,
      open: true,
      closes: "11:00 PM",
      phone: "+255 756 789 012",
      whatsapp: "+255 756 789 012",
      description: "Deep tissue massage targeting chronic tension and muscle knots. Ideal for athletes and those with physical jobs.",
      amenities: ["Free WiFi", "Shower", "Steam Room", "Herbal Tea"],
      therapists: [
        { name: "John", gender: "Male", experience: "12 years" },
        { name: "Michael", gender: "Male", experience: "7 years" }
      ]
    },
    {
      id: 3,
      name: "Oriental Wellness Spa",
      location: "Arusha, Sekei",
      distance: "1.2 km",
      rating: 4.7,
      reviews: 189,
      price: 40000,
      duration: "60 min",
      type: "Thai Massage",
      image: "https://images.unsplash.com/photo-1600334129120-300c09f48c98?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      featured: false,
      open: true,
      closes: "9:00 PM",
      phone: "+255 789 123 456",
      whatsapp: "+255 789 123 456",
      description: "Traditional Thai massage combining acupressure and assisted yoga stretches. Rejuvenate your body and mind.",
      amenities: ["Free WiFi", "Tea", "Quiet Room", "Parking"],
      therapists: [
        { name: "Lily", gender: "Female", experience: "6 years" },
        { name: "Mai", gender: "Female", experience: "4 years" }
      ]
    },
    {
      id: 4,
      name: "Aroma Bliss Spa",
      location: "Mwanza, City Center",
      distance: "0.8 km",
      rating: 4.6,
      reviews: 124,
      price: 38000,
      duration: "60 min",
      type: "Aromatherapy",
      image: "https://images.unsplash.com/photo-1600334129120-300c09f48c98?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: false,
      featured: false,
      open: true,
      closes: "8:00 PM",
      phone: "+255 765 432 109",
      whatsapp: "+255 765 432 109",
      description: "Aromatherapy massage using essential oils to enhance relaxation and mood. Choose from lavender, eucalyptus, or peppermint.",
      amenities: ["Free WiFi", "Aromatherapy", "Refreshments", "Relaxation Lounge"],
      therapists: [
        { name: "Anna", gender: "Female", experience: "5 years" },
        { name: "Rose", gender: "Female", experience: "3 years" }
      ]
    },
    {
      id: 5,
      name: "Hot Stone Therapy",
      location: "Mbeya, Forest Hill",
      distance: "4.1 km",
      rating: 4.9,
      reviews: 98,
      price: 65000,
      duration: "90 min",
      type: "Hot Stone",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      featured: true,
      open: false,
      closes: "Closed",
      phone: "+255 713 456 789",
      whatsapp: "+255 713 456 789",
      description: "Hot stone massage using smooth, heated stones to melt away tension and promote deep relaxation.",
      amenities: ["Heated Stones", "Shower", "Herbal Tea", "Relaxation Area"],
      therapists: [
        { name: "David", gender: "Male", experience: "10 years" }
      ]
    },
    {
      id: 6,
      name: "Couples Retreat Spa",
      location: "Zanzibar, Stone Town",
      distance: "0.5 km",
      rating: 5.0,
      reviews: 67,
      price: 120000,
      duration: "120 min",
      type: "Couples Massage",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734ab2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true,
      featured: true,
      open: true,
      closes: "10:00 PM",
      phone: "+255 777 888 999",
      whatsapp: "+255 777 888 999",
      description: "Romantic couples massage in a private room with ocean view. Perfect for anniversaries and special occasions.",
      amenities: ["Ocean View", "Champagne", "Chocolate", "Private Room", "Jacuzzi"],
      therapists: [
        { name: "Emma & James", gender: "Couple", experience: "15 years combined" }
      ]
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

  // Massage types
  const massageTypes = [
    'All Types',
    'Swedish Massage',
    'Deep Tissue',
    'Thai Massage',
    'Aromatherapy',
    'Hot Stone',
    'Couples Massage',
    'Sports Massage',
    'Prenatal Massage'
  ];

  // Price ranges
  const priceRanges = [
    'All Prices',
    'Under Tsh 40,000',
    'Tsh 40,000 - 60,000',
    'Tsh 60,000 - 80,000',
    'Above Tsh 80,000'
  ];

  // Filter function
  const filteredServices = massageServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || selectedLocation === 'All Locations' || 
                           service.location.includes(selectedLocation);
    const matchesType = selectedType === 'all' || selectedType === 'All Types' || 
                       service.type === selectedType;
    
    let matchesPrice = true;
    if (selectedPrice === 'Under Tsh 40,000') {
      matchesPrice = service.price < 40000;
    } else if (selectedPrice === 'Tsh 40,000 - 60,000') {
      matchesPrice = service.price >= 40000 && service.price <= 60000;
    } else if (selectedPrice === 'Tsh 60,000 - 80,000') {
      matchesPrice = service.price >= 60000 && service.price <= 80000;
    } else if (selectedPrice === 'Above Tsh 80,000') {
      matchesPrice = service.price > 80000;
    }
    
    return matchesSearch && matchesLocation && matchesType && matchesPrice;
  });

  const handleBookNow = (service) => {
    setSelectedService(service);
    setShowBookingModal(true);
  };

  // Render stars for rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star key={i} size={14} className={i <= rating ? 'star-filled' : 'star-empty'} />
      );
    }
    return stars;
  };

  return (
    <div className="massage-page">
      {/* Hero Section */}
      <div className="massage-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={7}>
              <h1 className="massage-hero-title">
                Professional <span className="highlight">Massage Services</span>
              </h1>
              <p className="massage-hero-subtitle">
                Relax, rejuvenate, and refresh with Tanzania's best massage therapists
              </p>
              
              {/* Stats */}
              <div className="massage-stats">
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Certified Therapists</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Massage Types</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Booking Available</span>
                </div>
              </div>
            </Col>
            
            <Col lg={5} className="d-none d-lg-block">
              <div className="hero-image">
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Massage" />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Search and Filter Section */}
      <div className="massage-search-section">
        <Container>
          <Row className="g-3">
            <Col md={5}>
              <div className="search-wrapper">
                <Search className="search-icon" size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by spa name or treatment..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </Col>
            
            <Col md={3}>
              <div className="filter-select-wrapper">
                <GeoAlt className="filter-icon" size={16} />
                <select 
                  className="filter-select"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc === 'All Locations' ? 'all' : loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </Col>
            
            <Col md={2}>
              <div className="filter-select-wrapper">
                <Fire className="filter-icon" size={16} />
                <select 
                  className="filter-select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  {massageTypes.map(type => (
                    <option key={type} value={type === 'All Types' ? 'all' : type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </Col>
            
            <Col md={2}>
              <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={16} className="me-2" />
                Filters
              </button>
            </Col>
          </Row>

          {/* Advanced Filters */}
          {showFilters && (
            <Row className="mt-3 advanced-filters">
              <Col md={4}>
                <label>Price Range</label>
                <select 
                  className="form-select"
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                >
                  {priceRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </Col>
              
              <Col md={4}>
                <label>Rating</label>
                <select className="form-select">
                  <option>Any Rating</option>
                  <option>4.5+ Stars</option>
                  <option>4.0+ Stars</option>
                  <option>3.5+ Stars</option>
                </select>
              </Col>
              
              <Col md={4}>
                <label>Availability</label>
                <select className="form-select">
                  <option>Any Time</option>
                  <option>Open Now</option>
                  <option>Today</option>
                  <option>Tomorrow</option>
                </select>
              </Col>
            </Row>
          )}
        </Container>
      </div>

      {/* Results Count */}
      <Container className="mt-4">
        <div className="results-count">
          <span>{filteredServices.length} massage services found</span>
          <Badge bg="light" text="dark" className="ms-2">Updated today</Badge>
        </div>
      </Container>

      {/* Massage Services Grid */}
      <Container className="py-4">
        <Row className="g-4">
          {filteredServices.map(service => (
            <Col key={service.id} lg={4} md={6}>
              <Card className="massage-card">
                {/* Image */}
                <div className="massage-card-image">
                  <Card.Img variant="top" src={service.image} />
                  
                  {/* Badges */}
                  <div className="image-badges">
                    {service.verified && (
                      <Badge bg="primary" className="verified-badge">
                        <ShieldCheck size={12} className="me-1" />
                        Verified
                      </Badge>
                    )}
                    {service.featured && (
                      <Badge bg="danger" className="featured-badge">
                        <Gem size={12} className="me-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  {/* Open/Closed Status */}
                  <div className={`status-badge ${service.open ? 'open' : 'closed'}`}>
                    {service.open ? `Open until ${service.closes}` : 'Closed'}
                  </div>
                  
                  {/* Favorite Button */}
                  <button className="favorite-btn">
                    <Heart size={16} />
                  </button>
                </div>

                <Card.Body>
                  {/* Title and Rating */}
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h3 className="massage-title">{service.name}</h3>
                    <div className="rating">
                      <span className="rating-value">{service.rating}</span>
                      <div className="stars">
                        {renderStars(Math.floor(service.rating))}
                      </div>
                      <span className="reviews">({service.reviews})</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="massage-location">
                    <GeoAlt size={14} className="me-1" />
                    <span>{service.location}</span>
                    <span className="distance">{service.distance}</span>
                  </div>

                  {/* Type and Duration */}
                  <div className="massage-meta">
                    <span className="meta-item">
                      <Fire size={14} className="me-1" />
                      {service.type}
                    </span>
                    <span className="meta-item">
                      <Clock size={14} className="me-1" />
                      {service.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="massage-description">{service.description}</p>

                  {/* Amenities */}
                  <div className="amenities">
                    {service.amenities.slice(0, 3).map((item, idx) => (
                      <Badge key={idx} bg="light" text="dark" className="amenity-badge">
                        {item === 'Free WiFi' && <Wifi size={12} className="me-1" />}
                        {item === 'Shower' && <Cup size={12} className="me-1" />}
                        {item === 'Refreshments' && <Cup size={12} className="me-1" />}
                        {item}
                      </Badge>
                    ))}
                    {service.amenities.length > 3 && (
                      <Badge bg="light" text="dark" className="amenity-badge">
                        +{service.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Price and Book */}
                  <div className="price-book-section">
                    <div className="price">
                      <span className="currency">Tsh</span>
                      <span className="amount">{service.price.toLocaleString()}</span>
                      <span className="period">/{service.duration}</span>
                    </div>
                    <Button 
                      variant="danger" 
                      size="sm" 
                      className="book-btn"
                      onClick={() => handleBookNow(service)}
                    >
                      Book Now
                    </Button>
                  </div>

                  {/* Quick Contact */}
                  <div className="quick-contact">
                    <Button variant="outline-success" size="sm" className="contact-btn">
                      <Whatsapp size={14} className="me-1" />
                      WhatsApp
                    </Button>
                    <Button variant="outline-primary" size="sm" className="contact-btn">
                      <Telephone size={14} className="me-1" />
                      Call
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
            Load More Services
          </Button>
        </div>
      </Container>

      {/* Why Choose Us Section */}
      <div className="why-choose-section">
        <Container>
          <h2 className="section-title">Why Choose Our Massage Services</h2>
          <Row className="g-4">
            <Col md={3}>
              <div className="feature-card">
                <div className="feature-icon">
                  <ShieldCheck size={32} />
                </div>
                <h4>Certified Therapists</h4>
                <p>All our therapists are professionally trained and certified</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-card">
                <div className="feature-icon">
                  <Clock size={32} />
                </div>
                <h4>Flexible Hours</h4>
                <p>Book appointments 24/7 at your convenience</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-card">
                <div className="feature-icon">
                  <GeoAlt size={32} />
                </div>
                <h4>Convenient Locations</h4>
                <p>Spas across all major cities in Tanzania</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-card">
                <div className="feature-icon">
                  <Gem size={32} />
                </div>
                <h4>Premium Experience</h4>
                <p>Luxury amenities and relaxing environments</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} centered size="lg" className="booking-modal">
        <Modal.Header closeButton>
          <Modal.Title>Book Massage at {selectedService?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedService && (
            <Row>
              <Col md={5}>
                <img src={selectedService.image} alt={selectedService.name} className="modal-image" />
                <div className="modal-service-info mt-3">
                  <h5>{selectedService.name}</h5>
                  <p><GeoAlt size={14} /> {selectedService.location}</p>
                  <div className="modal-rating">
                    {renderStars(Math.floor(selectedService.rating))}
                    <span className="ms-2">{selectedService.rating} ({selectedService.reviews} reviews)</span>
                  </div>
                </div>
              </Col>
              <Col md={7}>
                <Form>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Your Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter your name" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control type="tel" placeholder="+255 XXX XXX XXX" />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Select Service</Form.Label>
                        <Form.Select>
                          <option>{selectedService.type} - {selectedService.duration}</option>
                          <option>Swedish Massage - 60 min (Tsh 45,000)</option>
                          <option>Deep Tissue - 90 min (Tsh 65,000)</option>
                          <option>Hot Stone - 90 min (Tsh 75,000)</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Select Therapist</Form.Label>
                        <Form.Select>
                          {selectedService.therapists.map((t, idx) => (
                            <option key={idx}>{t.name} ({t.gender}) - {t.experience}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Date</Form.Label>
                        <Form.Control type="date" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Time</Form.Label>
                        <Form.Select>
                          <option>9:00 AM</option>
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>12:00 PM</option>
                          <option>1:00 PM</option>
                          <option>2:00 PM</option>
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                          <option>5:00 PM</option>
                          <option>6:00 PM</option>
                          <option>7:00 PM</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Special Requests</Form.Label>
                    <Form.Control as="textarea" rows={2} placeholder="Any specific requirements?" />
                  </Form.Group>

                  <div className="booking-summary">
                    <h6>Booking Summary</h6>
                    <div className="d-flex justify-content-between">
                      <span>{selectedService.type} - {selectedService.duration}</span>
                      <span className="text-danger fw-bold">Tsh {selectedService.price.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button variant="danger" className="w-100 mt-3 py-3" onClick={() => setShowBookingModal(false)}>
                    Confirm Booking
                  </Button>

                  <p className="text-center text-muted small mt-3">
                    <ShieldCheck size={12} className="me-1" />
                    You won't be charged yet. Pay at the spa.
                  </p>
                </Form>
              </Col>
            </Row>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Massage;