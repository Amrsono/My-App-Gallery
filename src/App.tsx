import { useEffect, useMemo, useState } from 'react';
import './App.css';
import AppCard, { type RepoData } from './components/AppCard';
import Background3D from './components/Background3D';
import Footer from './components/Footer';
import TribalRibbons from './components/TribalRibbons';
import BackToTop from './components/BackToTop';

const SERVICES = [
  {
    icon: '🧬',
    title: 'AI & Automation Systems',
    description: 'Autonomous agents, RAG knowledge bases, voice-note AI, and intelligent workflows engineered for real-world ROI.',
  },
  {
    icon: '⚡',
    title: 'Full-Stack Web & Mobile',
    description: 'Production-grade React, Next.js, Node, FastAPI, Flutter, and Tauri apps built for speed and scale.',
  },
  {
    icon: '🚀',
    title: 'SaaS & Venture Building',
    description: 'End-to-end multi-tenant SaaS platforms, marketplaces, and billing systems taken from idea to launch.',
  },
  {
    icon: '🛡️',
    title: 'Cloud, DevOps & Security',
    description: 'Containerized Docker deployments, CI/CD pipelines, role-based access control, and resilient cloud architecture.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01 / DISCOVER',
    title: 'Strategy & Scoping',
    description: 'We align on business goals, user flows, monetization, and technical architecture before writing a line of code.',
  },
  {
    step: '02 / ARCHITECT',
    title: 'System Design',
    description: 'Modular APIs, clean database schemas, and scalable UI systems built to evolve with zero legacy drag.',
  },
  {
    step: '03 / BUILD & TEST',
    title: 'Agile Engineering',
    description: 'Rapid sprints with automated testing, CI/CD verification, and transparent progress demos.',
  },
  {
    step: '04 / LAUNCH & SCALE',
    title: 'Deploy & Grow',
    description: 'Cloud deployment, monitoring, performance tuning, and ongoing iteration for lasting commercial impact.',
  },
];

