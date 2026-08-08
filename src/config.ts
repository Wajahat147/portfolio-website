export interface ProjectItem {
    id: number;
    title: string;
    subtitle: string;
    category: string;
    categoryBadge: string;
    isClientProject: boolean;
    isPrivatePortal?: boolean;
    role: string;
    technologies: string[];
    image: string;
    adminImage?: string;
    description: string;
    keyFeatures: string[];
    liveUrl?: string;
    githubUrl?: string;
}

export const config = {
    developer: {
        name: "Wajahat",
        fullName: "Muhammad Wajahat Rehman",
        title: "Freelance Full-Stack Web Developer | Web Applications & Business Solutions",
        description: "Freelance Full-Stack Web Developer specializing in custom production websites, admin dashboards, data portals, e-commerce applications, and business workflow automations for real-world clients."
    },
    social: {
        github: "Wajahat147",
        email: "wajahatrehman86@gmail.com",
        location: "Rawalpindi / Islamabad, Pakistan"
    },
    about: {
        title: "About Me",
        description: [
            "Freelance Full-Stack Web Developer delivering practical digital solutions for real clients.",
            "I specialize in designing and developing production-ready websites, web applications, custom admin panels, data portals, e-commerce storefronts, and business automation workflows. I help businesses transform manual operations into reliable, streamlined digital systems.",
            "My client work focuses on creating full-featured solutions—not just static frontends. Whether building customer-facing e-commerce interfaces with client-managed admin panels, internal data management tools, or automated communication workflows, I emphasize clean user interfaces, intuitive content management, and robust backend integration.",
            "Alongside my freelance delivery experience, I am pursuing a BS in Computer Science at Riphah International University, maintaining a strong foundation in software engineering principles, database systems, and algorithm design."
        ]
    },
    experiences: [
        {
            position: "Freelance Full-Stack Web Developer",
            company: "Freelance / Client Projects",
            period: "2025 - Present",
            location: "Islamabad, Pakistan",
            description: "Designing and developing custom websites, web applications, admin panels, data portals, e-commerce solutions, and business automation workflows for clients.",
            responsibilities: [
                "Designed and developed responsive production websites and custom web applications for real clients.",
                "Built custom frontend interfaces using React, HTML, CSS, JavaScript, and Tailwind CSS.",
                "Integrated Firebase and cloud services for authentication, data storage, and backend workflows.",
                "Developed custom admin panels allowing clients to independently manage website content, products, and media.",
                "Built data management portals and internal business tools to streamline client operations.",
                "Implemented email notifications and transactional email workflows for lead management and customer orders.",
                "Integrated Cloudinary for dynamic image and media asset management.",
                "Configured hosting, production deployment, custom domains, and DNS management on platforms like Vercel.",
                "Implemented SEO fundamentals and optimized web applications for search visibility and mobile responsiveness.",
                "Worked directly with clients to analyze business requirements, scope deliverables, and provide system handoff.",
                "Built automation workflows for business communication and operational processes using APIs and webhooks."
            ],
            technologies: [
                "React",
                "Tailwind CSS",
                "JavaScript",
                "HTML5 / CSS3",
                "Firebase",
                "Cloudinary",
                "Email Integration",
                "SEO",
                "Hosting / Deployment",
                "Client Requirement Analysis"
            ]
        },
        {
            position: "Digital Ambassador Intern",
            company: "AAA Educators",
            period: "Jul 2025 - Sep 2025",
            location: "Blue Area, Islamabad, Pakistan",
            description: "Promoted overseas education services through digital outreach and student consultation support.",
            responsibilities: [
                "Executed digital outreach initiatives and assisted prospective students with inquiries.",
                "Facilitated communication between prospective students and education consultants."
            ],
            technologies: ["Digital Outreach", "Customer Relations", "Communication"]
        },
        {
            position: "BS Computer Science Student",
            company: "Riphah International University",
            period: "2024 - Present",
            location: "Islamabad, Pakistan",
            description: "Pursuing BS in Computer Science while working on algorithmic research and software projects.",
            responsibilities: [
                "Studying OOP, Data Structures, Database Systems, Computer Architecture, and Analysis of Algorithms.",
                "Mentored junior students in computer networking and programming fundamentals.",
                "Implemented algorithm optimization projects, including Ant Colony Optimization schedulers."
            ],
            technologies: ["C++", "Python", "Algorithms", "Database Systems", "OOP"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "MK Rockstar",
            subtitle: "E-Commerce Website & Custom Admin Panel",
            category: "E-Commerce & Admin Panel",
            categoryBadge: "CLIENT PROJECT / E-COMMERCE",
            isClientProject: true,
            role: "Freelance Full-Stack Developer",
            liveUrl: "https://mkrockstar.co",
            technologies: [
                "React",
                "HTML",
                "CSS",
                "Vanilla JavaScript",
                "Tailwind CSS",
                "Firebase",
                "Cloudinary",
                "Email Integration",
                "Responsive Design",
                "SEO",
                "Hosting / Deployment"
            ],
            image: "/images/mkrockstar-showcase.png",
            adminImage: "/images/mkrockstar-admin.png",
            description: "Designed and developed a modern e-commerce website for MK Rockstar, featuring both the customer-facing storefront and a custom administration panel that enables the client to independently manage website content, product listings, and media uploads without developer intervention.",
            keyFeatures: [
                "Modern responsive e-commerce frontend interface",
                "Product presentation and organized catalog display",
                "Custom admin panel built for independent client content management",
                "Admin-controlled image uploads via Cloudinary media management",
                "Firebase integration for backend services and data handling",
                "Email functionality and order-related email notifications",
                "Responsive design optimized for mobile, tablet, and desktop viewports",
                "SEO optimization and production hosting deployment"
            ]
        },
        {
            id: 2,
            title: "Leads BPO",
            subtitle: "Business Website & Custom Administration System",
            category: "Business Website & Admin System",
            categoryBadge: "CLIENT PROJECT / BUSINESS WEBSITE",
            isClientProject: true,
            role: "Freelance Full-Stack Developer",
            liveUrl: "https://leadsbpo.co",
            technologies: [
                "React",
                "HTML",
                "CSS",
                "Vanilla JavaScript",
                "Tailwind CSS",
                "Firebase",
                "Cloudinary",
                "Email Integration",
                "SEO",
                "Hosting / Deployment"
            ],
            image: "/images/leadsbpo-showcase.png",
            adminImage: "/images/leadsbpo-admin.png",
            description: "Designed and developed a professional business website for Leads BPO along with a custom admin panel and supporting operational functionality, allowing the client to manage site content, media assets, and incoming leads.",
            keyFeatures: [
                "Professional corporate business website with custom UI/UX",
                "Fully responsive frontend interface across all device viewports",
                "Custom admin panel for client-managed website content",
                "Image and media asset management with Cloudinary integration",
                "Firebase integration for backend storage and system data",
                "Lead capture and contact form functionality with notification emails",
                "SEO setup and production domain/hosting configuration"
            ]
        },
        {
            id: 3,
            title: "Leads BPO Data Portal",
            subtitle: "Custom Business Data Management Portal",
            category: "Business Application & Data Portal",
            categoryBadge: "CLIENT PROJECT / DATA PORTAL",
            isClientProject: true,
            isPrivatePortal: true,
            role: "Freelance Full-Stack Developer",
            technologies: [
                "React",
                "JavaScript",
                "HTML",
                "CSS",
                "Firebase",
                "Database Integration",
                "Responsive Interface",
                "Vercel"
            ],
            image: "/images/leadsbpo-dataportal.png",
            description: "Developed a dedicated web-based data portal for Leads BPO to organize, query, and manage business data through a tailored internal application designed specifically around the client's operational requirements.",
            keyFeatures: [
                "Custom dashboard and data management interface",
                "Structured organization and quick retrieval of business information",
                "Admin functionality tailored for internal operational workflows",
                "Database and backend integration for structured data persistence",
                "Responsive web-based portal interface for internal business use",
                "Production deployment configured for client access"
            ]
        },
        {
            id: 4,
            title: "Care Claims Solution",
            subtitle: "Medical Billing / Healthcare Business Website",
            category: "Healthcare Business Website",
            categoryBadge: "CLIENT PROJECT / HEALTHCARE",
            isClientProject: true,
            role: "Freelance Full-Stack Developer",
            liveUrl: "https://careclaimssolutions.com",
            technologies: [
                "React",
                "HTML5",
                "CSS3",
                "JavaScript",
                "Tailwind CSS",
                "Responsive Design",
                "SEO",
                "Hosting / Deployment"
            ],
            image: "/images/careclaims-showcase.png",
            description: "Designed and developed a clean, production-ready healthcare and medical billing business website for Care Claims Solution to present services, highlight client resources, and handle service inquiries.",
            keyFeatures: [
                "Professional healthcare and medical billing business presentation",
                "Fully responsive frontend UI/UX tailored for desktop and mobile",
                "Client-focused information architecture for clear service navigation",
                "Inquiry form setup with email notification functionality",
                "SEO fundamentals and production-ready hosting deployment"
            ]
        },
        {
            id: 5,
            title: "Business Communication Automation",
            subtitle: "WhatsApp & Workflow Automation",
            category: "Workflow Automation & APIs",
            categoryBadge: "AUTOMATION / BUSINESS SOLUTION",
            isClientProject: false,
            role: "Automation Developer",
            technologies: [
                "n8n",
                "WhatsApp Business Platform / API",
                "Webhooks",
                "APIs",
                "Workflow Automation"
            ],
            image: "/images/automation-project.png",
            description: "Developed business communication automation workflows utilizing WhatsApp API, n8n, webhooks, and backend integration logic to process automated messaging, trigger responses, and reduce manual communication overhead.",
            keyFeatures: [
                "Automated WhatsApp message dispatch and communication flows",
                "Event-driven workflow execution using webhooks and API triggers",
                "Automated responses to business inquiries and customer triggers",
                "Business process automation to minimize repetitive manual communication",
                "Custom backend workflow logic linking communication channels with API services"
            ]
        },
        {
            id: 6,
            title: "Ant Colony Optimization",
            subtitle: "Algorithmic Optimization Project",
            category: "Algorithms & Optimization",
            categoryBadge: "ACADEMIC PROJECT / ALGORITHM",
            isClientProject: false,
            role: "Algorithm & Systems Developer",
            technologies: [
                "Python",
                "Algorithms",
                "Data Structures",
                "OOP"
            ],
            image: "/images/aco-project.png",
            description: "An algorithmic optimization project applying Ant Colony Optimization (ACO) principles to solve complex resource scheduling and computational pathfinding problems, demonstrating algorithmic design and computational thinking.",
            keyFeatures: [
                "Ant Colony Optimization heuristic algorithm implementation",
                "Resource scheduling and pathfinding optimization logic",
                "Convergence tracking and algorithmic performance evaluation",
                "Clean object-oriented architecture in Python"
            ]
        },
        {
            id: 7,
            title: "CourtSide",
            subtitle: "Football Ground & Sports Reservation System",
            category: "Full-Stack Reservation App",
            categoryBadge: "FULL-STACK PROJECT",
            isClientProject: false,
            role: "Full-Stack Developer",
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "Firebase",
                "Firestore"
            ],
            image: "/images/project-1.webp",
            description: "A complete sports facility booking platform enabling users to search facilities, view availability, and reserve time slots, paired with administrative controls for facility owners.",
            keyFeatures: [
                "Reservation and booking workflow for sports facilities and ground owners",
                "Slot availability management and search filtering",
                "User authentication and database management with Firebase/Firestore",
                "Responsive frontend interface for mobile and desktop users",
                "Admin panel for facility operators to manage time slots"
            ]
        },
        {
            id: 8,
            title: "AeroNex",
            subtitle: "Airline Management System",
            category: "Software Development & C++",
            categoryBadge: "ACADEMIC PROJECT",
            isClientProject: false,
            role: "Software Developer",
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "C++"
            ],
            image: "/images/project-3.webp",
            description: "An airline management system featuring flight scheduling, booking logic, passenger data management, statistics dashboards, and administrative controls.",
            keyFeatures: [
                "Flight scheduling and seat reservation logic",
                "Structured data handling and CRUD operations",
                "Administrative controls and system statistics overview",
                "Demonstration of core software engineering and object-oriented principles"
            ]
        }
    ],
    contact: {
        email: "wajahatrehman86@gmail.com",
        github: "https://github.com/Wajahat147",
        linkedin: "https://linkedin.com/in/wajahatrehman",
        twitter: "https://x.com",
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    skills: {
        develop: {
            title: "FULL-STACK WEB DEVELOPER",
            description: "Production Web Applications, Admin Dashboards & Data Portals",
            details: "Designing and building custom client websites, e-commerce platforms, admin control panels, and data portals. Experienced in React, Tailwind CSS, JavaScript, Firebase, Cloudinary, API integrations, and Vercel hosting.",
            tools: [
                "React",
                "Tailwind CSS",
                "JavaScript",
                "HTML5 / CSS3",
                "Firebase",
                "Supabase",
                "Cloudinary",
                "REST APIs",
                "Webhooks",
                "Email Integration",
                "SEO",
                "Vercel"
            ]
        },
        design: {
            title: "CORE COMPETENCIES",
            description: "Client Delivery, Software Engineering & Business Automation",
            details: "Translating client requirements into functional digital systems, designing intuitive admin interfaces, configuring production hosting, and building automated communication workflows.",
            tools: [
                "Client Requirement Analysis",
                "Admin Dashboard Development",
                "Data Portal Development",
                "E-Commerce Solutions",
                "Workflow Automation",
                "n8n / Webhooks",
                "Domain & DNS Configuration",
                "Git & GitHub",
                "OOP & Algorithms"
            ]
        }
    }
};




