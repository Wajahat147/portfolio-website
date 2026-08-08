import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

// All tech stack items with their icons and official URLs
// Perfect inverted pyramid structure
const techStack: TechItem[][] = [
  // Row 1 - 10 items (Primary Web Stack)
  [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", url: "https://tailwindcss.com" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com" },
    { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg", url: "https://supabase.com" },
    { name: "Cloudinary", icon: "https://img.icons8.com/color/48/cloudinary.png", url: "https://cloudinary.com" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org" },
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", url: "https://vercel.com" },
  ],
  // Row 2 - 8 items (Tools, Services & Backend)
  [
    { name: "Express.js", icon: "https://img.icons8.com/color/48/express-js.png", url: "https://expressjs.com" },
    { name: "n8n", icon: "https://img.icons8.com/color/48/workflow.png", url: "https://n8n.io" },
    { name: "WhatsApp API", icon: "https://img.icons8.com/color/48/whatsapp.png", url: "https://developers.facebook.com/docs/whatsapp" },
    { name: "Webhooks", icon: "https://img.icons8.com/color/48/api.png", url: "https://en.wikipedia.org/wiki/Webhook" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
    { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", url: "https://isocpp.org" },
  ],
  // Row 3 - 6 items (Databases & Development Tools)
  [
    { name: "SQL", icon: "https://img.icons8.com/color/48/sql.png", url: "https://en.wikipedia.org/wiki/SQL" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://mysql.com" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", url: "https://code.visualstudio.com" },
    { name: "SEO", icon: "https://img.icons8.com/color/48/search.png", url: "https://en.wikipedia.org/wiki/Search_engine_optimization" },
    { name: "DNS / Web", icon: "https://img.icons8.com/color/48/domain.png", url: "https://en.wikipedia.org/wiki/Domain_Name_System" },
  ],
  // Row 4 - 4 items (Core Concepts & Architecture)
  [
    { name: "OOP", icon: "https://img.icons8.com/color/48/code.png", url: "https://en.wikipedia.org/wiki/Object-oriented_programming" },
    { name: "DSA", icon: "https://img.icons8.com/color/48/algorithm.png", url: "https://en.wikipedia.org/wiki/Data_structure" },
    { name: "Sys Design", icon: "https://img.icons8.com/color/48/hierarchy.png", url: "https://en.wikipedia.org/wiki/Systems_design" },
    { name: "REST APIs", icon: "https://img.icons8.com/color/48/api.png", url: "https://en.wikipedia.org/wiki/REST" },
  ],
  // Row 5 - 2 items (Tip of pyramid)
  [
    { name: "Client Solutions", icon: "https://img.icons8.com/color/48/handshake.png", url: "https://linkedin.com/in/wajahatrehman" },
    { name: "Automation", icon: "https://img.icons8.com/color/48/process.png", url: "https://n8n.io" },
  ],
];

const TechStackNew = () => {
  return (
    <div className="techstack-new">
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <img src={tech.icon} alt={tech.name} />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
