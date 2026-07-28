import React from 'react'
import '../styles/About.css'

export default function About() {
  const skills = [
    'Python',
    'SQL',
    'ETL/ELT',
    'Apache Airflow',
    'BigQuery',
    'PostgreSQL',
    'GCP',
    'Azure Databricks',
    'Docker',
    'Data Warehousing',
    'dbt',
    'Power BI',
    'Git/GitHub Actions',
    'FastAPI',
    'Pandas',
    'ChromaDB',
    'pgvector',
    'Next.js',
    'Playwright'
  ]

  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        <div className="about-text">
          <h3>Who I Am</h3>
          <p>
            I'm a Data Engineer with expertise in building end-to-end data pipelines and cloud-native architectures.
            With hands-on experience at Inteltion and RIS Company United, I specialize in ETL/ELT processes, data warehousing,
            and orchestrating complex workflows using Apache Airflow and cloud platforms (GCP, Azure).
          </p>
          <p>
            My passion is turning raw data into scalable, reliable systems that power business intelligence and analytics.
            I combine software engineering best practices with data architecture to deliver production-grade solutions.
          </p>
        </div>

        <div className="skills-container">
          <h3>Skills & Tech Stack</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-tag">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="experience-container">
        <h3>Experience Highlights</h3>
        <div className="experience-item">
          <div className="experience-title">
            <h4>Data Engineer (Outsourced  Project)</h4>
            <span className="experience-date">10/2025 - 01/2026</span>
          </div>
          <p><strong>Vkraftech  | Bangkok</strong> - • Executed end-to-end data migration from Parquet inputs to Azure Databricks using metadata-driven frameworks and GitHub Actions CI/CD workflows.
• Monitored ingestion jobs, performed control-count data reconciliation, and maintained technical documentation for successful UAT sign-off.</p>
        </div>
        <div className="experience-item">
          <div className="experience-title">
            <h4>Data Engineer Intern</h4>
            <span className="experience-date">06/2024 - 11/2024</span>
          </div>
          <p><strong>RIS Company United | Bangkok</strong> - Built centralized data platform integrating FMS/WMS data. Developed ETL pipelines, Power BI dashboards, and automated secure reporting systems for supply chain optimization.</p>
        </div>
      </div>
    </section>
  )
}
