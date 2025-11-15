import React from 'react';
import { Link } from 'react-router-dom';
import { teamMembers, services } from '../../data/mockData';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="about-hero-text">
              <h1>About Agora Real Estate</h1>
              <p className="hero-subtitle">
                Your trusted partner in real estate with over a decade of experience 
                in helping clients find their perfect homes and make smart property investments.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Properties Sold</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1000+</div>
                  <div className="stat-label">Happy Clients</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="about-hero-image">
              <img 
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1973&q=80"
                alt="Real estate professionals"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Story</h2>
            <p>Building relationships and communities through exceptional real estate service</p>
          </div>
          
          <div className="story-content">
            <div className="story-text">
              <h3>Founded on Trust and Excellence</h3>
              <p>
                Agora Real Estate was founded in 2008 with a simple mission: to provide 
                exceptional real estate services while building lasting relationships with 
                our clients. What started as a small local agency has grown into a trusted 
                name in the real estate industry.
              </p>
              <p>
                Our name "Agora" comes from the ancient Greek word for marketplace - a place 
                where people gathered to conduct business and build community. This reflects 
                our belief that real estate is not just about transactions, but about helping 
                people find their place in the community.
              </p>
              <p>
                Today, we continue to uphold our founding principles of integrity, expertise, 
                and personalized service, helping hundreds of families find their dream homes 
                and make successful property investments each year.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Modern office building"
                className="story-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="our-values">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Integrity</h3>
              <p>We conduct all our business with honesty, transparency, and ethical practices that put our clients' interests first.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every interaction, providing top-tier service and expertise to exceed expectations.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🏘️</div>
              <h3>Community</h3>
              <p>We're committed to building stronger communities by helping people find homes where they can thrive and grow.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We embrace new technologies and methods to provide better, more efficient service to our clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="our-services">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Services</h2>
            <p>Comprehensive real estate solutions for all your needs</p>
          </div>
          
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="our-team">
        <div className="container">
          <div className="section-header text-center">
            <h2>Meet Our Team</h2>
            <p>Experienced professionals dedicated to your success</p>
          </div>
          
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-contact">
                    <a href={`mailto:${member.email}`} className="contact-link">
                      ✉️ {member.email}
                    </a>
                    <a href={`tel:${member.phone}`} className="contact-link">
                      📞 {member.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Work with Us?</h2>
            <p>Experience the Agora difference. Let us help you achieve your real estate goals.</p>
            <div className="cta-actions">
              <Link to="/properties" className="btn btn-primary btn-large">
                Browse Properties
              </Link>
              <Link to="/contact" className="btn btn-outline btn-large">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;