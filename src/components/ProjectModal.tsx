import { useEffect } from "react";
import { MdClose, MdLaunch, MdCode, MdCheckCircle } from "react-icons/md";
import { ProjectItem } from "../config";
import "./styles/ProjectModal.css";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div
        className="project-modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close Modal"
          data-cursor="disable"
        >
          <MdClose size={24} />
        </button>

        <div className="project-modal-header">
          <div className="project-modal-badges">
            <span
              className={`project-badge ${
                project.isClientProject ? "badge-client" : "badge-tech"
              }`}
            >
              {project.categoryBadge}
            </span>
            <span className="project-badge badge-category">{project.category}</span>
          </div>
          <h2>{project.title}</h2>
          <h3>{project.subtitle}</h3>
          <div className="project-modal-role">
            <strong>Role:</strong> {project.role}
          </div>
        </div>

        <div className="project-modal-body">
          <div className="project-modal-section">
            <h4>Overview</h4>
            <p>{project.description}</p>
          </div>

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="project-modal-section">
              <h4>Key Features & Client Deliverables</h4>
              <ul className="project-features-list">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx}>
                    <MdCheckCircle className="feature-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal-section">
            <h4>Technologies Used</h4>
            <div className="project-modal-tech-tags">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="project-modal-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-modal-footer">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn modal-btn-primary"
              data-cursor="disable"
            >
              <MdLaunch /> Live Project
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn modal-btn-secondary"
              data-cursor="disable"
            >
              <MdCode /> View Code
            </a>
          )}
          <button
            className="modal-btn modal-btn-close"
            onClick={onClose}
            data-cursor="disable"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
