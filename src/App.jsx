import { links } from './links'
import { aboutParagraphs, achievements, experience, projects, skills } from './content'

const socials = [
  { label: 'GitHub', href: links.github, emoji: '⌘' },
  { label: 'LinkedIn', href: links.linkedin, emoji: 'in' },
  { label: 'LeetCode', href: links.leetcode, emoji: '</>' },
  { label: 'Codeforces', href: links.codeforces, emoji: 'CF' },
]

function App() {
  const handleContactSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim() || 'Anonymous'
    const email = formData.get('email')?.toString().trim() || 'not provided'
    const message = formData.get('message')?.toString().trim() || 'No message provided'

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    window.location.href = `mailto:vineet.tiwari2505@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="topbar-brand">VT</div>
        <nav className="topbar-nav" aria-label="Section navigation">
          <a href="#hero">About</a>
          <a href="#achievements">Achievements</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="portfolio">
        <section className="hero" id="hero">
          <div className="hero-card profile-card">
            <div className="hero-art" />
            <div className="avatar-wrap">
              <div className="avatar-ring">
                <img
                  className="avatar"
                  src="/profile_image.png"
                  alt="Portrait of Vineet Tiwari"
                />
              </div>
            </div>

            <div className="profile-copy">
              <p className="eyebrow">Software Engineer | Competitive Programmer</p>
              <h1>Vineet Tiwari</h1>
              <p className="subtitle">Final-year B.Tech student at IIIT Sri City</p>
              <p className="location">Chennai, IN</p>
            </div>

            <div className="social-row" aria-label="Quick links">
              {socials.map((social) => (
                <a key={social.label} className="social-pill" href={social.href}>
                  <span>{social.emoji}</span>
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            <div className="hero-actions">
              <a className="primary-btn" href="#contact">
                Contact Me
              </a>
              <a className="secondary-btn" href="#projects">
                View Projects
              </a>
              <a className="ghost-btn" href={links.resume} download="Vineet_Tiwari_Resume.pdf">
                Download Resume
              </a>
            </div>
          </div>

          <div className="hero-card about-card">
            <div className="section-heading">
              <span className="section-dot" />
              <h2>About Me</h2>
            </div>
            {aboutParagraphs.map((paragraph) => (
              <p className="about-text" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="grid-section" id="achievements">
          <div className="section-heading">
            <span className="section-dot" />
            <h2>Achievements</h2>
          </div>
          <div className="achievement-grid">
            {achievements.map((item) => (
              <article className="glass-panel achievement-card" key={item.title}>
                <p>{item.title}</p>
                <strong>{item.stat}</strong>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="achievement-glow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="grid-section" id="skills">
          <div className="section-heading">
            <span className="section-dot" />
            <h2>Skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="glass-panel skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid-section" id="experience">
          <div className="section-heading">
            <span className="section-dot" />
            <h2>Experience</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="glass-panel timeline-card" key={item.role}>
                <div className="timeline-top">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>
                  <span>{item.period}</span>
                </div>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid-section" id="projects">
          <div className="section-heading">
            <span className="section-dot" />
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="glass-panel project-card" key={project.name}>
                <p className="project-kicker">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="skill-tags compact">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid-section contact-section" id="contact">
          <div className="section-heading">
            <span className="section-dot" />
            <h2>Contact Me</h2>
          </div>
          <div className="contact-grid">
            <form className="glass-panel contact-form" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>
                  Name
                  <input name="name" type="text" placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" placeholder="you@example.com" />
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or opportunity"
                />
              </label>
              <button type="submit">Send Message</button>
            </form>

            <div className="glass-panel contact-card">
              <h3>Reach out directly</h3>
              <p>
                Email: <a href="mailto:vineet.tiwari2505@gmail.com">vineet.tiwari2505@gmail.com</a>
              </p>
              <p>Phone:+91 8849218912</p>
              <p>Location: Chennai, INDIA</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
