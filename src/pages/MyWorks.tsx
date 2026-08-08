import { useState } from "react";
import { Link } from "react-router-dom";
import { config, ProjectItem } from "../config";
import ProjectModal from "../components/ProjectModal";
import "./MyWorks.css";

const MyWorks = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A complete catalog of my client deliverables and technical projects</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => (
          <div
            className="myworks-card"
            key={project.id}
            onClick={() => setSelectedProject(project)}
            data-cursor="disable"
          >
            <div className="myworks-card-number">0{index + 1}</div>
            
            <div className="myworks-badge-container">
              <span className={`myworks-badge ${project.isClientProject ? "badge-client" : "badge-tech"}`}>
                {project.categoryBadge}
              </span>
            </div>

            <div className="myworks-card-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="myworks-card-info">
              <h3>{project.title}</h3>
              <p className="myworks-card-subtitle">{project.subtitle}</p>
              <p className="myworks-card-description">{project.description}</p>
              
              <div className="myworks-tech-tags">
                {project.technologies.slice(0, 5).map((tech, idx) => (
                  <span key={idx} className="myworks-tech-pill">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="myworks-tech-pill pill-more">
                    +{project.technologies.length - 5}
                  </span>
                )}
              </div>

              <div className="myworks-card-actions">
                <button
                  className="myworks-card-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                >
                  VIEW DETAILS
                </button>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="myworks-live-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    VIEW LIVE PROJECT ↗
                  </a>
                ) : project.isPrivatePortal ? (
                  <span className="myworks-private-pill">
                    INTERNAL SYSTEM
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default MyWorks;

