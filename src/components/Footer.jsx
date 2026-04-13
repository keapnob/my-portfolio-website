import React from 'react'
import '../styles/Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {currentYear} Nobtam Nimtrakul. All rights reserved.
        </p>
        <button className="back-to-top" onClick={scrollToTop} title="Back to top">
          ↑ Top
        </button>
      </div>
    </footer>
  )
}
