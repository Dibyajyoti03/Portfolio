import React, { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import ProjectSandboxModal from "./ProjectSandbox.jsx";
import "./styles.css";
import "./portfolio.css";

const profile = {
  name: "Dibyajyoti Mohanty",
  role: "Java Full Stack Developer",
  location: "Cuttack, Odisha",
  email: "dibyajyotimty508@gmail.com",
  phone: "+91 63700 24589",
  linkedin: "https://www.linkedin.com/in/dibyajyoti-mohanty-1640b7256/",
  github: "https://github.com/Dibyajyoti03",
  resume: "assets/Dibyajyoti_Resume_Updated.docx",
};

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Profile", href: "#profile" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Backend development",
    description: "Building application logic, APIs, and service-oriented applications.",
    items: ["Java", "Spring Boot", "Node.js", "Microservices", "Hibernate", "Spring Framework", "Python", "C"],
  },
  {
    title: "Data",
    description: "Working with relational data and structured queries.",
    items: ["Oracle SQL", "PL/SQL"],
  },
  {
    title: "Frontend development",
    description: "Creating responsive interfaces and interactive web experiences.",
    items: ["ReactJS", "Next.js", "HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "GSAP", "Responsive UI"],
  },
  {
    title: "Delivery and quality",
    description: "Tools for building, testing, deploying, and maintaining software.",
    items: [
      "AWS", "Docker", "Jenkins", "SonarQube", "Maven", "Jira", "ELK Stack",
      "JUnit", "Mockito", "Chef", "GitHub", "SonarLint", "Gradle", "Heroku",
      "CloudWatch", "Datadog",
    ],
  },
];

const clientProjects = [
  {
    name: "SLTech CRM",
    type: "CRM project",
    details: ["CRM project for SLTech."],
    sandbox: false,
  },
  {
    name: "Manka Jewellery E-Commerce",
    type: "E-commerce",
    url: "https://dazzle-landing-page.lovable.app/",
    linkLabel: "Visit website",
    details: ["E-commerce project for Manka Jewellery."],
    sandbox: false,
  },
  {
    name: "Brew & Co",
    type: "Website",
    url: "https://brewandco.in/",
    linkLabel: "Visit website",
    details: ["Website project for Brew & Co."],
    sandbox: false,
  },
  {
    name: "Advocate Susil Kumar Mohapatra Memorial Foundation",
    type: "NGO website",
    url: "https://askmmfaet.org/",
    linkLabel: "Visit website",
    details: ["Website for the Advocate Susil Kumar Mohapatra Memorial Foundation and Educational Trust."],
    sandbox: false,
  },
  {
    name: "Varsha Matrimony",
    type: "Website",
    url: "https://varshamatrimony.com/",
    linkLabel: "Visit website",
    details: ["Website project for Varsha Matrimony."],
    sandbox: false,
  },
  {
    name: "Duro Maker Interior Design",
    type: "Interior design website",
    url: "https://duromaker.vercel.app/",
    linkLabel: "Visit website",
    details: ["Website project for Duro Maker Interior Design."],
    sandbox: false,
  },
];

