import React from 'react';
import './Hero.css';

const Hero = ({ openModal }) => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-massive-title-container">
          <a href="#home" className="hero-massive-title">
            MALIKANJALI<br/>RATHORE
          </a>
        </div>
        
        <div className="hero-content-grid">
          <div className="hero-content">
            <span className="hero-subtitle">The Debut Book</span>
            <h1 className="hero-title gradient-text">The art of hiding Strom inside us</h1>
            <p className="hero-description">
              A space where you might find a part of yourself — and maybe that’s enough.
            </p>
            <div className="hero-actions">
              <a href="#" className="btn btn-primary" onClick={(e) => { e.preventDefault(); openModal(); }}>Join Waitlist</a>
              <a href="#about" className="btn">Meet the Author</a>
            </div>
          </div>
        
          <div className="hero-image-wrapper">
            <img src="/real_book_cover.png" alt="The art of hiding Strom inside us Book Cover" className="hero-book-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
