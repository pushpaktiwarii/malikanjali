import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>Malikanjali Rathore</h2>
          <p>Writing to understand the questions.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#books">Books</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Connect</h3>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://medium.com" target="_blank" rel="noreferrer" aria-label="Medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm14.024-.983c.4 0 .802.049 1.196.145v1.676c-.394.096-.796.145-1.196.145-.965 0-1.747-.782-1.747-1.747s.782-1.747 1.747-1.747zm-5.46 0c1.08 0 1.956.875 1.956 1.956s-.876 1.956-1.956 1.956-1.956-.875-1.956-1.956.876-1.956 1.956-1.956zm-5.46 0c1.08 0 1.956.875 1.956 1.956s-.876 1.956-1.956 1.956-1.956-.875-1.956-1.956.876-1.956 1.956-1.956z"></path></svg>
            </a>
          </div>
          <div className="newsletter">
            <p>Subscribe for updates and exclusive content.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Malikanjali Rathore. All Rights Reserved.</p>
          <p>Show your love!</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
