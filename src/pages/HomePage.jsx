import GermanFlagScene from '../components/GermanFlagScene'
import FlagStripe from '../components/FlagStripe'
import useScrollReveal from '../hooks/useScrollReveal'
import CountUp from '../components/CountUp'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function HomePage() {
  const revealRef = useScrollReveal()
  const { lang } = useLanguage()

  const content = {
    en: {
      eyebrow: 'Bundesrepublik Deutschland',
      title: <>Precision. <br />Innovation. <br /><span className="accent">Excellence.</span></>,
      desc: 'The official digital showcase of German engineering heritage — from the first automobile to the frontier of quantum computing.',
      btn1: 'Explore Dashboard ›',
      btn2: 'Our History',
      stats: [
        { num: '1886', label: 'Birth of the Automobile', suffix: '' },
        { num: '100', label: 'Nobel Prizes', suffix: '+' },
        { num: '3', label: 'Global Export Economy', suffix: '#' },
      ],
      sectionLabel: 'Core Strengths',
      sectionTitle: 'Built on Five Centuries of Ingenuity',
      sectionSub: 'Germany\'s legacy of "Vorsprung durch Technik" continues to drive global progress through a unique blend of heritage and future-facing research.',
      pillars: [
        { icon: '🔬', title: 'Technology', desc: 'From the printing press to Industry 4.0. Explore the inventions that reshaped civilization.' },
        { icon: '🚗', title: 'Automotive', desc: '137 years of leadership. Witness the evolution from the first motorcar to tomorrow\'s EVs.' },
        { icon: '🏭', title: 'Engineering', desc: 'The precision systems and robust manufacturing that define quality across every industry.' },
        { icon: '🧬', title: 'Science', desc: 'Einstein, Planck, Heisenberg. Pioneers whose discoveries defined the modern world.' },
        { icon: '🏢', title: 'Global Brands', desc: 'Mercedes, BMW, SAP, Siemens. Icons setting the world standard for quality.' },
        { icon: '📜', title: 'History', desc: 'From the Holy Roman Empire to the green energy leadership of today.' },
      ],
      quote: '"Whatever you can do, or dream you can — begin it. Boldness has genius, power and magic in it."',
      author: '— Johann Wolfgang von Goethe'
    },
    de: {
      eyebrow: 'Bundesrepublik Deutschland',
      title: <>Präzision. <br />Innovation. <br /><span className="accent">Exzellenz.</span></>,
      desc: 'Das offizielle digitale Schaufenster des deutschen Ingenieurerbes — vom ersten Automobil bis zur Quantencomputer-Grenze.',
      btn1: 'Dashboard erkunden ›',
      btn2: 'Unsere Geschichte',
      stats: [
        { num: '1886', label: 'Geburt des Automobils', suffix: '' },
        { num: '100', label: 'Nobelpreise', suffix: '+' },
        { num: '3', label: 'Globale Exportwirtschaft', suffix: '#' },
      ],
      sectionLabel: 'Kernkompetenzen',
      sectionTitle: 'Aufgebaut auf fünf Jahrhunderten Erfindergeist',
      sectionSub: 'Deutschlands Erbe von "Vorsprung durch Technik" treibt den globalen Fortschritt durch eine einzigartige Mischung aus Tradition und zukunftsweisender Forschung weiter voran.',
      pillars: [
        { icon: '🔬', title: 'Technologie', desc: 'Vom Buchdruck bis zur Industrie 4.0. Entdecken Sie die Erfindungen, die die Zivilisation verändert haben.' },
        { icon: '🚗', title: 'Automobil', desc: '137 Jahre Führungsrolle. Erleben Sie die Entwicklung vom ersten Automobil bis zu den E-Fahrzeugen von morgen.' },
        { icon: '🏭', title: 'Ingenieurwesen', desc: 'Die Präzisionssysteme und robuste Fertigung, die Qualität in jeder Branche definieren.' },
        { icon: '🧬', title: 'Wissenschaft', desc: 'Einstein, Planck, Heisenberg. Pioniere, deren Entdeckungen die moderne Welt definiert haben.' },
        { icon: '🏢', title: 'Globale Marken', desc: 'Mercedes, BMW, SAP, Siemens. Ikonen, die den weltweiten Standard für Qualität setzen.' },
        { icon: '📜', title: 'Geschichte', desc: 'Vom Heiligen Römischen Reich bis zur heutigen Führungsrolle bei grüner Energie.' },
      ],
      quote: '"Was immer du tun kannst oder wovon du träumst, fange es an. In der Kühnheit liegt Genie, Kraft und Magie."',
      author: '— Johann Wolfgang von Goethe'
    }
  }

  const t = content[lang]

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
            <div className="hero-eyebrow">{t.eyebrow}</div>
            <h1 className="hero-title">{t.title}</h1>
            <p className="hero-desc">{t.desc}</p>

            <div className="hero-btns">
              <Link to="/dashboard" className="btn-primary">{t.btn1}</Link>
              <Link to="/history" className="btn-outline">{t.btn2}</Link>
            </div>

            <div className="hero-stats">
              {t.stats.map((s, i) => (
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
            <div className="section-label">{t.sectionLabel}</div>
            <h2 className="section-title">{t.sectionTitle}</h2>
            <p className="section-sub">{t.sectionSub}</p>
          </div>

          <div className="v2-grid grid-3">
            {t.pillars.map((p, i) => (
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
            <blockquote>{t.quote}</blockquote>
            <cite>{t.author}</cite>
          </div>
        </div>
      </section>
    </div>
  )
}

