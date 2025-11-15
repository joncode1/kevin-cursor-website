import React from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import { properties, services, testimonials } from '../../data/mockData';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // Get featured properties for the home page
  const featuredProperties = properties.filter(property => property.featured).slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Services</h2>
            <p>Comprehensive real estate solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="featured-properties-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <p>Discover our handpicked selection of premium properties</p>
            <Link to="/properties" className="btn btn-outline">View All Properties</Link>
          </div>
          <div className="properties-grid">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-content">
            <div className="why-choose-text">
              <h2>Why Choose Agora Real Estate?</h2>
              <div className="why-choose-features">
                <div className="feature-item">
                  <div className="feature-icon">✨</div>
                  <div className="feature-content">
                    <h3>Expert Knowledge</h3>
                    <p>Our team has deep local market expertise and years of experience in luxury real estate.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🎯</div>
                  <div className="feature-content">
                    <h3>Personalized Service</h3>
                    <p>We provide tailored solutions that match your specific needs and preferences.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🚀</div>
                  <div className="feature-content">
                    <h3>Proven Results</h3>
                    <p>Track record of successful transactions and satisfied clients across all price ranges.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🤝</div>
                  <div className="feature-content">
                    <h3>Full Support</h3>
                    <p>From initial consultation to closing, we guide you through every step of the process.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="why-choose-image">
              <img 
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1973&q=80"
                alt="Professional real estate team"
                className="feature-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>What Our Clients Say</h2>
            <p>Real experiences from real clients</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">⭐</span>
                  ))}
                </div>
                <blockquote className="testimonial-text">
                  "{testimonial.text}"
                </blockquote>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span className="testimonial-property">{testimonial.property}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Find Your Dream Home?</h2>
            <p>Let our experienced team help you navigate the real estate market with confidence.</p>
            <div className="cta-actions">
              <Link to="/properties" className="btn btn-primary btn-large">
                Browse Properties
              </Link>
              <Link to="/contact" className="btn btn-outline btn-large">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;