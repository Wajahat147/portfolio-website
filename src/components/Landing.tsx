import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";
  const roles = config.developer.title.split(" | ");
  const firstRole = roles[0] || "Software Developer";
  const secondRole = roles[1] || "Full-Stack Developer";

  // Determine if the first role starts with a vowel to choose "A" vs "An"
  const startsWithVowel = /^[aeiou]/i.test(firstRole);
  const article = startsWithVowel ? "An" : "A";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {firstName.toUpperCase()}
              {' '}
              <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
          </div>
          <div className="landing-info">
            <h3>{article}</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{firstRole}</div>
            </h2>
            <h2>
              <div className="landing-h2-info">{secondRole}</div>
            </h2>
          </div>
          {/* Mobile photo - shows only on mobile when 3D character is hidden */}
          <div className="mobile-photo">
            <img src="/images/mypicnbg.png" alt={config.developer.fullName} />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
