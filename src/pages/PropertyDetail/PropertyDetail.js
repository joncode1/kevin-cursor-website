import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { properties } from '../../data/mockData';
import ContactForm from '../../components/ContactForm/ContactForm';
import ImageGallery from '../../components/ImageGallery/ImageGallery';
import './PropertyDetail.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="property-not-found">
        <div className="container">
          <div className="not-found-content">
            <h1>Property Not Found</h1>
            <p>The property you're looking for doesn't exist or has been removed.</p>
            <Link to="/properties" className="btn btn-primary">
              Back to Properties
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    if (property.status === 'For Rent') {
      return `$${price.toLocaleString()}/month`;
    }
    return `$${price.toLocaleString()}`;
  };

  const relatedProperties = properties
    .filter(p => p.id !== property.id && (p.type === property.type || p.location === property.location))
    .slice(0, 3);

  return (
    <div className="property-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/properties">Properties</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{property.title}</span>
        </nav>

        {/* Property Header */}
        <div className="property-header">
          <div className="property-title-section">
            <h1 className="property-title">{property.title}</h1>
            <div className="property-location">
              <span className="location-icon">📍</span>
              <span>{property.address}</span>
            </div>
          </div>
          <div className="property-price-section">
            <div className="property-price">{formatPrice(property.price)}</div>
            <div className="property-status">
              <span className={`status-badge ${property.status === 'For Rent' ? 'status-rent' : 'status-sale'}`}>
                {property.status}
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="property-content">
          <div className="property-main">
            {/* Image Gallery */}
            <ImageGallery images={property.images} title={property.title} />

            {/* Property Info */}
            <div className="property-info">
              <div className="property-stats">
                <div className="stat-item">
                  <div className="stat-value">{property.bedrooms}</div>
                  <div className="stat-label">Bedrooms</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{property.bathrooms}</div>
                  <div className="stat-label">Bathrooms</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{property.area.toLocaleString()}</div>
                  <div className="stat-label">Sq Ft</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{property.type}</div>
                  <div className="stat-label">Property Type</div>
                </div>
              </div>

              {/* Description */}
              <div className="property-description">
                <h2>About This Property</h2>
                <p>{property.description}</p>
              </div>

              {/* Features */}
              <div className="property-features">
                <h2>Features & Amenities</h2>
                <div className="features-grid">
                  {property.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-icon">✓</span>
                      <span className="feature-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="property-sidebar">
            <div className="contact-section">
              <h3>Interested in this property?</h3>
              <ContactForm propertyTitle={property.title} />
            </div>
          </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
          <div className="related-properties">
            <h2>Similar Properties</h2>
            <div className="related-grid">
              {relatedProperties.map(relatedProperty => (
                <div key={relatedProperty.id} className="related-property-card">
                  <Link to={`/property/${relatedProperty.id}`}>
                    <img 
                      src={relatedProperty.images[0]} 
                      alt={relatedProperty.title}
                      className="related-property-image"
                    />
                    <div className="related-property-info">
                      <h4>{relatedProperty.title}</h4>
                      <p className="related-property-price">
                        {relatedProperty.status === 'For Rent' 
                          ? `$${relatedProperty.price.toLocaleString()}/mo` 
                          : `$${relatedProperty.price.toLocaleString()}`
                        }
                      </p>
                      <p className="related-property-details">
                        {relatedProperty.bedrooms} bed • {relatedProperty.bathrooms} bath • {relatedProperty.area.toLocaleString()} sq ft
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetail;