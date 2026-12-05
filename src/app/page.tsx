import Image from "next/image";
import profileImg from "../../public/profile.jpg";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import ContactForm from "../components/ContactForm";
import ScrollReveal from "../components/ScrollReveal";
import BackToTop from "../components/BackToTop";

const HIGHLIGHTS = [
  { value: "12+", label: "Projects Built", sub: "Mobile, Web & ML" },
  { value: "Distinction", label: "Diploma in SE", sub: "NIBM, Galle" },
  { value: "Full-Stack", label: "Core Focus", sub: "Flutter · React · Node.js" },
];

const JOURNEY_ITEMS = [
  {
    status: "Completed",
    active: false,
    title: "Higher National Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM), Galle",
    description:
      "Completed advanced studies in software engineering, focusing on enterprise application development, mobile computing, and modern frameworks.",
  },
  {
    status: "Completed",
    active: false,
    title: "Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM), Galle",
    description:
      "Successfully completed with Distinction. Built a strong foundation in Object-Oriented Programming, MVC architectures, and full-stack development.",
  },
  {
    status: "Selected",
    active: false,
    title: "Selected for Higher Education",
    institution: "Gampaha Wickramarachchi University",
  },
  {
    status: "Completed",
    active: false,
    title: "Diploma in English",
    institution: "ESOFT Metro Campus",
  },
  {
    status: "Completed",
    active: false,
    title: "G.C.E. Advanced Level",
    institution: "Richmond College, Galle",
    description: "Technology Stream (SFT-B, ICT-C, ET-C).",
  },
  {
    status: "Completed",
    active: false,
    title: "G.C.E. Ordinary Level",
    institution: "G/Dikkumbura Sri Siddhartha N.C.",
    description:
      "Achieved 4 A\u2019s (Maths, ICT, History, Buddhism) and 5 B\u2019s.",
  },
];

