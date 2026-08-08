import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { config, ProjectItem } from "../config";
import { Link } from "react-router-dom";
import ProjectModal from "./ProjectModal";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    // Disable pinning on mobile to allow scrolling
    if (window.innerWidth <= 768) return;

    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Refresh ScrollTrigger after layout settles
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <h2>
            My <span>Work</span>
          </h2>
          <div className="client-work-summary">
            <p>
              I have designed and developed custom digital solutions for clients across e-commerce, business services, healthcare, and operations — from customer-facing websites to admin panels, data portals, and workflow automation.
            </p>
          </div>
        </div>

        <div className="work-flex">
          {config.projects.map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-top-bar">
                  <span className={`work-badge ${project.isClientProject ? "work-badge-client" : "work-badge-tech"}`}>
                    {project.categoryBadge}
                  </span>
                  <h3 className="work-number">0{index + 1}</h3>
                </div>

                <div className="work-title">
                  <div>
                    <h4>{project.title}</h4>
                    <p className="work-subtitle">{project.subtitle}</p>
                    <p className="work-card-desc">{project.description}</p>
                  </div>
                </div>

                <div className="work-tech-section">
                  <h5>Technologies</h5>
                  <div className="work-tech-pills">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span key={idx} className="work-tech-pill">{tech}</span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="work-tech-pill work-tech-more">+{project.technologies.length - 4}</span>
                    )}
                  </div>
                </div>

                <div className="work-card-actions">
                  <button
                    className="work-details-btn"
                    onClick={() => setSelectedProject(project)}
                    data-cursor="disable"
                  >
                    VIEW DETAILS
                  </button>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-live-btn"
                      data-cursor="disable"
                      onClick={(e) => e.stopPropagation()}
                    >
                      VIEW LIVE PROJECT ↗
                    </a>
                  ) : project.isPrivatePortal ? (
                    <span className="work-private-pill">
                      INTERNAL SYSTEM
                    </span>
                  ) : null}
                </div>
              </div>

              <div
                className="work-image-wrapper"
                onClick={() => setSelectedProject(project)}
                title="Click to view details"
              >
                <WorkImage image={project.image} alt={project.title} />
              </div>
            </div>
          ))}

          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Explore All Projects</h3>
              <p>View complete catalog and detailed case studies</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                All Works Catalog →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Work;

