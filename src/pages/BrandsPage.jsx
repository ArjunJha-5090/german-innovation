import useScrollReveal from '../hooks/useScrollReveal'
import FlagStripe from '../components/FlagStripe'

const BMWLogo = () => (
  <div style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid #fff', position: 'relative', overflow: 'hidden', background: '#000', margin: '0 auto' }}>
    <div style={{ position: 'absolute', top: '15%', left: '15%', right: '15%', bottom: '15%', borderRadius: '50%', border: '2px solid #fff', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr' }}>
      <div style={{ background: '#0066b2' }}></div><div style={{ background: '#fff' }}></div>
      <div style={{ background: '#fff' }}></div><div style={{ background: '#0066b2' }}></div>
    </div>
  </div>
)

const VWLogo = () => (
  <div style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid #fff', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#001e50', margin: '0 auto' }}>
    <svg viewBox="0 0 100 100" width="45" height="45" fill="none" stroke="#fff" strokeWidth="4">
      <path d="M10 20 L30 90 L50 50 L70 90 L90 20 M25 50 L50 90 L75 50" />
    </svg>
  </div>
)

const SiemensLogo = () => (
  <div style={{ color: '#009999', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '1px', fontFamily: 'Arial, sans-serif' }}>
    SIEMENS
  </div>
)

const SAPLogo = () => (
  <div style={{ background: '#008fd3', color: '#fff', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '1.4rem', fontWeight: 900, fontFamily: 'Arial, sans-serif', letterSpacing: '1px' }}>
    SAP
  </div>
)

const BayerLogo = () => (
  <div style={{ width: 60, height: 60, borderRadius: '50%', border: '4px solid #00adef', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', color: '#00adef', fontWeight: 800, fontSize: '0.6rem', fontFamily: 'Arial, sans-serif', margin: '0 auto' }}>
    <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: '1' }}>
      <span>B</span><span>A</span><span>Y</span><span>E</span><span>R</span>
    </div>
    <div style={{ position: 'absolute', display: 'flex', gap: '0.2rem' }}>
      <span>B</span><span>A</span><span style={{color:'transparent'}}>Y</span><span>E</span><span>R</span>
    </div>
  </div>
)


export default function BrandsPage() {
  const revealRef = useScrollReveal()

  const brands = [
    { name: 'Mercedes-Benz', founded: '1926', icon: <img src="/brands/mercedes.png" alt="Mercedes" style={{width: 60, height: 60, borderRadius: '50%', objectFit: 'cover'}} />, desc: 'The definition of automotive luxury and precision engineering for over a century.' },
    { name: 'BMW Group', founded: '1916', icon: <BMWLogo />, desc: 'The ultimate driving machine. Leaders in sports performance and luxury mobility.' },
    { name: 'Volkswagen AG', founded: '1937', icon: <VWLogo />, desc: 'The world\'s largest automotive group, spanning brands from Audi to Porsche.' },
    { name: 'Siemens AG', founded: '1847', icon: <SiemensLogo />, desc: 'The backbone of global infrastructure, from energy grids to medical imaging.' },
    { name: 'SAP SE', founded: '1972', icon: <SAPLogo />, desc: 'Global leader in enterprise software, managing the world\'s business data.' },
    { name: 'Bayer AG', founded: '1863', icon: <BayerLogo />, desc: 'Innovation in life sciences, from pharmaceuticals to advanced crop science.' },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">Global Leaders</div>
            <h1>German <span style={{ color: 'var(--gold)' }}>Industry</span></h1>
            <p>
              The "Made in Germany" mark represents a global gold standard for reliability, durability, and technical superiority.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section">
        <div className="container">
          <div className="v2-grid grid-3">
            {brands.map((b, i) => (
              <div key={i} className={`brand-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="brand-founded">Founded {b.founded}</div>
                <div className="brand-logo-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80px', marginBottom: '1rem' }}>{b.icon}</div>
                <h3>{b.name}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
