import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BlogSection.css';

const BlogSection = () => {
  const [ref, isVisible] = useScrollReveal();

  const blogs = [
    {
      id: 1,
      title: "The Competitive Exam Obsession in India",
      excerpt: "Imagine the day when results are announced. From early morning, your phone is constantly in your hand. You keep refreshing the result website again and again...",
      date: "March 16, 2024",
      readTime: "3 min read",
      link: "https://medium.com/@malikanjalirathore/the-competitive-exam-obsession-in-india-b4404d48c2b7"
    },
    {
      id: 2,
      title: "Swachh Bharat Failed? Or Did Our Mindset?",
      excerpt: "It is 8 o'clock in the morning. A vehicle is stopped at a red light. The signal is clearly red. The road looks empty. The driver breaks the signal from the side. His son is sitting in the back seat...",
      date: "March 3, 2024",
      readTime: "4 min read",
      link: "https://medium.com/@malikanjalirathore/swachh-bharat-failed-or-did-our-mindset-07c156def9e9"
    },
    {
      id: 3,
      title: "Living Under Society’s Expectations",
      excerpt: "How to get freedom from this question: \"What will people say?\" I say, you pause everything for 10 seconds. Do it. Just honestly think: when was the last time you thought about this before making a decision?",
      date: "March 2, 2024",
      readTime: "5 min read",
      link: "https://medium.com/@malikanjalirathore/living-under-societys-expectations-325e12eef68d"
    }
  ];

  return (
    <section id="blog" className="section section-alt blog-section" style={{ scrollSnapAlign: 'start' }}>
      <div ref={ref} className={`container reveal-wrapper ${isVisible ? 'visible' : ''}`}>
        <div className="text-center">
          <h2 className="section-title">Latest Thoughts</h2>
          <p className="blog-subtitle">Musings, essays, and unpolished words</p>
        </div>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <article key={blog.id} className="blog-card">
              <div className="blog-card-content">
                <div className="blog-meta">
                  <span>{blog.date}</span>
                  <span className="dot">•</span>
                  <span>{blog.readTime}</span>
                </div>
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-excerpt">{blog.excerpt}</p>
                <a href={blog.link} target="_blank" rel="noreferrer" className="read-more">Read Article <span>→</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
