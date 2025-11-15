import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1973&q=80"
          alt="Beautiful home exterior"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Find Your Perfect Home
            </h1>
            <p className="hero-subtitle">
              Discover exceptional properties with Agora Real Estate. 
              Your dream home awaits in our curated collection of premium listings.
            </p>
            <div className="hero-actions">
              <Link to="/properties" className="btn btn-primary btn-large">
                Browse Properties
              </Link>
              <Link to="/contact" className="btn btn-outline btn-large">
                Contact Agent
              </Link>
            </div>
          </div>
          
          <div className="hero-search">
            <SearchBar />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;