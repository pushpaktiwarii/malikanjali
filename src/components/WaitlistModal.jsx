import React, { useState, useEffect } from 'react';
import './WaitlistModal.css';

const WaitlistModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Yahan aapko apna Web3Forms ka free access key dalna hoga
    const accessKey = "YOUR_WEB3FORMS_ACCESS_KEY_HERE"; 
    
    try {
      // API Call to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not provided",
          subject: "New Waitlist Signup: " + formData.name,
          from_name: "Book Waitlist",
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setIsSubmitted(true);
        setTimeout(() => {
          onClose();
          setIsSubmitted(false);
          setFormData({ name: '', email: '', phone: '' });
        }, 4000);
      } else {
        alert("Oops! Kuch galat ho gaya. Please phir se try karein.");
      }
    } catch (error) {
      alert("Network error. Please internet check karke wapas try karein.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Close when clicking outside modal content
  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>

        {!isSubmitted ? (
          <>
            <h2 className="modal-title">Join the Waitlist</h2>
            <p className="modal-subtitle">
              Leave your details below and we'll notify you the moment the book is available for purchase.
            </p>

            <form onSubmit={handleSubmit} className="waitlist-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="E.g. Prashansa Shandilya"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="hello@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="For local delivery updates"
                />
              </div>

              <button type="submit" className="btn btn-primary modal-submit">
                Join Waitlist
              </button>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="success-icon">✨</div>
            <h2>You're on the list!</h2>
            <p>Thank you for joining. We'll be in touch very soon.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaitlistModal;
