import React from 'react'
import '../styles/Contact.css'

export default function Contact() {
  const socialLinks = [
    { name: 'GitHub', icon: '🔗', url: 'https://github.com/keapnob' },
    { name: 'naipeak129@gmail.com', icon: '✉️', url: 'mailto:naipeak129@gmail.com' },
    { name: '+66826416525', icon: '📱', url: 'tel:+66826416525' }
  ]

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Get In Touch</h2>

      <div className="contact-container">
        <div className="contact-content">
          <h3>Let's Connect!</h3>
          <p>
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out through any of the channels below!
          </p>

          <div className="social-links">
            {socialLinks.map((link, index) => (
              <a 
                key={index}
                href={link.url} 
                className="social-link"
                target="_blank" 
                rel="noopener noreferrer"
                title={link.name}
              >
                <span className="icon">{link.icon}</span>
                <span className="label">{link.name}</span>
              </a>
            ))}
          </div>

          <div className="call-to-action-section">
            <p>Let's collaborate on your next project:</p>
            <div className="action-buttons">
              <a href="mailto:naipeak129@gmail.com" className="email-button">
                📧 naipeak129@gmail.com
              </a>
              <a href="tel:+66826416525" className="phone-button">
                📱 +66826416525
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
