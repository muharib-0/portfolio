function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

const OTHER_PROJECTS = [
  {
    id: 'ai-reply',
    title: 'AI Reply Assistant',
    desc: 'Django backend that connects to Gmail via OAuth 2.0 (read, modify, send scopes) and generates context-aware reply drafts using OpenAI GPT-4o-mini. The OAuth flow handles token storage and auto-refresh on expiry — no manual token management. The `generate_ai_reply()` function takes the raw email body, builds a system+user prompt, and returns a polished professional draft. Includes a dashboard module with a web UI for reviewing and sending replies.',
    github: 'https://github.com/muharib-0/Ai_reply_assistant',
    stack: ['Python', 'Django', 'Gmail API', 'OpenAI GPT-4o-mini', 'OAuth 2.0'],
  },
  {
    id: 'finance-dashboard',
    title: 'Company Finance Dashboard API',
    desc: 'Internal finance dashboard backend built with DRF. Three-tier RBAC (Viewer / Analyst / Admin) enforced at the permission class level — not inline checks. Financial records support soft delete (deactivation without data loss), django-filter for date/category/amount filtering, and a dedicated dashboard app that runs all aggregations in the ORM (summaries, category breakdowns, trends) without raw SQL. Containerised with Docker + Compose; ships with a Postman collection and a full endpoint test suite.',
    github: 'https://github.com/muharib-0/company-finance-project',
    stack: ['Python', 'Django', 'DRF', 'JWT', 'PostgreSQL', 'Docker'],
  },
]


function OtherCard({ project }) {
  return (
    <article className="other-card" id={`other-${project.id}`}>
      <div className="other-card-top">
        <h3 className="other-card-title">{project.title}</h3>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="other-card-link"
          aria-label={`View ${project.title} on GitHub`}
        >
          <ExternalLinkIcon />
        </a>
      </div>
      <p className="other-card-desc">{project.desc}</p>
      <div className="tags">
        {project.stack.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </article>
  )
}

export default function OtherWork() {
  return (
    <section id="other" className="section" aria-labelledby="other-heading">
      <div className="container">
        <div className="section-label">
          <span className="mono">04. other work</span>
        </div>

        <div className="other-grid">
          {OTHER_PROJECTS.map(project => (
            <OtherCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
