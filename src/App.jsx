import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import BookSection from './components/BookSection'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WaitlistModal from './components/WaitlistModal'
import BookDetailsModal from './components/BookDetailsModal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  return (
    <div className="app">
      <Navbar openModal={() => setIsModalOpen(true)} />
      <main>
        <Hero openModal={() => setIsModalOpen(true)} />
        <About />
        <BookSection 
          openModal={() => setIsModalOpen(true)} 
          openBookModal={() => setIsBookModalOpen(true)}
        />
        <BlogSection />
      </main>
      <Footer />
      <ScrollToTop />
      <WaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <BookDetailsModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} />
    </div>
  )
}

export default App