const personalProjects = [
  {
    name: "E-Commerce Website",
    type: "Full-stack storefront",
    url: "https://github.com/Dibyajyoti03/ecommerce-website",
    stack: ["ReactJS", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    details: [
      "Built a fully functioning storefront featuring live product search, interactive categories, and cart management.",
      "Used React Router to handle page navigation seamlessly and Bootstrap for clean, responsive grid layouts.",
    ],
  },
  {
    name: "Finance Dashboard UI",
    type: "React and TypeScript dashboard",
    url: "https://github.com/Dibyajyoti03/Finance-Dashboard-UI",
    stack: ["ReactJS", "TypeScript", "HTML5", "CSS3"],
    details: [
      "Created a clean visual dashboard to help track monthly budgets, transactions, and category expenses.",
      "Ensured complete type safety using TypeScript and used custom React hooks to manage dynamic state updates.",
    ],
  },
  {
    name: "Connect Games",
    type: "JavaScript browser games",
    url: "https://github.com/Dibyajyoti03/Connect-Games",
    stack: ["HTML5", "CSS3", "JavaScript"],
    details: [
      "Developed a collection of classic board games running directly in the browser using HTML5 Canvas and vanilla JS.",
      "Wrote clean object-oriented game loops, state handlers, and win-condition checks for smooth local play.",
    ],
  },
  {
    name: "Simple Banking Application",
    type: "Core Java console app",
    url: "https://github.com/Dibyajyoti03/banking-app",
    stack: ["Core Java", "File I/O"],
    details: [
      "Created a command-line banking tool that handles account creation, deposits, withdrawals, and balance queries.",
      "Used Java File I/O to persist account records and focused on clean OOP structure and error handling.",
    ],
  },
  {
    name: "Face Recognition Attendance System",
    type: "Computer vision project",
    url: "https://github.com/Dibyajyoti03/face-recognition-attendance",
    stack: ["Python", "OpenCV", "Machine Learning", "Face Recognition Library"],
    details: [
      "Designed an automated attendance tracker using OpenCV to detect and recognize faces from a live camera feed.",
      "Programmed the script to identify students against a local dataset and automatically save timestamped logs to a CSV.",
    ],
  },
  {
    name: "Cyberbullying Detection in Hinglish",
    type: "Machine learning and NLP",
    url: "https://github.com/Dibyajyoti03/cyberbullying-detection",
    stack: ["Python", "NLP", "Machine Learning", "Scikit-learn"],
    details: [
      "Built a machine learning model to categorize Hindi-English code-mixed comments as bullying or non-bullying.",
      "Preprocessed social media texts, extracted TF-IDF features, and compared different Scikit-learn classifiers.",
    ],
  },
  {
    name: "AniMetro.in",
    type: "Responsive catalog site",
    url: "https://github.com/Dibyajyoti03/animetro",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    details: [
      "Created a neat catalog site for anime listings with smooth image overlays and responsive column scaling.",
      "Wrote custom CSS transitions and responsive flex containers to make navigation feel clean on mobile screens.",
    ],
  },
];

const timeline = [
  {
    date: "Aug 1 - Sep 15",
    title: "Internship - BlinkieFash",
    detail: "Internship at BlinkieFash, a fashion marketplace serving brands, boutiques, and local stores.",
    url: "https://blinkiefash.in/",
  },
  {
    date: "Jan 2026 - Feb 2026",
    title: "Core Java Internship - Skillifyz Technologies",
    detail: "Weekly Java tasks across Core Java, File I/O, and menu-driven applications.",
  },
  {
    date: "2024",
    title: "Web Development Internship - InternPe",
    detail: "Hands-on HTML, CSS, JavaScript, and ReactJS experience through responsive web pages.",
  },
  {
    date: "2021 - 2025",
    title: "Bachelor of Technology - Computer Science",
    detail: "SUIIT, Sambalpur University.",
  },
  {
    date: "Mar 2021",
    title: "12th Science",
    detail: "D.A.V Public School, Kukatpally, Hyderabad - 70.01%.",
  },
  {
    date: "Mar 2019",
    title: "10th",
    detail: "D.A.V Public School, CDA Sector-6, Cuttack - 77.8%.",
  },
];

function ThemeSwitch({ theme, onThemeChange }) {
  return (
    <div className="theme-switch" role="group" aria-label="Theme selection">
      <button
        className={theme === "light" ? "active" : ""}
        type="button"
        onClick={() => onThemeChange("light")}
        aria-pressed={theme === "light"}
      >
        <i className="bi bi-sun" aria-hidden="true"></i>
        <span>Light</span>
      </button>
      <button
        className={theme === "dark" ? "active" : ""}
        type="button"
        onClick={() => onThemeChange("dark")}
        aria-pressed={theme === "dark"}
      >
        <i className="bi bi-moon" aria-hidden="true"></i>
        <span>Dark</span>
      </button>
    </div>
  );
}

function Header({ theme, onThemeChange }) {
  const [activeSection, setActiveSection] = useState("projects");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="portfolio-header">
      <div className="site-container header-inner">
        <a className="brand" href="#home" aria-label={`${profile.name} home`} onClick={closeMenu}>
          <img className="brand-mark-image" src="/favicon.svg" alt="" />
          <span className="brand-name">{profile.name}</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <i className={`bi ${isMenuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true"></i>
        </button>

        <div id="primary-navigation" className={`navigation-panel ${isMenuOpen ? "is-open" : ""}`}>
          <nav aria-label="Main navigation">
            <ul className="navigation-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    className={activeSection === item.href.slice(1) ? "is-active" : ""}
                    href={item.href}
                    aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <ThemeSwitch theme={theme} onThemeChange={onThemeChange} />
            <a className="button button-small button-outline" href={profile.resume} download onClick={closeMenu}>
              <i className="bi bi-download" aria-hidden="true"></i>
              Resume
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="site-container hero-layout">
        <div className="hero-copy">
          <p className="hero-location">
            Java full-stack developer <span className="location-divider" aria-hidden="true"></span> {profile.location}
          </p>
          <h1 id="hero-title">
            Dibyajyoti
            {" "}<span>Mohanty</span>
          </h1>
          <p className="hero-lede">
            I build web products across the stack, from responsive React interfaces to Java and Spring Boot services.
          </p>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Profile() {
  return (
    <section className="page-section profile-section" id="profile" aria-labelledby="profile-title">
      <div className="site-container profile-layout">
        <SectionHeading
          title="A practical view of the whole build."
          description="I enjoy connecting the details users see with the logic and data working behind them."
        />
        <div className="profile-details">
          <p>
            I recently completed a B.Tech in Computer Science at SUIIT. My work and learning have
            centered on Core Java, Spring Boot, relational databases, and responsive interfaces
            built with React.
          </p>
          <p>
            I like understanding how each part fits together, writing code that is easy to follow,
            and building useful experiences for the people who rely on them.
          </p>
          <div className="profile-facts">
            <div>
              <span>Based in</span>
              <strong>{profile.location}</strong>
            </div>
            <div>
              <span>Interested in</span>
              <strong>Full-time roles, freelance work, and collaboration</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>Java, Spring Boot, React, and AWS</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="page-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="site-container">
        <SectionHeading
          title="Tools I reach for."
          description="A backend-first toolkit for building, testing, and delivering web applications."
        />
        <div className="skills-list">
          {skillGroups.map((group) => (
            <article className="skill-row" key={group.title}>
              <div className="skill-intro">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <ul className="technology-list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, onOpenSandbox, variant = "" }) {
  const canOpenSandbox = project.sandbox !== false;

  return (
    <article className={`work-item ${variant}`}>
      <div className="work-heading">
        <p className="work-type">{project.type}</p>
        <h3>{project.name}</h3>
      </div>
      <div className="work-details">
        {project.details.map((detail) => <p key={detail}>{detail}</p>)}
        {project.stack?.length > 0 && (
          <ul className="work-stack" aria-label="Technologies used">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
      </div>
      <div className="work-actions">
        {project.url && (
          <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
            {project.linkLabel || "View on GitHub"}
            <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
        )}
        {canOpenSandbox && (
          <button className="text-link sandbox-trigger-btn" type="button" onClick={() => onOpenSandbox(project)}>
            Try the demo
            <i className="bi bi-play" aria-hidden="true"></i>
          </button>
        )}
      </div>
    </article>
  );
}

function Projects({ onOpenSandbox }) {
  return (
    <section className="page-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="site-container">
        <SectionHeading
          title="Selected work"
          description="Client websites and independent projects, each with a different problem to solve."
        />
        <div className="work-group">
          <div className="work-group-heading">
            <h3>Client work</h3>
            <p>Websites and products built with clients.</p>
          </div>
          <div className="work-list client-work-list">
            {clientProjects.map((project) => (
              <ProjectItem
                key={project.name}
                project={project}
                onOpenSandbox={onOpenSandbox}
                variant="client-work-item"
              />
            ))}
          </div>
        </div>
        <div className="work-group personal-work-group">
          <div className="work-group-heading">
            <h3>Independent projects</h3>
            <p>Experiments and builds from my GitHub portfolio.</p>
          </div>
          <div className="work-list personal-work-list">
            {personalProjects.map((project) => (
              <ProjectItem key={project.name} project={project} onOpenSandbox={onOpenSandbox} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="page-section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="site-container experience-layout">
        <SectionHeading
          title="Learning by building."
          description="Internships, project work, and the education behind my full-stack foundation."
        />
        <div className="timeline-list">
          {timeline.map((item) => (
            <article className="timeline-item" key={`${item.date}-${item.title}`}>
              <time>{item.date}</time>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {item.url && (
                  <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                    Visit BlinkieFash
                    <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="site-container contact-layout">
        <div>
          <h2 id="contact-title">Let’s make something useful.</h2>
          <p>
            I’m based in {profile.location} and open to development opportunities, freelance
            projects, and thoughtful collaborations.
          </p>
        </div>
        <div className="contact-actions">
          <a className="button button-light" href={`mailto:${profile.email}`}>
            Email me
            <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
            <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            {profile.phone}
            <i className="bi bi-telephone" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activeSandbox, setActiveSandbox] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      const storedTheme = window.localStorage.getItem("portfolio-theme");
      if (storedTheme) {
        return storedTheme;
      }
    } catch (error) {
      console.warn("localStorage is not accessible:", error);
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("localStorage is not accessible:", error);
    }
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="portfolio-site">
        <Header theme={theme} onThemeChange={setTheme} />
        <main id="main-content">
          <Hero />
          <Projects onOpenSandbox={setActiveSandbox} />
          <Profile />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <footer className="site-footer">
          <div className="site-container footer-inner">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Java · Spring Boot · React</span>
            <a href="#home">Back to top <i className="bi bi-arrow-up" aria-hidden="true"></i></a>
          </div>
        </footer>
      </div>
      <ProjectSandboxModal activeSandbox={activeSandbox} onClose={() => setActiveSandbox(null)} />
      <Analytics />
    </>
  );
}

export default App;
