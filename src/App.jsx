import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Code2,
  Globe,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  Sparkles,
} from 'lucide-react'
import { NavLink, Route, Routes } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
  { label: 'AI Chat', to: '/ai-chat' },
]

const timeline = [
  {
    years: '2019 — Present',
    role: 'Senior Backend Developer',
    company: 'Tech Innovations Inc.',
    body: 'Architected and scaled microservices for 5M+ daily users. Led monolith-to-event migration with Kubernetes + Kafka, cutting latency by 40%.',
  },
  {
    years: '2015 — 2019',
    role: 'Software Engineer',
    company: 'DataSolutions Corp.',
    body: 'Built core enterprise data-platform features with Node.js + PostgreSQL and improved large query performance by 3x.',
  },
  {
    years: '2013 — 2015',
    role: 'Junior Developer',
    company: 'CodeCrafters Studio',
    body: 'Delivered full-stack client apps with React + Python and partnered closely with design for precise, editorial-grade UX execution.',
  },
]

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: 'easeOut' },
}

function App() {
  return (
    <div className="app">
      <header className="top-nav">
        <div className="shell nav-inner">
          <p className="brand">Naratorn</p>
          <nav className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button className="primary-pill">Hire Me</button>
        </div>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/ai-chat" element={<AiPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <p>© 2026 Software Engineer. Built with Noto Serif & Manrope.</p>
          <div className="socials">
            <Globe size={16} />
            <Code2 size={16} />
            <MessageCircle size={16} />
          </div>
        </div>
      </footer>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <section className="shell hero">
        <p className="backdrop-number">01</p>
        <Motion.div className="hero-copy" {...reveal}>
          <p className="eyebrow">Creative Developer</p>
          <h1>
            WEB DESIGNER & <span>DEVELOPER</span>
          </h1>
          <p>
            Crafting editorial digital experiences with typographic authority,
            asymmetry, and calm high-end structure.
          </p>
          <div className="hero-actions">
            <button className="cta">
              View Portfolio <ArrowRight size={18} />
            </button>
            <button className="ghost">Read Manifesto</button>
          </div>
        </Motion.div>
        <Motion.div className="hero-card" {...reveal}>
          <div className="glow" />
          <div className="hero-art" />
        </Motion.div>
      </section>

      <section className="partners">
        <div className="shell">
          <p className="eyebrow muted">Trusted by industry leaders</p>
          <div className="logo-row">
            <span>ACME CORP</span>
            <span>GLOBEX</span>
            <span>SOYLENT.</span>
            <span>INERODE</span>
          </div>
        </div>
      </section>

      <section className="shell projects">
        <p className="backdrop-number right">02</p>
        <Motion.div className="section-head" {...reveal}>
          <h2>Curated Projects.</h2>
          <p>A selection of premium interface architecture work.</p>
        </Motion.div>
        <div className="bento">
          <article className="tile feature">
            <p>E-COMMERCE</p>
            <h3>The Minimalist Store</h3>
          </article>
          <article className="tile">Aura Branding</article>
          <article className="tile">Fintech App</article>
          <article className="tile copy">
            <h3>Design Philosophy</h3>
            <p>
              I use whitespace as structure, typography as hierarchy, and motion
              as atmosphere.
            </p>
            <button className="text-link">
              Explore Archive <ArrowRight size={16} />
            </button>
          </article>
        </div>
      </section>
    </>
  )
}

function ExperiencePage() {
  return (
    <section className="shell experience">
      <p className="backdrop-number right">EXP</p>
      <Motion.header className="section-head" {...reveal}>
        <p className="eyebrow">Professional Journey</p>
        <h1>
          Experience <span>&</span> Evolution
        </h1>
      </Motion.header>
      <div className="timeline">
        {timeline.map((item) => (
          <Motion.article key={item.years} className="timeline-item" {...reveal}>
            <p className="years">{item.years}</p>
            <div className="timeline-card">
              <h3>{item.role}</h3>
              <p className="company">{item.company}</p>
              <p>{item.body}</p>
            </div>
          </Motion.article>
        ))}
      </div>
    </section>
  )
}

function AiPage() {
  return (
    <section className="shell chat-page">
      <Motion.header className="section-head" {...reveal}>
        <p className="backdrop-number">AI</p>
        <p className="eyebrow">Interactive Resume</p>
        <h1>
          CHAT WITH MY <span>AI TWIN</span>
        </h1>
      </Motion.header>
      <Motion.div className="chat-card" {...reveal}>
        <div className="chat-header">
          <div>
            <Bot size={18} />
            <span>Digital Curator AI</span>
          </div>
          <Sparkles size={16} />
        </div>
        <div className="chat-body">
          <div className="message ai">
            Hello. I can answer questions about architecture, design systems, and
            product execution.
          </div>
          <div className="message user">What is your design philosophy?</div>
          <div className="message ai">
            Monumental serif moments, geometric body copy, tonal layering, and
            calm asymmetry.
          </div>
        </div>
        <div className="chat-input">
          <button aria-label="Attach">
            <Paperclip size={16} />
          </button>
          <input placeholder="Ask about my skills, projects, or experience..." />
          <button aria-label="Send" className="send">
            <Send size={16} />
          </button>
        </div>
      </Motion.div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="shell contact">
      <p className="backdrop-number">03</p>
      <Motion.div className="contact-copy" {...reveal}>
        <p className="eyebrow">Let's Connect</p>
        <h1>Get In Touch.</h1>
        <p>
          Open to premium product builds and elegant technical partnerships.
        </p>
        <a href="mailto:hello@example.com" className="mail-link">
          <Mail size={16} /> hello@example.com
        </a>
      </Motion.div>
      <Motion.form className="contact-form" {...reveal}>
        <label>
          Name
          <input type="text" placeholder="Jane Doe" />
        </label>
        <label>
          Email
          <input type="email" placeholder="jane@example.com" />
        </label>
        <label>
          Message
          <textarea rows="4" placeholder="How can I help you?" />
        </label>
        <button type="button" className="cta">
          Send Message <ArrowRight size={16} />
        </button>
      </Motion.form>
    </section>
  )
}

export default App
