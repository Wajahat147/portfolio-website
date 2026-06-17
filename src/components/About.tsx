import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        {Array.isArray(config.about.description) ? (
          config.about.description.map((para, index) => (
            <p key={index} className="para" style={{ marginBottom: "1.5rem" }}>
              {para}
            </p>
          ))
        ) : (
          <p className="para">
            {config.about.description}
          </p>
        )}
      </div>
    </div>
  );
};

export default About;
