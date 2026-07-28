function GradCapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function TrendingUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  )
}

function CodeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  )
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-label">
          <span className="mono">01. about</span>
        </div>

        <div className="about-inner">
          <div className="about-text">
            <p>
              I'm a <strong>2026 B.E. ECE graduate</strong> — backend-focused, primarily
              Python, but fluent across JS/TS too. I'm stack-agnostic in the honest sense:
              I pick the right tool for the job rather than defaulting to one framework
              for everything. FastAPI, Django, Node, Next.js — I've shipped with all of them.
            </p>
            <p>
              Where I add real value is in the unglamorous parts of backend work: <strong>debugging
              production issues</strong>, designing systems that hold up under concurrent load,
              building auth flows that don't leak, and keeping CI/CD pipelines stable. I use
              AI dev tools — Claude, Copilot — deliberately to move faster, not as a replacement
              for understanding what I'm shipping.
            </p>
            <p>
              I approach problems with deep analysis first, user-first thinking always.
              That means reading the error, understanding the system boundary, then solving it —
              not trial-and-error driven by Stack Overflow and hope.
            </p>
            <p>
              Next growth area: <strong>data engineering</strong>. SQL internals, pipeline design,
              Airflow — treating it as a natural extension of backend work, not a new career.
            </p>
          </div>

          <div className="about-meta">
            <div className="about-meta-item">
              <div className="about-meta-icon">
                <GradCapIcon />
              </div>
              <div>
                <div className="about-meta-label">Education</div>
                <div className="about-meta-value">B.E. Electronics &amp; Communication</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Dr.Ambedkar Institute of Technology · 2026
                </div>
              </div>
            </div>

            <div className="about-meta-item">
              <div className="about-meta-icon">
                <MapPinIcon />
              </div>
              <div>
                <div className="about-meta-label">Location</div>
                <div className="about-meta-value">Bangalore, India</div>
              </div>
            </div>

            <div className="about-meta-item">
              <div className="about-meta-icon">
                <CodeIcon />
              </div>
              <div>
                <div className="about-meta-label">Current Focus</div>
                <div className="about-meta-value">Python · FastAPI · Django · Node · Next.js</div>
              </div>
            </div>

            <div className="about-meta-item">
              <div className="about-meta-icon">
                <TrendingUpIcon />
              </div>
              <div>
                <div className="about-meta-label">Learning Direction</div>
                <div className="about-meta-value">Data Engineering · SQL Depth · Airflow</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
