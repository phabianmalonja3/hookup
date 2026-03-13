// src/components/SearchFilter.js
import React, { useState, useRef, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { Search, GeoAlt } from 'react-bootstrap-icons';
import '../SearchFilter.css'; // Tumia CSS file yake yenyewe

function SearchFilter() {
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Mikoa Yote');
  const [showRegions, setShowRegions] = useState(false);
  
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const regions = [
    'Mikoa Yote',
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
    // Add your search logic here
  };

  const selectRegion = (region) => {
    setSelectedRegion(region);
    setShowRegions(false);
    
    // Focus back on search input after selecting region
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
        <div className="search-filter-content">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              
              <input
                ref={searchInputRef}
                type="text"
                className="search-input"
                placeholder="Tafuta kwa jina, hobby, au mahali..."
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
                Tafuta
              </button>
            </div>
          </form>

          {/* Region Filter */}
          <div className="region-filter-wrapper" ref={dropdownRef}>
            <button
              className={`region-selector ${selectedRegion !== 'Mikoa Yote' ? 'active' : ''}`}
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
                  <span>Chagua mkoa</span>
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
      </Container>
    </div>
  );
}

export default SearchFilter;