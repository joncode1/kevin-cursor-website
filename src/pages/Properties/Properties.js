import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import { properties } from '../../data/mockData';
import './Properties.css';

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    let filtered = [...properties];

    // Apply filters from URL search params
    const location = searchParams.get('location');
    const type = searchParams.get('type');
    const priceRange = searchParams.get('priceRange');
    const bedrooms = searchParams.get('bedrooms');

    if (location) {
      filtered = filtered.filter(property =>
        property.location.toLowerCase().includes(location.toLowerCase()) ||
        property.address.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (type) {
      filtered = filtered.filter(property => property.type === type);
    }

    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(property => {
        return property.price >= min && (max === 999999999 || property.price <= max);
      });
    }

    if (bedrooms) {
      const minBedrooms = parseInt(bedrooms);
      filtered = filtered.filter(property => property.bedrooms >= minBedrooms);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'bedrooms':
        filtered.sort((a, b) => b.bedrooms - a.bedrooms);
        break;
      case 'area':
        filtered.sort((a, b) => b.area - a.area);
        break;
      default:
        // Featured properties first
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    setFilteredProperties(filtered);
  }, [searchParams, sortBy]);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  return (
    <div className="properties-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Properties</h1>
          <p>Discover your perfect home from our extensive collection</p>
        </div>

        {/* Search Bar */}
        <SearchBar compact={true} />

        {/* Results Header */}
        <div className="results-header">
          <div className="results-count">
            <span>{filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Found</span>
          </div>
          
          <div className="sort-controls">
            <label htmlFor="sort" className="sort-label">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={handleSortChange}
              className="sort-select"
            >
              <option value="default">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="bedrooms">Most Bedrooms</option>
              <option value="area">Largest Area</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="properties-grid">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-content">
              <h3>No properties found</h3>
              <p>Try adjusting your search criteria or browse all available properties.</p>
              <button 
                onClick={() => window.location.href = '/properties'}
                className="btn btn-primary"
              >
                View All Properties
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;