import GermanFlagScene from '../components/GermanFlagScene'
import FlagStripe from '../components/FlagStripe'
import useScrollReveal from '../hooks/useScrollReveal'
import CountUp from '../components/CountUp'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const revealRef = useScrollReveal()

  const stats = [
    { num: '1886', label: 'Birth of the Automobile', suffix: '' },
    { num: '100', label: 'Nobel Prizes', suffix: '+' },
    { num: '3', label: 'Global Export Economy', suffix: '#' },
  ]

  const pillars = [
    { icon: '🔬', title: 'Technology', desc: 'From the printing press to Industry 4.0. Explore the inventions that reshaped civilization.' },
    { icon: '🚗', title: 'Automotive', desc: '137 years of leadership. Witness the evolution from the first motorcar to tomorrow\'s EVs.' },
    { icon: '🏭', title: 'Engineering', desc: 'The precision systems and robust manufacturing that define quality across every industry.' },
    { icon: '🧬', title: 'Science', desc: 'Einstein, Planck, Heisenberg. Pioneers whose discoveries defined the modern world.' },
    { icon: '🏢', title: 'Global Brands', desc: 'Mercedes, BMW, SAP, Siemens. Icons setting the world standard for quality.' },
    { icon: '📜', title: 'History', desc: 'From the Holy Roman Empire to the green energy leadership of today.' },
  ]

  return (
    <div ref={revealRef}>
      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="hero-canvas">
          <GermanFlagScene />
        </div>
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="reveal">
            <div className="hero-eyebrow">Bundesrepublik Deutschland</div>
            <h1 className="hero-title">
              Precision. <br />
              Innovation. <br />
              <span className="accent">Excellence.</span>
            </h1>
            <p className="hero-desc">
              The official digital showcase of German engineering heritage — from the
              first automobile to the frontier of quantum computing.
            </p>

            <div className="hero-btns">
              <Link to="/dashboard" className="btn-primary">Explore Dashboard ›</Link>
              <Link to="/history" className="btn-outline">Our History</Link>
            </div>

            <div className="hero-stats">
              {stats.map((s, i) => (
                <div key={i} className={`reveal reveal-delay-${i + 1}`}>
                  <span className="hero-stat-num">
                    {s.suffix === '#' ? '#' : ''}
                    <CountUp end={s.num} />
                    {s.suffix === '+' ? '+' : ''}
                  </span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FlagStripe height={6} />

      {/* ─── PILLARS ─── */}
      <section className="section bg-surface">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Core Strengths</div>
            <h2 className="section-title">Built on Five Centuries of Ingenuity</h2>
            <p className="section-sub">
              Germany's legacy of "Vorsprung durch Technik" continues to drive global progress through a unique blend of heritage and future-facing research.
            </p>
          </div>

          <div className="v2-grid grid-3">
            {pillars.map((p, i) => (
              <div key={i} className={`glass-card reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="card-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── QUOTE ─── */}
      <section className="section section-sm">
        <div className="container">
          <div className="quote-block reveal">
            <blockquote>
              "Whatever you can do, or dream you can — begin it. Boldness has genius, power and magic in it."
            </blockquote>
            <cite>— Johann Wolfgang von Goethe</cite>
          </div>
        </div>
      </section>
    </div>
  )
}
