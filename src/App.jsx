
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">Portfolio<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#design">Design</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1>
            I'm <span>Syed Arbaz</span>
            <br />
            Aspiring Software Developer | Data Analytics Enthusiast | Creative Designer
          </h1>

          <p className="hero-description">
            I enjoy building technology projects, exploring data,
            developing web applications and creating meaningful
            visual designs.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work →
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="hero-tags">
            <span>Web Development</span>
            <span>Data Analytics</span>
            <span>Graphic Design</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
          <img
  src="/profile.jpeg"
  alt="Syed Arbaz"
  className="profile-photo"
/>
            <h3>Developer in Progress</h3>
            <p>Learning. Building. Creating.</p>
            <div className="profile-line"></div>
            <span>TECHNOLOGY × CREATIVITY</span>
          </div>
        </div>
      </section>

     
           {/* About Section */}
      <section className="section" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>

        <p className="section-description">
          I am a Bachelor of Computer Applications (BCA) student
          passionate about software development, data analytics,
          and creative design. I enjoy building practical projects,
          exploring new technologies, and turning ideas into useful
          digital solutions. I am currently developing my skills
          through hands-on projects like FinOpsFlow while learning
          and growing as a developer and designer.
        </p>
      </section>
      {/* Education Section */}
      <section className="section" id="education">
        <p className="section-label">MY ACADEMIC BACKGROUND</p>
        <h2>Education</h2>

        <div className="skill-card">
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p>Sarada Vilas College</p>
       <p>Expected Graduation: 2027</p>
        </div>
      </section>
           {/* Skills Section */}
      <section className="section skills-section" id="skills">
        <p className="section-label">MY TECHNICAL EXPERTISE</p>
        <h2>Skills & Technologies</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Frontend Development</h3>
            <p>HTML · CSS · JavaScript · React</p>
            <span>Currently developing my skills</span>
          </div>

          <div className="skill-card">
            <h3>Backend & Data Analytics</h3>
            <p>Python · FastAPI · DuckDB · dbt</p>
            <span>Hands-on project experience</span>
          </div>

          <div className="skill-card">
            <h3>Development Tools</h3>
            <p>Git · GitHub · VS Code</p>
            <span>Used in project development</span>
          </div>

          <div className="skill-card">
            <h3>Graphic Design</h3>
            <p>Canva · Graphic Design · Visual Creativity</p>
            <span>Building creative experience</span>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <p className="section-label">WHAT I'VE BEEN BUILDING</p>
        <h2>Featured Projects</h2>

        <div className="projects-grid">
          <article className="project-card">
            <div className="project-icon">📊</div>
            <p className="project-type">DATA ANALYTICS · WEB DEVELOPMENT</p>
            <h3>FinOpsFlow</h3>
            <p>
             FinOpsFlow is a cloud financial management and analytics
platform designed to help organizations monitor, analyze,
and optimize cloud spending. It includes interactive
dashboards, cost allocation, unit economics, anomaly
detection, CSV billing uploads, and FOCUS data exploration.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>FastAPI</span>
              <span>DuckDB</span>
              <span>dbt</span>
            </div>

            <a
              href="https://github.com/Infotact/FinOpsflow1"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub ↗
            </a>
          </article>

          <article className="project-card upcoming">
            <div className="project-icon">💡</div>
            <p className="project-type">FUTURE PROJECT</p>
            <h3>More Projects Coming</h3>
            <p>
              I'm continuously learning and working on new ideas.
              More development and data projects will be showcased here.
            </p>
            <span className="coming-soon">COMING SOON</span>
          </article>
        </div>
      </section>

     {/* Graphic Design Section */}
<section className="section design-section" id="design">
  <p className="section-label">MY CREATIVE SIDE</p>
  <h2>Graphic Design</h2>

  <p className="section-description">
    I am developing my graphic design skills and exploring
    creative ways to communicate ideas through visuals.
  </p>

  <a
    href="/design-portfolio.pdf"
    target="_blank"
    rel="noreferrer"
    className="primary-btn"
  >
    View My Design Portfolio ↗
  </a>

  <div className="design-grid">

    <div className="design-card">
      <img
        src="/design-preview-1.jpeg"
        alt="Poster and social media design by Syed Arbaz"
        className="design-preview"
      />
      <h3>Posters & Social Media</h3>
      <p>Creative visual content and layouts.</p>
    </div>

    <div className="design-card">
      <img
        src="/design-preview-2.png"
        alt="Branding and identity design by Syed Arbaz"
        className="design-preview"
      />
      <h3>Branding & Identity</h3>
      <p>Exploring colours, typography and brand identity.</p>
    </div>

    <div className="design-card">
      <img
        src="/design-preview-3.png"
        alt="Creative graphic design by Syed Arbaz"
        className="design-preview"
      />
      <h3>Creative Designs</h3>
      <p>Building a collection of original design work.</p>
    </div>

  </div>
</section>
     <section id="resume" className="section">
  <h2>My Resume</h2>
  <p>
    Explore my educational background, technical skills,
    certifications, and project experience.
  </p>

  <a
    href="/Syed_Arbaz_Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="primary-btn"
  >
    View / Download Resume ↗
  </a>
</section>
      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <p className="section-label">LET'S CONNECT</p>
        <h2>Have a project or opportunity?</h2>
        <p>
          I'm interested in learning, collaborating and exploring
          new opportunities.
        </p>
        <a href="mailto:syedarbaz2021@gmail.com" className="primary-btn">
          Get In Touch →
        </a>
        <a
  href="https://github.com/syedarbaz2021-sudo"
  target="_blank"
  rel="noreferrer"
  className="secondary-btn"
>
  Visit My GitHub ↗
</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Syed Arbaz. Built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  )
}

export default App