function App() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const fetchRepos = (force = false) => {
    if (force) setSyncing(true);
    setErrorState(null);
    fetch(`/api/github/repos${force ? '?force=true' : ''}`)
      .then(async (res) => {
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          if (res.status === 403 || errData.error === 'RATE_LIMIT_EXCEEDED') {
            setErrorState('RATE_LIMIT_EXCEEDED');
          }
          throw new Error('Failed to fetch');
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
        setLoading(false);
        setSyncing(false);
      })
      .catch((err) => {
        console.error('Failed to fetch repos', err);
        setLoading(false);
        setSyncing(false);
      });
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const topLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((repo) => {
      const primary = repo.languages[0];
      if (primary && primary !== 'Unknown') {
        counts.set(primary, (counts.get(primary) || 0) + 1);
      }
    });
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);
    return ['All', ...sorted];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (activeFilter === 'All') return repos;
    return repos.filter((repo) => repo.languages.includes(activeFilter));
  }, [repos, activeFilter]);

  return (
    <div className="site-shell">
      <Background3D />
      <TribalRibbons />
      <div className="bg-mesh">
        <div className="bg-orb-3" />
      </div>

      {/* Sticky Glass Navigation */}
      <nav className="navbar">
        <div className="navbar-inner">
          <a href="#top" className="brand-link">
            <span className="brand-logo-wrap">
              <img src="/logo.jpg" alt="Out of the box Solutions" className="brand-logo" />
            </span>
            <span className="brand-name">Out of the box Solutions</span>
          </a>

          <div className="nav-links">
            <a href="#mission" className="nav-link">Mission</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#process" className="nav-link">Process</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          <a href="#contact" className="nav-cta gradient-modern neon-glow-purple hover-lift">
            Start a Project
          </a>
        </div>
      </nav>

      <main id="top" className="app-container">
        {/* Hero Section */}
        <header className="hero">
          <div className="hero-split">
            <div className="hero-logo-stage" aria-hidden="true">
              <div className="hero-logo-ring" />
              <div className="hero-logo-ring hero-logo-ring-2" />
              <div className="hero-logo-3d">
                <img src="/logo.jpg" alt="Out of the box Solutions" className="hero-logo-img" />
              </div>
            </div>

            <div className="hero-content">
              <div className="hero-badge glass">
                <span className="hero-dot" />
                AI-Native Software House & Venture Studio
              </div>
              <h1 className="hero-title text-gradient">
                We Engineer Digital Solutions That Scale.
              </h1>
              <p className="hero-subtitle">
                Out of the box Solutions designs, builds, and launches high-margin software products — from AI automation engines and SaaS platforms to modern marketplaces and enterprise web applications.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn-primary gradient-modern neon-glow-purple hover-lift">
                  Explore Live Portfolio
                </a>
                <a href="#contact" className="btn-secondary glass neon-glow-blue hover-lift">
                  Contact Our Team
                </a>
              </div>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-card glass hover-lift">
              <div className="stat-value">{repos.length > 0 ? `${repos.length}+` : '13+'}</div>
              <div className="stat-label">Built Software Ventures</div>
            </div>
            <div className="stat-card glass hover-lift">
              <div className="stat-value">4</div>
              <div className="stat-label">Core Industry Verticals</div>
            </div>
            <div className="stat-card glass hover-lift">
              <div className="stat-value">90%+</div>
              <div className="stat-label">Cloud-Native Efficiency</div>
            </div>
            <div className="stat-card glass hover-lift">
              <div className="stat-value">24/7</div>
              <div className="stat-label">AI-First Engineering DNA</div>
            </div>
          </div>
        </header>

        {/* Mission & Vision (Reserved Section) */}
        <section id="mission" className="section">
          <div className="section-header centered">
            <span className="section-kicker">Who We Are</span>
            <h2 className="section-title">Mission & Vision</h2>
            <p className="section-subtitle">
              We take ideas and transform them to reality
            </p>
          </div>
          <div className="two-col-grid">
            <article className="info-card holo-card glass-strong hover-lift">
              <div className="card-accent-bar" />
              <div className="holo-header">
                <span className="holo-icon">✦</span>
                <span className="holo-tag">CORE PURPOSE</span>
              </div>
              <h3>Our Mission</h3>
              <p>
                Empowering ambitious founders and enterprises with intelligent, production-ready software that transforms complex workflows into fast, scalable, and profitable digital products.
              </p>
            </article>
            <article className="info-card holo-card glass-strong hover-lift">
              <div className="card-accent-bar" />
              <div className="holo-header">
                <span className="holo-icon">◈</span>
                <span className="holo-tag">FUTURE HORIZON</span>
              </div>
              <h3>Our Vision</h3>
              <p>
                To become a leading AI-native software house recognized for turning bold concepts into resilient digital ecosystems across global markets.
              </p>
            </article>
          </div>
        </section>

        {/* Services / Capabilities */}
        <section id="services" className="section">
          <div className="section-header">
            <span className="section-kicker">Capabilities</span>
            <h2 className="section-title">What We Build</h2>
            <p className="section-subtitle">
              Full-lifecycle software engineering tailored for startups, agencies, and enterprise teams.
            </p>
          </div>
          <div className="four-col-grid">
            {SERVICES.map((service) => (
              <article key={service.title} className="service-card glass-strong hover-lift">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <div className="go-tool-callout holo-card glass-strong hover-lift">
            <div className="card-accent-bar" />
            <p className="go-tool-text">
              How we do it? .. we have our own{' '}
              <a
                href="https://go-gray-phi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="go-tool-link"
              >
                Go Tool
              </a>
            </p>
          </div>
        </section>

        {/* Live GitHub Projects Portfolio */}
        <section id="projects" className="section">
          <div className="section-header">
            <span className="section-kicker">Portfolio</span>
            <h2 className="section-title">Featured Projects & Proposals</h2>
          </div>

          <div className="projects-toolbar">
            <div className="filter-pills">
              {topLanguages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={`filter-pill ${activeFilter === lang ? 'active' : ''}`}
                  onClick={() => setActiveFilter(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
            <button
              className={`sync-btn hover-lift ${syncing ? 'syncing' : ''}`}
              onClick={() => fetchRepos(true)}
              disabled={syncing}
            >
              {syncing ? '↻ SYNCING...' : '↻ SYNC REPOS'}
            </button>
          </div>

          {loading ? (
            <div className="gallery-grid">
              {[1, 2, 3, 4, 5, 6].map((skeleton) => (
                <div
                  key={skeleton}
                  className="glass-strong"
                  style={{ height: '300px', borderRadius: '1.5rem', animation: 'pulse 1.5s infinite' }}
                />
              ))}
            </div>
          ) : errorState === 'RATE_LIMIT_EXCEEDED' ? (
            <div
              className="glass-strong"
              style={{
                padding: '3rem',
                textAlign: 'center',
                borderRadius: '1.5rem',
                border: '1px solid var(--solar-yellow)',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚠️</div>
              <h3 style={{ color: 'var(--solar-yellow)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>
                GitHub API Rate Limit Exceeded
              </h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.6 }}>
                Unauthenticated GitHub API requests reached the hourly limit. Add a `GITHUB_TOKEN` to your environment and restart the server to resume live syncing.
              </p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredRepos.length > 0 ? (
                filteredRepos.map((app) => <AppCard key={app.id} app={app} />)
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>No repositories match the selected filter.</p>
              )}
            </div>
          )}
        </section>

        {/* How We Build / Process */}
        <section id="process" className="section">
          <div className="section-header centered">
            <span className="section-kicker">Workflow</span>
            <h2 className="section-title">How We Deliver</h2>
            <p className="section-subtitle">
              A proven four-stage engineering process built for speed, transparency, and production reliability.
            </p>
          </div>
          <div className="four-col-grid">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="service-card glass hover-lift">
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Us (Reserved Section) */}
        <section id="contact" className="section">
          <div className="section-header">
            <span className="section-kicker">Get In Touch</span>
            <h2 className="section-title">Contact Out of the box Solutions</h2>
            <p className="section-subtitle">
              Ready to build your next product or partner on a venture? This section is reserved and ready for your live email/CRM integration.
            </p>
          </div>
          <div className="contact-grid">
            <div className="info-card holo-card glass-strong">
              <div className="card-accent-bar" />
              <div className="holo-header">
                <span className="status-dot" />
                <span className="holo-tag">ONLINE • READY TO BUILD</span>
              </div>
              <h3>Let&apos;s Build Together</h3>
              <p>Replace these placeholders with your official company channels whenever you&apos;re ready.</p>
              <div className="contact-list">
                <div className="contact-item">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">hello@outoftheboxsolutions.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">Cairo, Egypt • Serving Global Clients</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Response Time</span>
                  <span className="contact-value">Within 24 Hours</span>
                </div>
              </div>
            </div>

            <form
              className="info-card glass-strong contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                setContactSubmitted(true);
              }}
            >
              <input className="form-input" type="text" placeholder="Your Name" required />
              <input className="form-input" type="email" placeholder="Work Email" required />
              <input className="form-input" type="text" placeholder="Project / Venture Name" />
              <textarea className="form-input" rows={4} placeholder="Tell us about what you want to build..." required />
              <button type="submit" className="btn-primary gradient-modern neon-glow-purple hover-lift" style={{ justifyContent: 'center' }}>
                {contactSubmitted ? 'Message Received (Demo Mode)' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
