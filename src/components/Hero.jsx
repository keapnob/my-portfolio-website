import React from 'react'
import '../styles/Hero.css'
import profileImg from '../assets/profile.jpg'

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Hi, I'm Nobtam</h1>
          <p className="hero-subtitle">Data Engineer | ETL/ELT Specialist | Cloud Data Solutions</p>
          <p className="hero-description">
            I design and build scalable data pipelines that transform raw data into actionable insights.
            Specializing in cloud-native architectures, Apache Airflow orchestration, and end-to-end data solutions.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src={profileImg} alt="Nobtam Nimtrakul" className="profile-image" />
        </div>
      </div>
    </section>
  )
}
