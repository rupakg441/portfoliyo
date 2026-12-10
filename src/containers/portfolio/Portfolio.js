import React, { useState } from "react";
import "./Portfolio.scss";

const projects = [
  {
    title: "ShopNest — AI Shopping Assistant",
    category: "AI / ML",
    description: "An AI-powered shopping assistant combining modern web development with LLM-based conversational workflows.",
    technologies: ["Next.js", "React.js", "Node.js", "LangChain", "LangGraph", "RAG", "SSE"],
    highlights: ["Agentic LangGraph workflow", "RAG-based retrieval", "Tool calling", "Streaming responses"],
    liveUrl: "https://shopnest-sigma-indol.vercel.app/",
    githubUrl: "https://github.com/rupakg441/shopnest",
  },
  {
    title: "ML Visual Search — Diamond Forest",
    category: "AI / ML",
    description: "An AI visual search system using image embeddings and vector similarity search.",
    technologies: ["React", "Vite", "Node.js", "Python", "FastAPI", "OpenCLIP", "MongoDB Atlas"],
    highlights: ["Image-based search", "OpenCLIP embeddings", "Vector search", "Separate frontend, API and ML services"],
    liveUrl: "https://frontend-alpha-khaki-22.vercel.app/",
    githubUrl: "https://github.com/rupakg441/visual-search",
  },
  {
    title: "Infyom vCard SaaS",
    category: "SaaS",
    description: "A SaaS platform for creating and managing digital profile and vCard experiences.",
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "REST APIs"],
    highlights: ["SaaS architecture", "Authentication", "Database-driven platform", "REST APIs"],
    liveUrl: "https://vcards.infyom.com/",
  },
  {
    title: "Rudy — Appointment Platform",
    category: "Full Stack",
    description: "An appointment-booking platform for scheduling, payments and coaching workflows.",
    technologies: ["Next.js", "Node.js", "Firebase", "Stripe"],
    highlights: ["Appointment workflows", "Stripe payments", "Firebase integration", "Modern frontend"],
    liveUrl: "https://www.rudyapp.com/",
  },
  {
    title: "HBR Real Estate Platform",
    category: "Full Stack",
    description: "A real-estate platform with authenticated REST APIs and payment integration.",
    technologies: ["Laravel 10", "PHP", "Sanctum", "Stripe", "AWS EC2"],
    highlights: ["Laravel REST APIs", "Sanctum authentication", "Stripe integration", "AWS deployment"],
    liveUrl: "https://renodata.homes",
  },
  {
    title: "Efektiv Academie — Learning Platform",
    category: "Full Stack",
    description: "An online learning platform with a Laravel backend and React frontend.",
    technologies: ["Laravel", "React.js", "Pusher", "WebRTC", "REST API"],
    highlights: ["LMS workflows", "Real-time functionality", "Pusher integration", "WebRTC"],
    liveUrl: "https://efektiv-academie.com/",
  },
  {
    title: "ACS Appointment SaaS",
    category: "SaaS",
    description: "A multi-domain appointment-management SaaS platform.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "REST APIs"],
    highlights: ["Appointment workflows", "Multi-domain architecture", "Authentication", "Database management"],
    githubUrl: "https://github.com/rupakg441/acs-api",
  },
];

const whatIBuild = [
  ["Full-Stack Applications", "Production-oriented applications using React, Next.js, Node.js and Laravel."],
  ["SaaS Platforms", "Multi-user applications with authentication, payments, APIs and cloud deployment."],
  ["AI Applications", "LLM-powered assistants, chatbots and intelligent workflows."],
  ["Agentic AI", "AI agents using LangChain, LangGraph, tools, routing and multi-step workflows."],
  ["REST APIs", "Scalable APIs using Laravel, Node.js/Express and Python/FastAPI."],
  ["Visual Search", "Machine-learning applications using embeddings and vector search."],
];

const skillGroups = {
  Frontend: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Vue.js", "Dojo Toolkit"],
  Backend: ["Node.js", "Express.js", "Python", "Laravel", "PHP", "Symfony", "Ruby on Rails", "REST APIs"],
  "AI / ML": ["Python", "FastAPI", "LangChain", "LangGraph", "LangSmith", "RAG", "LLMs", "AI Agents", "OpenCLIP", "Vector Search", "MCP", "n8n"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "MongoDB Atlas", "Vector Search"],
  "Cloud / DevOps": ["AWS EC2", "AWS RDS", "AWS S3", "Docker", "GitHub Actions", "CI/CD", "Linux", "Vercel"],
  Integrations: ["Stripe", "Firebase", "Pusher", "WebRTC", "OAuth", "JWT", "Laravel Sanctum"],
  Tools: ["Git", "GitHub", "GitLab", "Jira", "Postman", "VS Code", "Claude", "Codex", "Cursor"],
};

