import React, { useState } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './Projects.module.css';

const categories = ['All', 'Frontend', 'Backend', 'Full Stack', 'Mobile'];

export default function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Portfolio Showcase</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects & Products</span>
          </h2>
          <p className="section-description">
            Explore my portfolio of real-world projects built with Java, Spring Boot, Flutter, React, and vanilla web technologies.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className={styles.filterBar}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${
                activeFilter === cat ? styles.activeFilter : ''
              }`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              {/* Image / Graphic Header Placeholder */}
              <div className={styles.cardImageContainer}>
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className={styles.cardImage}
                    loading="lazy"
                  />
                )}
                <div
                  className={`${styles.gradientOverlay} bg-gradient-to-r ${project.accentColor}`}
                />
                <div className={styles.imageContent}>
                  <span className={styles.imageBadge}>{project.imageTag}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className={styles.cardBody}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>

                {/* Tech Stack Tags */}
                <div className={styles.techStackList}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Action Links */}
                <div className={styles.cardFooter}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.demoBtn}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={15} />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.githubBtn}
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
