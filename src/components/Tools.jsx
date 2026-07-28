function CloudIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  )
}

function ActivityIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

const TOOLS = [
  {
    id: 'unified-ats',
    icon: <CloudIcon />,
    name: 'Unified ATS Integration',
    status: 'active',
    statusLabel: 'Shipped',
    github: 'https://github.com/muharib-0/UNIFIED-ATS-INTEGRATION',
    desc: `A serverless ATS (Applicant Tracking System) integration layer built on AWS. API Gateway handles inbound HTTP traffic and routes it to Lambda functions that process applicant events — no always-on server, zero idle cost. Applicant data and event logs stored in DynamoDB for fast, schema-flexible reads. S3 used for document storage (resumes, attachments). The design goal was a backend that scales to zero and back without any ops overhead — you pay only for what runs.`,
    stack: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'Python', 'Serverless'],
  },
  {
    id: 'mediflow',
    icon: <ActivityIcon />,
    name: 'Mediflow',
    status: 'active',
    statusLabel: 'Shipped',
    github: 'https://github.com/muharib-0/Mediflow',
    desc: `Full-stack hospital management system with automated patient-doctor scheduling. Django backend manages appointment logic, patient records, and department routing. AWS Lambda functions handle scheduled tasks — appointment reminders, slot availability recalculation, and report generation — without blocking the main request cycle. PostgreSQL for relational data, with careful use of select_related and prefetch_related to avoid N+1 on heavily nested queries (patient → doctor → department → schedule).`,
    stack: ['Django', 'PostgreSQL', 'AWS Lambda', 'Python', 'HTML/CSS'],
  },
]

function ToolCard({ tool }) {
  return (
    <article className="tool-card" id={`tool-${tool.id}`}>
      <div className="tool-icon" aria-hidden="true">{tool.icon}</div>
      <h3 className="tool-name">{tool.name}</h3>
      <p className="tool-desc">{tool.desc}</p>

      <div className="tool-meta">
        <span className="tool-status">
          <span className={`tool-status-dot ${tool.status}`} aria-hidden="true" />
          {tool.statusLabel}
        </span>
        <div className="tags" style={{ marginTop: 0 }}>
          {tool.stack.map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <a
          href={tool.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
          style={{ paddingLeft: 0, fontSize: 'var(--text-xs)' }}
          aria-label={`View ${tool.name} on GitHub`}
        >
          View on GitHub <ExternalLinkIcon />
        </a>
      </div>
    </article>
  )
}

export default function Tools() {
  return (
    <section id="tools" className="section" aria-labelledby="tools-heading">
      <div className="container">
        <div className="section-label">
          <span className="mono">03. more projects</span>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)', maxWidth: '580px' }}>
          Projects that go beyond pure Django/DRF — serverless architecture, AWS infrastructure, full-stack systems.
        </p>

        <div className="tools-grid">
          {TOOLS.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}
