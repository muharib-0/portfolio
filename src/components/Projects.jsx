function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

const PROJECTS = [
  {
    id: 'crtd',
    badge: 'Production · Internship · Feb–May 2026',
    title: 'CRTD',
    role: 'Backend Lead · Wyreflow Technologies',
    github: 'https://github.com/muharib-0/UNIFIED-ATS-INTEGRATION',
    problem: `Mass hiring at scale has a trust problem before it has a coordination problem. Candidates won't pay to register for a process they can't verify is secure, and companies won't trust a platform that can't prove it enforces role boundaries cleanly. CRTD needed payment-gated subscriptions, role-based access across 9 modules, and high-frequency API traffic — all reliable in production, not just in a demo.`,
    architecture: `Django + DRF API backed by PostgreSQL. Razorpay webhook integration for subscription-gated registration. Redis for session invalidation and high-traffic endpoint caching. JWT + OTP authentication with a custom SessionAwareJWTAuthentication class that enforces instant re-login on role changes without an extra DB hit per request. 4-tier RBAC (SuperAdmin, SubAdmin, Sales, Student) enforced across all 9 modules.`,
    challenge: `Two hard bugs hit in the same week. First: Razorpay webhook signatures were failing verification — traced to a UTF-8 encoding mismatch on the raw payload before HMAC computation. Fixed at the encoding layer, not the validation layer. Second: concurrent webhook events were racing to generate registration numbers, risking duplicates under load. Solved with database-level locking — SELECT FOR UPDATE inside an atomic transaction — guaranteeing 100% unique registration numbers with zero duplicates regardless of concurrency. Owned 85% of the Accounts module and 95% of the Pre-Application workflow end-to-end.`,
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Razorpay', 'JWT', 'RBAC', 'OTP Auth'],
  },
  {
    id: 'trading-bot',
    badge: 'Assignment · Primetrade.ai',
    title: 'Binance Trading Bot',
    role: 'Backend Developer · primetrade.ai assignment',
    github: 'https://github.com/muharib-0/Binance-trade-bot',
    problem: `Algorithmic trading has zero tolerance for ambiguity: a bot that fires a duplicate order or misses a signature verification check doesn't lose marks — it loses money. The assignment required building a bot that could place, track, and manage orders on Binance with airtight request integrity, no race conditions, and error handling designed for real exchange latency — not demo conditions.`,
    architecture: `Python bot with a Django backend exposing order management endpoints. WebSocket connection to Binance market data streams for real-time price signals. Order state tracked in PostgreSQL. HMAC-SHA256 signing on all outbound Binance API calls. The signature verification approach was shaped directly by the encoding-layer lesson from Razorpay webhook work — applied before the payload hits the HMAC function, not after.`,
    challenge: `The core race condition: two asyncio tasks could both read "no open order" and both attempt to place one. Solved with a DB-level advisory lock (SELECT FOR UPDATE NOWAIT) — first task wins, second receives a lock error and aborts cleanly, no duplicate orders. Separately, correctly implementing HMAC signing for the Binance API required understanding why raw payload encoding matters before hashing — the same class of bug that surfaced in the CRTD Razorpay integration, now approached with full context.`,
    stack: ['Python', 'Django', 'Binance API', 'WebSockets', 'asyncio', 'PostgreSQL', 'HMAC-SHA256', 'Celery'],
  },
]


function ProjectCard({ project }) {
  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-header">
        <div>
          <div className="project-badge">{project.badge}</div>
          <h3 className="project-title">{project.title}</h3>
          <span className="project-role mono">{project.role}</span>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link-btn"
          aria-label={`View ${project.title} on GitHub`}
        >
          <ExternalLinkIcon />
        </a>
      </div>

      <div className="project-body">
        <div>
          <div className="project-section-label">Problem</div>
          <p className="project-text">{project.problem}</p>
        </div>
        <div>
          <div className="project-section-label">Architecture</div>
          <p className="project-text">{project.architecture}</p>
        </div>

        <div className="project-challenge">
          <div className="project-section-label">Technical Challenge</div>
          <p className="project-text">{project.challenge}</p>
        </div>
      </div>

      <div className="project-footer">
        <div className="tags">
          {project.stack.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-label">
          <span className="mono">02. flagship projects</span>
        </div>

        <div className="projects-grid">
          {PROJECTS.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
