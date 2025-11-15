import React from 'react';
import ContactForm from '../../components/ContactForm/ContactForm';
import { teamMembers } from '../../data/mockData';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header text-center">
          <h1>Contact Us</h1>
          <p>Get in touch with our experienced team. We're here to help you with all your real estate needs.</p>
        </div>

        {/* Main Contact Section */}
        <div className="contact-main">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p className="contact-description">
              Whether you're buying, selling, or just have questions about the real estate market, 
              our team is ready to assist you. Reach out to us using any of the methods below.
            </p>

            {/* Contact Information */}
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-content">
                  <h3>Office Address</h3>
                  <p>123 Main Street<br />City Center, State 12345</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-content">
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+15551234567">(555) 123-4567</a><br />
                    <span className="contact-note">Mon - Fri: 9AM - 7PM<br />Sat - Sun: 10AM - 5PM</span>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div className="contact-content">
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:info@agorarealestate.com">info@agorarealestate.com</a><br />
                    <span className="contact-note">We respond within 24 hours</span>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div className="contact-content">
                  <h3>Business Hours</h3>
                  <p>
                    Monday - Friday: 9:00 AM - 7:00 PM<br />
                    Saturday: 10:00 AM - 5:00 PM<br />
                    Sunday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="social-section">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">
                  <span>📘</span> Facebook
                </a>
                <a href="#" className="social-link">
                  <span>🐦</span> Twitter
                </a>
                <a href="#" className="social-link">
                  <span>📷</span> Instagram
                </a>
                <a href="#" className="social-link">
                  <span>💼</span> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Team Section */}
        <section className="contact-team">
          <div className="section-header text-center">
            <h2>Our Team</h2>
            <p>Speak directly with one of our experienced agents</p>
          </div>

          <div className="team-cards">
            {teamMembers.map(member => (
              <div key={member.id} className="team-contact-card">
                <div className="team-avatar">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-details">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.position}</p>
                  <div className="team-contact-info">
                    <a href={`tel:${member.phone}`} className="contact-button">
                      📞 Call
                    </a>
                    <a href={`mailto:${member.email}`} className="contact-button">
                      ✉️ Email
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section">
          <div className="section-header text-center">
            <h2>Visit Our Office</h2>
            <p>Come see us at our convenient downtown location</p>
          </div>
          
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <div className="map-icon">🗺️</div>
                <h3>Interactive Map</h3>
                <p>123 Main Street, City Center</p>
                <p>In a real application, this would be an embedded Google Maps or similar mapping service.</p>
                <div className="map-actions">
                  <a href="#" className="btn btn-outline">Get Directions</a>
                  <a href="#" className="btn btn-primary">View on Google Maps</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="emergency-contact">
          <div className="emergency-card">
            <h3>Need Immediate Assistance?</h3>
            <p>For urgent real estate matters outside business hours, contact our emergency line:</p>
            <a href="tel:+15551234999" className="emergency-number">
              (555) 123-4999
            </a>
            <p className="emergency-note">Available 24/7 for existing clients and urgent situations</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;