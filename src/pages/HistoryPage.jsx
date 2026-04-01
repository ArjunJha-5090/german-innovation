import useScrollReveal from '../hooks/useScrollReveal'
import FlagStripe from '../components/FlagStripe'

export default function HistoryPage() {
  const revealRef = useScrollReveal()

  const eras = [
    { year: '1440', title: 'Printing Revolution', desc: 'Johannes Gutenberg invents the printing press in Mainz, changing human knowledge sharing forever.' },
    { year: '1770', title: 'Classical Music Zenith', desc: 'Birth of Beethoven and the development of the German musical tradition that defines Western culture.' },
    { year: '1871', title: 'Industrial Unification', desc: 'The unification creating a powerhouse of chemical and mechanical engineering.' },
    { year: '1918', title: 'Quantum Foundations', desc: 'Max Planck and others establish quantum physics, the basis of modern electronics.' },
    { year: '1949', title: 'The Economic Miracle', desc: 'Wirtschaftswunder — the rapid reconstruction and growth into a global industrial leader.' },
    { year: '2024', title: 'Green Transformation', desc: 'Energiewende — leading the shift toward a carbon-neutral industrial future.' },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">Timeline</div>
            <h1>National <span style={{ color: 'var(--gold)' }}>History</span></h1>
            <p>
              A journey through five centuries of cultural, scientific, and industrial evolution. From the Holy Roman Empire to the leading green economy.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section bg-surface">
        <div className="container">
          <div className="timeline">
            {eras.map((e, i) => (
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
