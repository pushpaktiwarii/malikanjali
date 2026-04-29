import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

const About = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section section-alt about-section" style={{ scrollSnapAlign: 'start' }}>
      <div ref={ref} className={`container about-container reveal-wrapper ${isVisible ? 'visible' : ''}`}>
        <div className="about-image-wrapper">
          <img src="/author.jpeg" alt="A. Malik" className="about-image" />
          <div className="about-image-frame"></div>
        </div>

        <div className="about-content">
          <h2 className="section-title">About the Author</h2>
          <p className="about-bio">
            Malikanjali Pronce is a student from Prayagraj who writes not to give answers but to understand the questions.
            Her words are shaped by thoughts and emotions that are often felt deeply, but rarely expressed.
          </p>
          <p className="about-bio">
            This is her first book and perhaps that’s why it carries more honesty than perfection. Through her writing she tries to put into words what many people silently experience.
          </p>
          <div className="about-signature">
            Malikanjali Rathore
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
