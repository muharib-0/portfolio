const SKILL_GROUPS = [
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'Django · DRF', highlight: true },
      { name: 'FastAPI', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'REST API Design', highlight: false },
      { name: 'WebSockets', highlight: false },
      { name: 'JWT / OTP Auth', highlight: false },
      { name: 'RBAC design', highlight: false },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'JavaScript (ES6+)', highlight: false },
      { name: 'HTML / CSS', highlight: false },
    ],
  },
  {
    id: 'data',
    label: 'Data Layer',
    skills: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'Redis', highlight: true },
      { name: 'Celery', highlight: false },
      { name: 'Razorpay / Webhooks', highlight: false },
      { name: 'DB-level locking', highlight: false },
    ],
  },
  {
    id: 'practices',
    label: 'Practices',
    skills: [
      { name: 'CI/CD pipelines', highlight: true },
      { name: 'Debugging production issues', highlight: true },
      { name: 'Git workflows', highlight: true },
      { name: 'Deployment troubleshooting', highlight: false },
      { name: 'Code review', highlight: false },
      { name: 'Linux / CLI', highlight: false },
    ],
  },
  {
    id: 'ai',
    label: 'AI-augmented dev',
    skills: [
      { name: 'Claude (Anthropic)', highlight: true },
      { name: 'GitHub Copilot', highlight: true },
      { name: 'Gemini API', highlight: false },
      { name: 'Prompt engineering', highlight: false },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infra',
    skills: [
      { name: 'AWS Lambda', highlight: true },
      { name: 'AWS S3', highlight: true },
      { name: 'AWS EC2', highlight: true },
      { name: 'API Gateway', highlight: true },
      { name: 'DynamoDB', highlight: false },
      { name: 'GCP (basics)', highlight: false },
      { name: 'Azure (basics)', highlight: false },
      { name: 'Docker', highlight: true },
      { name: 'Vercel', highlight: false },
      { name: 'Netlify', highlight: false },
      { name: 'Render', highlight: false },
    ],
  },
  {
    id: 'learning',
    label: 'Leveling up',
    skills: [
      { name: 'Data Engineering', highlight: true },
      { name: 'SQL internals & tuning', highlight: true },
      { name: 'Apache Airflow', highlight: true },
      { name: 'Pipeline design', highlight: false },
      { name: 'dbt', highlight: false },
    ],
  },
]


export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-label">
          <span className="mono">05. skills</span>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map(group => (
            <div key={group.id} className="skill-group" id={`skills-${group.id}`}>
              <div className="skill-group-label">{group.label}</div>
              <ul className="skill-items" role="list">
                {group.skills.map(skill => (
                  <li key={skill.name} className={`skill-item${skill.highlight ? ' highlight' : ''}`}>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
