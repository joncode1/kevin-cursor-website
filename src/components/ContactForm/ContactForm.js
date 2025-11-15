import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ propertyTitle = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: propertyTitle 
      ? `I'm interested in learning more about "${propertyTitle}". Please contact me with additional details.`
      : '',
    contactPreference: 'email'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real application, you would send the form data to your backend
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: propertyTitle 
          ? `I'm interested in learning more about "${propertyTitle}". Please contact me with additional details.`
          : '',
        contactPreference: 'email'
      });
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {propertyTitle && (
        <div className="property-reference">
          <p><strong>Property:</strong> {propertyTitle}</p>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="form-input"
          required
          placeholder="Enter your full name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
          required
          placeholder="Enter your email address"
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone" className="form-label">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="form-input"
          placeholder="Enter your phone number"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contactPreference" className="form-label">
          Preferred Contact Method
        </label>
        <select
          id="contactPreference"
          name="contactPreference"
          value={formData.contactPreference}
          onChange={handleChange}
          className="form-select"
        >
          <option value="email">Email</option>
          <option value="phone">Phone</option>
          <option value="both">Either</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="form-textarea"
          required
          placeholder="Tell us how we can help you..."
          rows="5"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="form-message form-success">
          <span className="message-icon">✓</span>
          Thank you for your message! We'll get back to you within 24 hours.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="form-message form-error">
          <span className="message-icon">✗</span>
          Sorry, there was an error sending your message. Please try again.
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary form-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>

      <p className="form-disclaimer">
        * Required fields. We respect your privacy and will never share your information.
      </p>
    </form>
  );
};

export default ContactForm;