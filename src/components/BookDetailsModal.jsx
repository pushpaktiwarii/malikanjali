import React, { useEffect, useState } from 'react';
import './BookDetailsModal.css';

const BookDetailsModal = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('dedication');

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modern-modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modern-modal-overlay" onClick={handleOverlayClick}>
      <div className="modern-modal-container">
        <button className="modern-modal-close" onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        
        <div className="modern-modal-left">
          <div className="modal-book-preview">
            <img src="/real_book_cover.png" alt="Book Cover" className="modal-cover-image" />
            <div className="modal-book-info">
              <h3>The art of hiding Strom inside us</h3>
              <p>By Malikanjali Rathore</p>
            </div>
          </div>
        </div>

        <div className="modern-modal-right">
          <div className="modal-content-scroll">
            <div className="content-block">
              <h4 className="content-label">Dedication</h4>
              <p className="content-text highlight-text">
                For the ones who feel everything deeply, but have learned to stay quiet about it. For those who carry thoughts they cannot explain, emotions they cannot name, and a heaviness they do not know how to share. For the ones who look fine on the outside, but are constantly trying to understand what is going on inside. This is for you, for your silence, your overthinking, your unseen battles, and everything you have been carrying without ever saying a word.
              </p>
            </div>

            <div className="content-block">
              <h4 className="content-label">Acknowledgement</h4>
              <p className="content-text">
                I don’t think a book like this can ever be written completely alone. The words may come from within, but the courage to face them doesn’t always come that easily. I didn’t share this journey with many people, and for a long time, most of it stayed unspoken. But even in that silence, I wasn’t completely alone.
              </p>
              <p className="content-text">
                There was a quiet, steady presence. Someone who stayed, who listened without needing perfect explanations, who gave me space when I didn’t understand myself, and supported me through phases I couldn’t even put into words. I’m also grateful for the kind of support that comes with simple faith, for being encouraged to keep writing, even when I didn’t know where it was all going. And even for the moments that felt confusing, heavy, and overwhelming because somewhere within them, this book slowly began to take shape. This book may carry my name, but a part of its strength comes from support that was never loud, yet always there.
              </p>
            </div>

            <div className="content-block">
              <h4 className="content-label">Special Thanks</h4>
              <p className="content-text">
                Special thanks to Rudra Pratap Singh, for being a quiet constant in my life. For staying, even when things were unclear, for listening, for understanding what I couldn’t always put into words. For making things feel lighter, even when everything felt heavy. You were there not loudly, not obviously, but in all the ways that truly mattered. And maybe that is what makes this mean more than I can ever explain.
              </p>
              <p className="content-text">Thank you so much.</p>
            </div>

            <div className="content-block">
              <h4 className="content-label">Author’s Note</h4>
              <p className="content-text">
                I didn’t start writing this book when everything made sense, I started writing it when nothing did. When I couldn’t understand what I was feeling, why I was overthinking so much, or why everything felt heavier than it should. There were moments when I felt like I was overreacting, and other moments when I felt like maybe I was the problem. And maybe the hardest part was that I couldn’t explain it properly to anyone. So, I started writing. Not to find answers, but to understand myself.
              </p>
              <p className="content-text">
                And somewhere along the way, I slowly realised something, maybe I’m not the only one, maybe there are others who feel the same, who carry thoughts they can’t explain and emotions they don’t know how to express. This book is for those moments of silence, the overthinking, the confusion, and everything in between.
              </p>
              <p className="content-text">
                I didn’t try to make this perfect, I just tried to make it real. If you find a part of yourself in these pages, or feel something you were never able to put into words, then maybe this book has already served its purpose. Maybe we are all just trying to understand ourselves, little by little, every day, without fully understanding everything.
              </p>
            </div>

            <div className="content-block">
              <h4 className="content-label">Prologue</h4>
              <p className="content-text">
                Some things remain unspoken, yet they never stop existing within us. Have you ever felt like everything seems fine on the outside, but inside, something just doesn’t sit right? You are around people, you talk, you smile and still, there is a quiet emptiness that doesn’t go away. There is no single problem you can point to. There is no one reason you can explain. And yet, something stays. Something invisible. Something undefined. Something you don’t fully understand, but feel every single day.
              </p>
              <p className="content-text">
                Sometimes it turns into overthinking, sometimes it becomes a quiet heaviness and sometimes, it’s just a feeling you don’t even have a name for and slowly, you stop trying to explain it. You just learn to live with it without understanding it, without talking about it. Maybe this book is about those very things. The thoughts and feelings we never say out loud, but quietly carry… even from ourselves. This isn’t here to give you answers. It’s here to sit with you in everything you’ve been trying to ignore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsModal;
