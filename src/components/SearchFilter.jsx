// src/components/SearchFilter.js
import React, { useState, useRef, useEffect } from 'react';
import { Button, Container } from 'react-bootstrap';
import { Search, GeoAlt, Lock, Gem, Whatsapp, Unlock } from 'react-bootstrap-icons';
import '../SearchFilter.css';
import { Link } from 'react-router-dom';

function SearchFilter() {
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Counties');
  const [showRegions, setShowRegions] = useState(false);
  
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const regions = [
    'All Counties',
    'Dar es Salaam',
    'Arusha',
    'Mwanza',
    'Mbeya',
    'Zanzibar',
    'Dodoma',
    'Morogoro',
    'Tanga',
    'Kilimanjaro',
    'Kigoma',
    'Manyara',
    'Kagera',
    'Ruvuma',
    'Rukwa',
    'Njombe',
    'Tabora',
    'Shinyanga',
    'Simiyu',
    'Geita',
    'Katavi',
    'Songwe',
    'Lindi',
    'Mtwara',
    'Pwani',
    'Iringa'
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowRegions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchText, 'in', selectedRegion);
  };

  const selectRegion = (region) => {
    setSelectedRegion(region);
    setShowRegions(false);
    
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const clearSearch = () => {
    setSearchText('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div className="search-filter">
      <Container>
        {/* Search and Filter Section */}
        <div className="search-filter-content">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <input
                ref={searchInputRef}
                type="text"
                className="search-input"
                placeholder="Search by name, interest, or keyword..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              
              {searchText && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
              
              <button type="submit" className="search-submit">
                <Search size={16} className="me-1" />
                Search
              </button>
            </div>
          </form>

          {/* Region Filter */}
          <div className="region-filter-wrapper" ref={dropdownRef}>
            <button
              className={`region-selector ${selectedRegion !== 'All Counties' ? 'active' : ''}`}
              onClick={() => setShowRegions(!showRegions)}
              type="button"
            >
              <GeoAlt className="region-icon" size={16} />
              <span className="region-text">{selectedRegion}</span>
              <span className={`region-arrow ${showRegions ? 'open' : ''}`}>▼</span>
            </button>

            {/* Region Dropdown */}
            {showRegions && (
              <div className="region-dropdown">
                <div className="region-dropdown-header">
                  <GeoAlt size={14} className="me-2" />
                  <span>Select County</span>
                </div>
                
                <div className="region-list">
                  {regions.map((region) => (
                    <button
                      key={region}
                      className={`region-option ${selectedRegion === region ? 'active' : ''}`}
                      onClick={() => selectRegion(region)}
                      type="button"
                    >
                      <span>{region}</span>
                      {selectedRegion === region && (
                        <span className="check-mark">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ============================================ */}
        {/* SPONSOR BANNER - Added Below */}
        {/* ============================================ */}
        <div className="sponsor-banner">
          <div className="sponsor-banner-content">
            <div className="sponsor-message">
              <Lock className="sponsor-lock-icon" size={18} />
              <span className="sponsor-text">
                <Whatsapp className="whatsapp-icon" size={16} />
                Upgrade to view WhatsApp contacts — unlock all profiles instantly
              </span>
            </div>
            
            <div className="sponsor-actions">
              <button className="plans-link">
                See Plans from Tsh 2,999 →
              </button>
              
              <Button as={Link} to="/sponsor/register" className="sponsor-button">
                <Gem className="me-2" size={16} />
                Become a Sponsor
              </Button >
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default SearchFilter;