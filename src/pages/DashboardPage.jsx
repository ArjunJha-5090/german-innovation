import useScrollReveal from '../hooks/useScrollReveal'
import CountUp from '../components/CountUp'
import FlagStripe from '../components/FlagStripe'

export default function DashboardPage() {
  const revealRef = useScrollReveal()

  const metrics = [
    { label: 'GDP Nominal', val: '4.4', suffix: 'T', icon: '💶', color: 'gold' },
    { label: 'Research & Dev', val: '3.1', suffix: '%', icon: '🔬', color: 'red' },
    { label: 'Export Value', val: '1.6', suffix: 'T', icon: '🚢', color: 'gold' },
    { label: 'Uni Ranking', val: '22', suffix: '', icon: '🎓', color: 'red' },
  ]

  const innovationIndices = [
    { label: 'Patent Filings', val: '67', suffix: 'k', trend: '+4%' },
    { label: 'Green Energy', val: '52', suffix: '%', trend: '+12%' },
    { label: 'STEM Workforce', val: '8.4', suffix: 'M', trend: '+2%' },
    { label: 'Startups 2024', val: '3200', suffix: '', trend: '+15%' },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">Analytics</div>
            <h1>Innovation <span style={{ color: 'var(--gold)' }}>Dashboard</span></h1>
            <p>
              Real-time metrics of the German economic engine. Monitoring the performance of Europe's largest economy across technology, energy, and human capital.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Core Metrics</div>
            <h2 className="section-title">Macroeconomic Performance</h2>
          </div>

          <div className="v2-grid grid-4" style={{ marginBottom: '4rem' }}>
            {metrics.map((m, i) => (
              <div key={i} className={`stat-card reveal reveal-delay-${(i % 4) + 1}`}>
                <span className="stat-icon">{m.icon}</span>
                <span className="stat-number">
                  <CountUp end={m.val} />
                  {m.suffix}
                </span>
                <span className="stat-label">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="reveal">
            <div className="section-label">Growth Indicators</div>
            <h2 className="section-title">Future Readiness</h2>
          </div>

          <div className="v2-grid grid-4">
            {innovationIndices.map((m, i) => (
              <div key={i} className={`glass-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3>{m.label}</h3>
                  <span style={{ color: '#00cc00', fontSize: '0.75rem', fontWeight: 800 }}>{m.trend}</span>
                </div>
                <div className="stat-number" style={{ fontSize: '2rem', marginTop: '0.5rem' }}>
                  <CountUp end={m.val} />
                  {m.suffix}
                </div>
                <p style={{ marginTop: '0.5rem' }}>Annualized growth across federal states.</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