const experience = [
  ["Rigic", "Developer → Team Lead", "Jan 2024 – Jul 2026", ["Full-stack development", "React.js / Next.js", "Laravel / Node.js", "AI/LLM applications", "International client communication", "Team leadership", "Code reviews", "Production deployments"]],
  ["Infyom", "PHP Laravel Developer → Team Lead", "Dec 2022 – Dec 2023", ["Laravel", "REST APIs", "MySQL", "React", "Code reviews", "Agile development", "Production deployments", "Customer communication"]],
  ["Infyom", "Junior PHP Developer", "Sep 2021 – Dec 2022", ["PHP", "Laravel", "MySQL", "JavaScript", "REST APIs", "Debugging", "Application development"]],
  ["Bridge Technosoft", "PHP Developer Trainee", "Mar 2019 – Oct 2019", ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "MVC"]],
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = filter === "All" ? projects : projects.filter((project) => {
    if (filter === "Backend") return project.category === "Full Stack" || project.technologies.some((item) => ["Laravel", "PHP", "Node.js", "REST APIs"].includes(item));
    return project.category === filter;
  });

  return (
    <div className="premium-portfolio">
      <section className="hero section-shell" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability"><span></span> Open to Full-Time · Contract · Remote · Relocation</div>
            <p className="eyebrow">RUPAK GIRI · FULL-STACK SOFTWARE ENGINEER</p>
            <h1>Full-Stack Software Engineer building modern web &amp; AI applications.</h1>
            <p className="hero-support">5+ years of experience building scalable web applications, SaaS platforms, REST APIs and AI-powered products using React, Next.js, Node.js, Laravel, TypeScript and modern AI/LLM technologies.</p>
            <p className="location">India · Open to International Relocation · Remote</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View Projects</a>
              <a className="button button-secondary" href={require("../greeting/Rupak_Giri_Resume.pdf")} download="Rupak_Giri_Resume.pdf">Download Resume</a>
              <a className="text-link" href="#contact">Contact Me <span>↗</span></a>
            </div>
          </div>
          <figure className="hero-portrait-card">
            <img
              className="hero-portrait"
              src="/rupak-giri.png"
              alt="Rupak Giri, Full-Stack Software Engineer"
            />
            <figcaption>
              <span>Rupak Giri</span>
              <span>Full-Stack Software Engineer</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-shell" id="about">
        <div className="section-heading"><p>01 / ABOUT</p><h2>Engineering complete products,<br />from interface to infrastructure.</h2></div>
        <div className="about-grid">
          <div className="about-copy">
            <p>Rupak Giri is a Full-Stack Software Engineer with 5+ years of experience developing web applications, SaaS products, APIs, dashboards, appointment platforms, payment integrations and AI-powered applications.</p>
            <p>His background includes Laravel/PHP, React.js, Next.js, Node.js, TypeScript, JavaScript, MySQL, PostgreSQL, MongoDB and AWS. He has hands-on experience with LLM integration, RAG, LangChain, LangGraph, AI agents, vector search, tool calling and streaming AI responses.</p>
            <p>He has worked with international clients, participating in client meetings, understanding requirements, communicating technical solutions, reviewing work and leading development activities.</p>
          </div>
          <div className="stats-grid">
            {[["5+", "Years Professional Experience"], ["Full Stack", "Frontend + Backend"], ["AI / LLM", "Agentic AI + RAG"], ["International", "Client Collaboration"]].map(([value, label]) => (
              <div className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-shell" id="services">
        <div className="section-heading"><p>02 / CAPABILITIES</p><h2>What I Build</h2></div>
        <div className="capability-grid">
          {whatIBuild.map(([title, copy], index) => (
            <article className="capability-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>

      <section className="section section-shell" id="projects">
        <div className="section-heading project-heading"><div><p>03 / WORK</p><h2>Selected Projects</h2></div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {["All", "Full Stack", "AI / ML", "Backend", "SaaS"].map((item) => (
              <button type="button" className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-visual"><span>PROJECT / 0{projects.indexOf(project) + 1}</span><div className="visual-mark">{project.title.split(" ")[0]}</div></div>
              <div className="project-content">
                <div className="project-meta"><span>{project.category}</span><span>0{projects.indexOf(project) + 1}</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="project-actions">
                  {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                  {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section ai-section" id="ai">
        <div className="section-shell">
          <div className="section-heading"><p>04 / AI ENGINEERING</p><h2>Building practical AI applications—<br />not just experimenting with prompts.</h2></div>
          <div className="ai-grid">
            {[["LLM Integration", "Integrating LLM APIs into production-oriented applications."], ["RAG", "Retrieval-Augmented Generation using embeddings and vector search."], ["Agentic AI", "Multi-step AI workflows using LangGraph and tools."], ["AI Assistants", "Conversational applications with context-aware responses."], ["Vector Search", "Semantic retrieval using embeddings and vector databases."], ["AI Workflows", "Automation using tools such as n8n and MCP."]].map(([title, copy], index) => (
              <article className="ai-card" key={title}><span>AI / 0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
          <div className="ai-stack">LangChain · LangGraph · LangSmith · RAG · OpenCLIP · Vector Search · MCP · n8n · LLM APIs · Python · FastAPI</div>
        </div>
      </section>

      <section className="section section-shell" id="skills">
        <div className="section-heading"><p>05 / SKILLS</p><h2>Technical Skills</h2></div>
        <div className="skills-grid">
          {Object.entries(skillGroups).map(([category, skills]) => (
            <article className="skill-group" key={category}><h3>{category}</h3><div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>
          ))}
        </div>
      </section>

      <section className="section section-shell" id="experience">
        <div className="section-heading"><p>06 / EXPERIENCE</p><h2>Professional Timeline</h2></div>
        <div className="timeline">
          {experience.map(([company, role, date, highlights]) => (
            <article className="timeline-item" key={`${company}-${role}`}>
              <div className="timeline-marker"></div><div className="timeline-date">{date}</div>
              <div className="timeline-content"><p>{company}</p><h3>{role}</h3><ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-shell" id="education">
        <div className="section-heading"><p>07 / EDUCATION</p><h2>Education &amp; Development</h2></div>
        <div className="education-grid">
          <article><span>Currently Enrolled</span><h3>Master of Science — Strategic AI and Innovation</h3><p>WorldQuant University</p></article>
          <article><span>2021 · 61%</span><h3>Bachelor of Computer Applications</h3><p>Indira Gandhi National Open University</p></article>
          <article><span>Higher Secondary</span><h3>Physics, Chemistry &amp; Mathematics</h3><p>PCM · 64%</p></article>
        </div>
        <div className="learning-block">
          <div><p>CERTIFICATION</p><strong>Oracle Agentic AI Foundations</strong></div>
          <div><p>CURRENTLY LEARNING / PROFESSIONAL DEVELOPMENT</p><span>Generative AI · LLM Application Development · LangChain · LangGraph · RAG · AI Agents · MCP · n8n · Python for AI Engineering · FastAPI</span></div>
        </div>
      </section>

      <section className="section international-section">
        <div className="section-shell">
          <div className="section-heading"><p>08 / COLLABORATION</p><h2>International Client Collaboration</h2></div>
          <p className="international-copy">Rupak has experience working with international clients, participating in regular calls, understanding requirements, discussing technical solutions, providing progress updates and resolving issues through clear communication.</p>
          <div className="international-grid">
            {[["Client Communication", "Regular communication with international stakeholders."], ["Requirement Understanding", "Translating business requirements into technical solutions."], ["Technical Communication", "Explaining technical concepts and implementation decisions clearly."]].map(([title, copy]) => (
              <article key={title}><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section section-shell" id="resume">
        <div><p>09 / RESUME</p><h2>Want the complete technical background?</h2></div>
        <div><p>Download Rupak's complete master resume covering full-stack engineering, AI/LLM development, projects, professional experience and technical skills.</p><div className="resume-actions"><a className="button button-primary" href={require("../greeting/Rupak_Giri_Resume.pdf")} download="Rupak_Giri_Resume.pdf">Download Resume</a><a className="button button-secondary" href="https://www.linkedin.com/in/rupak-giri-48a291198" target="_blank" rel="noreferrer">View LinkedIn</a></div></div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div><p>10 / CONTACT</p><h2>Let's Build Something Useful</h2></div>
        <div><p className="contact-copy">Open to full-time, contract, remote and international opportunities across Full-Stack Engineering, Backend Engineering, AI Engineering and Agentic AI.</p><div className="contact-actions"><a className="button button-primary" href="mailto:rupakg441@gmail.com">Email Me</a><a className="button button-secondary" href="https://www.linkedin.com/in/rupak-giri-48a291198" target="_blank" rel="noreferrer">LinkedIn</a><a className="button button-secondary" href="https://github.com/rupakg441" target="_blank" rel="noreferrer">GitHub</a></div></div>
      </section>
    </div>
  );
}
