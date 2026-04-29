import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BookSection.css';

const BookSection = ({ openModal, openBookModal }) => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="books" className="section books-section" style={{ scrollSnapAlign: 'start' }}>
      <div ref={ref} className={`container reveal-wrapper ${isVisible ? 'visible' : ''}`}>
        <div className="text-center">
          <h2 className="section-title">The Book</h2>
          <p className="books-subtitle">Available everywhere books are sold</p>
        </div>

        <div className="book-showcase">
          <div className="book-showcase-image">
            <img src="/real_book_cover.png" alt="The art of hiding Strom inside us" />
          </div>

          <div className="book-showcase-info">
            <h3>The art of hiding Strom inside us</h3>
            <div className="book-reviews">
              <p className="review-quote">"Her words are shaped by thoughts and emotions that are often felt deeply, but rarely expressed."</p>
            </div>
            
            <p className="book-blurb">
              This book is not a guide, nor a collection of solutions; it is simply a space where you might find a part of yourself — and maybe that’s enough.
            </p>

            <div className="purchase-options">
              <h4>Availability</h4>
              <p style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
                The book hasn't launched yet. We will be selling it directly through this website very soon!
              </p>
              <div className="retailers" style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" onClick={(e) => { e.preventDefault(); openModal(); }}>Join Waitlist</button>
                <button className="btn" onClick={(e) => { e.preventDefault(); openBookModal(); }} style={{ background: 'transparent', border: '1px solid var(--color-accent)', color: 'var(--color-accent)' }}>Read Inside</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookSection;
