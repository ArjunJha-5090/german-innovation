import useScrollReveal from '../hooks/useScrollReveal'
import FlagStripe from '../components/FlagStripe'

export default function AutomotivePage() {
  const revealRef = useScrollReveal()

  const events = [
    { year: '1886', title: 'Benz Patent-Motorwagen', desc: 'Karl Benz files patent #37435 for a three-wheeled motor car. The automobile is born.' },
    { year: '1938', title: 'The People\'s Car', desc: 'Creation of the Volkswagen Beetle, which would become the most produced car in history.' },
    { year: '1954', title: '300 SL Gullwing', desc: 'Mercedes-Benz introduces fuel injection and the iconic gullwing doors.' },
    { year: '1972', title: 'BMW M Division', desc: 'The birth of specialized high-performance engineering for road and track.' },
    { year: '2019', title: 'Porsche Taycan', desc: 'Germany enters the luxury high-performance electric era with 800V architecture.' },
    { year: '2024', title: 'Solid State Future', desc: 'Major investments in next-gen battery tech and autonomous driving systems.' },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">Heritage</div>
            <h1>Automotive <span style={{ color: 'var(--gold)' }}>Excellence</span></h1>
            <p>
              138 years of defining how the world moves. From the first internal combustion engine to the future of autonomous electric mobility.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section bg-surface">
        <div className="container">
          <div className="timeline">
            {events.map((e, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" />
                <div className={`timeline-card reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="timeline-year">{e.year}</div>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
