import React from 'react'
import '../styles/Projects.css'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Financial Transaction Quality Pipeline (ETL)',
      description: 'Engineered an automated ETL pipeline using Apache Airflow and Docker to ingest financial data, replacing manual reviews and reducing validation time to under 10 seconds. Implemented defensive "Quarantine Pattern" for automatic isolation of invalid records.',
      tech: ['Apache Airflow', 'Docker', 'Python', 'PostgreSQL'],
      live: '#',
      github: 'https://github.com/keapnob'
    },
    {
      id: 2,
      title: 'Automated EV Site Selection Pipeline on GCP',
      description: 'Engineered an automated ELT pipeline on Google Cloud to ingest and transform nationwide EV infrastructure data into high-quality analytical models. Developed interactive Looker Studio dashboard for White Space Analysis.',
      tech: ['Python', 'BigQuery', 'dbt', 'Looker Studio', 'GCP'],
      live: '#',
      github: 'https://github.com/keapnob'
    },
    {
      id: 3,
      title: 'AI-Powered Semantic Search Engine',
      description: 'Built end-to-end e-commerce search system supporting 30,000+ product records using semantic search with vector embeddings. Integrated ChromaDB, Sentence Transformers, and Gemini API for AI-powered product summaries.',
      tech: ['FastAPI', 'Streamlit', 'ChromaDB', 'SQLite', 'Python', 'Pandas'],
      live: '#',
      github: 'https://github.com/keapnob'
    },
    {
      id: 4,
      title: 'AI-Powered Laptop Recommender (RAG)',
      description: 'Developed a RAG-based recommendation system aggregating real-time pricing data from Thai e-commerce sites using Playwright web scraper. Built modern frontend with Next.js and Tailwind for personalized laptop suggestions.',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'Playwright'],
      live: '#',
      github: 'https://github.com/keapnob'
    },
    {
      id: 5,
      title: 'Vkraftech | Bangkok',
      description: 'Data Engineer (Outsourced Project) | 10/2025 - 01/2026. (Outsourced to Inteltion) | 10/2025 - 01/2026. Project: KBTG Eban & Aio (End-to-End Data Migration). Supported end-to-end data migration from Parquet-based ingestion inputs to Azure Databricks across Development and UAT environments. Reviewed source metadata, schemas, ingestion configurations, and SQL scripts, and prepared DDLs, job configurations, and mapping-related artifacts using the team’s metadata-driven framework. Managed migration code through Git branching and pull requests and deployed data assets to Databricks through established GitHub Actions CI/CD workflows. Executed extraction and ingestion processes, monitored deployment and job statuses, and investigated failures involving configurations, schemas, paths, and target objects. Performed control-count reconciliation and data validation by comparing input and persisted record counts and inspecting table, view, and sample-data results. Maintained data dictionaries, migration trackers, test evidence, and deployment records to support UAT review and technical sign-off.',
      tech: ['Python', 'GitHub Actions', 'Azure Databricks', 'SQL', 'Git/Bash'],
      github: null
    },
    {
      id: 6,
      title: 'Supply Chain Data Integration Platform',
      description: 'Built centralized data platform integrating FMS and WMS data from Azure into PostgreSQL Data Warehouse. Developed ETL pipelines and Power BI dashboards to visualize key metrics and optimize supply chain operations.',
      tech: ['Python', 'SQLAlchemy', 'PostgreSQL', 'Power BI', 'Azure', 'Pandas'],
      live: '#',
      github: 'https://github.com/keapnob'
    }
  ]

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h3>{project.title}</h3>
            </div>
            <p className="project-description">{project.description}</p>
            
            <div className="project-tech">
              {project.tech.map((tech, index) => (
                <span key={index} className="tech-badge">{tech}</span>
              ))}
            </div>

            <div className="project-links">
              {project.github ? (
                <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                  View Code on GitHub
                </a>
              ) : (
                <span className="project-link disabled">Confidential Project</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