export default function Home() {
  return (
    <div id="top">
      <Navbar />

      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <div className="status-pill">
              <span className="status-dot"></span>
              Open to Internships, Collaborations &amp; Professional Opportunities
            </div>

            <h1>
              Hi, I&apos;m{" "}
              <span className="text-blue">
                Sahas
                <br />
                Hasaranga
              </span>
            </h1>

            <h2 className="hero-subtitle">
              Passionate Software Developer | Specializing in Flutter, React
              &amp; Full-Stack Development
            </h2>

            <p className="hero-description">
              I am a driven software developer specializing in building
              exceptional digital experiences. Always eager to build
              industrial-level applications, I focus on transforming real-world
              ideas into reliable, user-centric software solutions using modern
              technologies like Flutter, React, and Node.js.
            </p>

            <div className="flex-row mt-6">
              <a href="#projects" className="btn btn-primary btn-cta">
                <span>Explore Projects</span>
                <svg
                  className="btn-arrow"
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#contact" className="btn btn-contact">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>Contact Me</span>
              </a>
              <a
                href="./Sahas_Hasaranga_CV.pdf"
                download="Sahas_Hasaranga_CV.pdf"
                className="btn btn-cv"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
              <a
                href="https://github.com/sahas-hasaranga"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sahas-hasaranga-82474a397/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linkedin"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <Image
                src={profileImg}
                alt="Sahas Hasaranga"
                className="hero-image"
                priority
              />
              <div className="hero-image-pill">Software Developer</div>
            </div>
          </div>
        </section>

        {/* Quick Highlights Strip */}
        <ScrollReveal>
          <section className="highlights-strip" aria-label="Key highlights">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="highlight-card">
                <span className="highlight-value">{item.value}</span>
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-sub">{item.sub}</span>
              </div>
            ))}
          </section>
        </ScrollReveal>

        {/* About Section */}
        <ScrollReveal>
          <section id="about" className="section text-section">
            <p className="section-eyebrow">About Me</p>
            <h2>Passionate about solving real-world challenges with software</h2>
            <p>
              <strong>
                A driven software developer transforming ideas into practical,
                user-centric solutions.
              </strong>
            </p>
            <p className="mt-4">
              I am a passionate and motivated Software Developer specializing in
              Flutter, React, and Full-Stack Development. My primary focus is on
              building robust and scalable industrial-level applications that
              deliver seamless user experiences across mobile and web platforms.
            </p>
            <p>
              My engineering work bridges software theory with practical,
              production-level implementation. Over the course of my journey, I
              have developed a strong foundation in modern tech stacks:
            </p>
            <ul className="about-list">
              <li>
                <strong>Mobile Computing:</strong> Building high-performance,
                cross-platform mobile applications using Flutter and Dart,
                ensuring smooth animations and responsive UIs.
              </li>
              <li>
                <strong>Frontend Web Development:</strong> Crafting dynamic and
                accessible web interfaces with React, Next.js, and modern CSS
                frameworks like Tailwind.
              </li>
              <li>
                <strong>Backend &amp; APIs:</strong> Developing scalable backend
                architectures and RESTful APIs using Node.js, Express, and Python,
                seamlessly integrated with databases.
              </li>
              <li>
                <strong>Database Management:</strong> Working with both SQL and
                NoSQL databases like Firebase, MongoDB, and PostgreSQL to ensure
                data integrity and fast retrieval.
              </li>
            </ul>
            <p>
              My objective is to contribute to innovative engineering teams,
              continuously grow professionally, and tackle complex software
              challenges with structured logic and clean code.
            </p>

            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3>Mobile Applications</h3>
                <p>Cross-platform Flutter &amp; native Android apps with real-time APIs, IoT telemetry, and smooth UI.</p>
              </div>
              <div className="service-card">
                <div className="service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3>Full-Stack Web Apps</h3>
                <p>Scalable React, Next.js, Node.js, and PHP systems backed by PostgreSQL, MySQL, and MongoDB.</p>
              </div>
              <div className="service-card">
                <div className="service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <h3>Data &amp; Machine Learning</h3>
                <p>ETL pipelines, data warehouses, exploratory analysis, and ML prediction models with Python &amp; Pandas.</p>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Technical Arsenal (Skills) */}
        <ScrollReveal>
          <section id="skills" className="section section-compact">
            <p className="section-eyebrow">Capabilities</p>
            <h2>Technical Arsenal</h2>
            <p className="section-lead">
              A comprehensive categorization of technical proficiencies across
              mobile computing, web development, and backend engineering.
            </p>

            <div className="skills-grid">
              <div className="skill-card">
                <h3>Core Strengths</h3>
                <ul>
                  <li>Mobile App Development</li>
                  <li>Full-Stack Web Dev</li>
                  <li>Object-Oriented Programming</li>
                  <li>Version Control (Git)</li>
                  <li>Problem Solving</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Programming Languages</h3>
                <ul>
                  <li>Dart</li>
                  <li>JavaScript / TypeScript</li>
                  <li>Python</li>
                  <li>Java</li>
                  <li>HTML &amp; CSS</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Mobile &amp; Frontend</h3>
                <ul>
                  <li>Flutter</li>
                  <li>React</li>
                  <li>Next.js</li>
                  <li>Tailwind CSS</li>
                  <li>Material Design</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Backend &amp; Databases</h3>
                <ul>
                  <li>Node.js &amp; Express</li>
                  <li>Firebase (Auth, Firestore)</li>
                  <li>MongoDB</li>
                  <li>PostgreSQL</li>
                  <li>REST APIs</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Data &amp; Machine Learning</h3>
                <ul>
                  <li>Pandas &amp; NumPy</li>
                  <li>Exploratory Data Analysis</li>
                  <li>Scikit-Learn &amp; Clustering</li>
                  <li>Flask ML APIs</li>
                  <li>Jupyter Notebook</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Tools &amp; Architecture</h3>
                <ul>
                  <li>Git &amp; GitHub</li>
                  <li>VS Code</li>
                  <li>Postman</li>
                  <li>Figma UI/UX</li>
                  <li>Agile Practices</li>
                </ul>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Projects Section */}
        <ScrollReveal>
          <ProjectsSection />
        </ScrollReveal>

        {/* Journey Section (Vertical Timeline) */}
        <ScrollReveal>
          <section id="journey" className="section section-compact">
            <p className="section-eyebrow">Education &amp; Milestones</p>
            <h2>My Journey</h2>
            <div className="timeline">
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.title} className="timeline-item">
                  <div
                    className={`timeline-dot${item.active ? " is-active" : ""}`}
                    aria-hidden="true"
                  />
                  <div className="journey-card">
                    <div className="journey-header">
                      <span
                        className={`journey-status${item.active ? " is-active" : ""}`}
                      >
                        {item.status}
                      </span>
                      <h3 className="journey-title">{item.title}</h3>
                    </div>
                    <p className="journey-institution">{item.institution}</p>
                    {item.description && (
                      <p className="journey-description">{item.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Contact Section */}
        <ScrollReveal>
          <section id="contact" className="section contact-section">
            <div className="contact-grid">
              {/* Left Column: Text & Cards */}
              <div>
                <p className="section-eyebrow">Get in touch</p>
                <h2 className="contact-heading">
                  Looking for an enthusiastic, skilled software developer?
                </h2>
                <p className="contact-intro">
                  I am always open to discussing software development
                  opportunities, innovative collaborations, project ideas, or
                  networking with professionals in the technology industry. Feel
                  free to connect via LinkedIn, GitHub, or send a direct email
                  inquiry.
                </p>

                <div className="contact-cards">
                  <a
                    href="mailto:sahassahas540@gmail.com"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-wrapper email" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="contact-info-text">
                      <span>Direct Email</span>
                      <strong>sahassahas540@gmail.com</strong>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/94774228936"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-wrapper whatsapp" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="currentColor"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.41zM12.07 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 0 1-1.52-5.27c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.46 9.88-9.94 9.88zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                      </svg>
                    </div>
                    <div className="contact-info-text">
                      <span>WhatsApp</span>
                      <strong>+94 77 422 8936</strong>
                    </div>
                  </a>

                  <a
                    href="https://github.com/sahas-hasaranga"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-wrapper github" aria-hidden="true">
                      <svg
                        height="24"
                        viewBox="0 0 16 16"
                        width="24"
                        fill="currentColor"
                      >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                      </svg>
                    </div>
                    <div className="contact-info-text">
                      <span>GitHub</span>
                      <strong>github.com/sahas-hasaranga</strong>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/sahas-hasaranga-82474a397/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-wrapper linkedin" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <div className="contact-info-text">
                      <span>LinkedIn Profile</span>
                      <strong>linkedin.com/in/sahas-hasaranga-82474a397</strong>
                    </div>
                  </a>

                  <div className="contact-info-card contact-info-static">
                    <div className="contact-icon-wrapper location" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div className="contact-info-text">
                      <span>Location</span>
                      <strong>Geemadura, Vilegoda, Weligama</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div>
                <ContactForm />
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p className="footer-copy">
            © {new Date().getFullYear()} Sahas Hasaranga. All rights reserved.
          </p>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
            <a href="#top" className="footer-top-link">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
