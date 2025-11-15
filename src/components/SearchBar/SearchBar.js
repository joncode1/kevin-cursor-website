import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = ({ compact = false }) => {
  const [searchParams, setSearchParams] = useState({
    location: '',
    type: '',
    priceRange: '',
    bedrooms: ''
  });
  
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setSearchParams(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Build query string from search parameters
    const query = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) query.set(key, value);
    });
    
    navigate(`/properties?${query.toString()}`);
  };

  return (
    <form className={`search-bar ${compact ? 'search-bar-compact' : ''}`} onSubmit={handleSearch}>
      <h3 className="search-title">Find Your Perfect Property</h3>
      
      <div className="search-fields">
        <div className="search-field">
          <label htmlFor="location" className="search-label">Location</label>
          <input
            type="text"
            id="location"
            className="search-input"
            placeholder="Enter location..."
            value={searchParams.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="type" className="search-label">Property Type</label>
          <select
            id="type"
            className="search-select"
            value={searchParams.type}
            onChange={(e) => handleInputChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            <option value="House">House</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Loft">Loft</option>
            <option value="Villa">Villa</option>
            <option value="Studio">Studio</option>
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="price" className="search-label">Price Range</label>
          <select
            id="price"
            className="search-select"
            value={searchParams.priceRange}
            onChange={(e) => handleInputChange('priceRange', e.target.value)}
          >
            <option value="">Any Price</option>
            <option value="0-200000">Under $200k</option>
            <option value="200000-500000">$200k - $500k</option>
            <option value="500000-800000">$500k - $800k</option>
            <option value="800000-1200000">$800k - $1.2M</option>
            <option value="1200000-999999999">$1.2M+</option>
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="bedrooms" className="search-label">Bedrooms</label>
          <select
            id="bedrooms"
            className="search-select"
            value={searchParams.bedrooms}
            onChange={(e) => handleInputChange('bedrooms', e.target.value)}
          >
            <option value="">Any</option>
            <option value="0">Studio</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-secondary search-button">
        Search Properties
      </button>
    </form>
  );
};

export default SearchBar;