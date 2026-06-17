import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

// All tech stack items with their icons and official URLs
// Perfect inverted pyramid: 10 -> 8 -> 6 -> 4 -> 2
const techStack: TechItem[][] = [
  // Row 1 - 10 items (largest)
  [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", url: "https://isocpp.org" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "SQL", icon: "https://img.icons8.com/color/48/sql.png", url: "https://en.wikipedia.org/wiki/SQL" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org" },
    { name: "Express.js", icon: "https://img.icons8.com/color/48/express-js.png", url: "https://expressjs.com" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com" },
  ],
  // Row 2 - 8 items
  [
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://mysql.com" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com" },
    { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg", url: "https://supabase.com" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", url: "https://code.visualstudio.com" },
    { name: "IntelliJ", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg", url: "https://www.jetbrains.com/idea/" },
    { name: "NetBeans", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netbeans/netbeans-original.svg", url: "https://netbeans.apache.org/" },
  ],
  // Row 3 - 6 items
  [
    { name: "Workbench", icon: "https://img.icons8.com/color/48/mysql.png", url: "https://www.mysql.com/products/workbench/" },
    { name: "Oracle SQL", icon: "https://img.icons8.com/color/48/oracle.png", url: "https://www.oracle.com/database/technologies/appdev/sqldev.html" },
    { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", url: "https://vercel.com" },
    { name: "MS Word", icon: "https://img.icons8.com/color/48/microsoft-word-2019.png", url: "https://www.microsoft.com/microsoft-365/word" },
    { name: "MS Excel", icon: "https://img.icons8.com/color/48/microsoft-excel-2019.png", url: "https://www.microsoft.com/microsoft-365/excel" },
    { name: "MS PPT", icon: "https://img.icons8.com/color/48/microsoft-powerpoint-2019.png", url: "https://www.microsoft.com/microsoft-365/powerpoint" },
  ],
  // Row 4 - 4 items
  [
    { name: "OOP", icon: "https://img.icons8.com/color/48/code.png", url: "https://en.wikipedia.org/wiki/Object-oriented_programming" },
    { name: "DSA", icon: "https://img.icons8.com/color/48/algorithm.png", url: "https://en.wikipedia.org/wiki/Data_structure" },
    { name: "Networking", icon: "https://img.icons8.com/color/48/network.png", url: "https://en.wikipedia.org/wiki/Computer_network" },
    { name: "Hardware", icon: "https://img.icons8.com/color/48/cpu.png", url: "https://en.wikipedia.org/wiki/Computer_architecture" },
  ],
  // Row 5 - 2 items (tip of pyramid)
  [
    { name: "Sys Design", icon: "https://img.icons8.com/color/48/hierarchy.png", url: "https://en.wikipedia.org/wiki/Systems_design" },
    { name: "AI Video", icon: "https://img.icons8.com/color/48/video.png", url: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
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
