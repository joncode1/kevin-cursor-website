import React from 'react';
import { Link } from 'react-router-dom';
import './PropertyCard.css';

const PropertyCard = ({ property }) => {
  const {
    id,
    title,
    price,
    location,
    bedrooms,
    bathrooms,
    area,
    type,
    status,
    images,
    featured
  } = property;

  const formatPrice = (price) => {
    if (status === 'For Rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  const primaryImage = images && images[0] ? images[0] : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80';

  return (
    <div className={`property-card ${featured ? 'property-card-featured' : ''}`}>
      {featured && <div className="featured-badge">Featured</div>}
      
      <div className="property-image-container">
        <Link to={`/property/${id}`}>
          <img
            src={primaryImage}
            alt={title}
            className="property-image"
            loading="lazy"
          />
        </Link>
        <div className="property-status">
          <span className={`status-badge ${status === 'For Rent' ? 'status-rent' : 'status-sale'}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="property-content">
        <div className="property-header">
          <Link to={`/property/${id}`} className="property-title-link">
            <h3 className="property-title">{title}</h3>
          </Link>
          <p className="property-price">{formatPrice(price)}</p>
        </div>

        <div className="property-location">
          <span className="location-icon">📍</span>
          <span>{location}</span>
        </div>

        <div className="property-details">
          <div className="property-detail">
            <span className="detail-icon">🛏️</span>
            <span>{bedrooms} {bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</span>
          </div>
          <div className="property-detail">
            <span className="detail-icon">🚿</span>
            <span>{bathrooms} {bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</span>
          </div>
          <div className="property-detail">
            <span className="detail-icon">📐</span>
            <span>{area.toLocaleString()} sq ft</span>
          </div>
        </div>

        <div className="property-type">
          <span className="type-badge">{type}</span>
        </div>

        <div className="property-actions">
          <Link to={`/property/${id}`} className="btn btn-primary">
            View Details
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact Agent
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;