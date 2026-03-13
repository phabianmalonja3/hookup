// src/pages/Home.js
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import NavigationBar from '../components/NavigationBar';
import BrowseHeader from '../components/BrowseHeader';
import SearchFilter from '../components/SearchFilter';
import ProfileCard from '../components/ProfileCard';
import UpgradeBanner from '../components/UpgradeBanner';
import CookieConsent from '../components/CookieConsent'; // Import CookieConsent
import { Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';

function Home() {
  // Sample profiles data
  const profiles = [
    { 
      id: 1, 
      name: "Sarah", 
      age: 24, 
      location: "Dar es Salaam", 
      hobby: "Kahawa • Safari • Muziki",
      image: "https://images.unsplash.com/photo-1494790108777-466fd103c8ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    },
    { 
      id: 2, 
      name: "John", 
      age: 28, 
      location: "Arusha", 
      hobby: "Safari • Michezo • Kupika",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    },
    { 
      id: 3, 
      name: "Aisha", 
      age: 26, 
      location: "Mwanza", 
      hobby: "Kusoma • Kuandika • Muziki",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: false 
    },
    { 
      id: 4, 
      name: "Michael", 
      age: 31, 
      location: "Mbeya", 
      hobby: "Biashara • Safari • Michezo",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    },
    { 
      id: 5, 
      name: "Grace", 
      age: 23, 
      location: "Zanzibar", 
      hobby: "Tour guide • Kupika • Muziki",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    },
    { 
      id: 6, 
      name: "David", 
      age: 29, 
      location: "Dodoma", 
      hobby: "Vitabu • Michezo • Siasa",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: false 
    },
    { 
      id: 7, 
      name: "Mary", 
      age: 27, 
      location: "Morogoro", 
      hobby: "Kufundisha • Watoto • Muziki",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    },
    { 
      id: 8, 
      name: "James", 
      age: 32, 
      location: "Tanga", 
      hobby: "Uhandisi • Michezo • Safari",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      verified: true 
    }
  ];

  return (
    <div className="app">
      {/* Cookie/Payment Popup */}
      <CookieConsent />
      
      
      <BrowseHeader />
      <SearchFilter />
      
      <Container className="py-5">
        <Row className="g-4">
          {profiles.map(profile => (
            <Col key={profile.id} lg={3} md={4} sm={6} xs={12}>
              <ProfileCard profile={profile} />
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <button className="btn-load-more">
            Onyesha Zaidi
          </button>
        </div>
      </Container>

      <UpgradeBanner />
    </div>
  );
}

export default Home;