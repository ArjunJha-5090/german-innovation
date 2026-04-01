import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import FlagStripe from '../components/FlagStripe'

export default function TechnologiesPage() {
  const revealRef = useScrollReveal()
  const [selectedTech, setSelectedTech] = useState(null)

  const techs = [
    { id: 1, icon: '🤖', title: 'Industry 4.0', desc: 'The digitalization of manufacturing. Smart factories, IoT, and high-precision robotics.', detail: 'German engineering is leading the fourth industrial revolution (Industrie 4.0). By integrating cyber-physical systems, cloud computing, and IoT into manufacturing technologies, German factories are achieving unprecedented levels of automation and data exchange.' },
    { id: 2, icon: '🔬', title: 'Quantum Computing', desc: 'Leading the European effort in quantum hardware and algorithmic research.', detail: 'With massive federal investments, Germany is establishing itself as a global hub for quantum technologies. Research institutes like Max Planck and Fraunhofer are making breakthroughs in trapped-ion and superconducting qubit systems.' },
    { id: 3, icon: '🔋', title: 'Green Hydrogen', desc: 'Decarbonizing heavy industry through hydrogen electrolysis and fuel cells.', detail: 'The National Hydrogen Strategy aims to make Germany the global supplier of green hydrogen technology. This is key to decarbonizing steel production, chemical industries, and heavy-duty transport.' },
    { id: 4, icon: '🧬', title: 'Biotechnology', desc: 'From the mRNA revolution to advanced genetic engineering and therapeutics.', detail: 'German biotech firms have demonstrated global leadership, most recently with the rapid development of mRNA vaccines. The sector continues to innovate in personalized medicine and synthetic biology.' },
    { id: 5, icon: '🪐', title: 'Aerospace', desc: 'Precision engineering for global satellite systems and space exploration modules.', detail: 'German aerospace engineering provides critical components for the European Space Agency and global commercial spaceflight, specializing in precision optics, satellite navigation, and robust propulsion systems.' },
    { id: 6, icon: '🦾', title: 'Artificial Intelligence', desc: 'Focusing on ethical, industrial, and explainable AI for engineering.', detail: 'Germany\'s approach to AI focuses heavily on B2B applications, robotics, and embedding intelligent systems into physical engineering, ensuring explainability, data privacy, and ethical standards.' },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">The Future</div>
            <h1>Core <span style={{ color: 'var(--gold)' }}>Technologies</span></h1>
            <p>
              Defining the next century of engineering. Our focus areas span from the smallest quantum particles to the largest orbital systems.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section">
        <div className="container">
          <div className="v2-grid grid-3">
            {techs.map((t, i) => (
              <div key={t.id} className={`glass-card reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="card-icon">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <div style={{ marginTop: '1.5rem' }}>
                  <button 
                    className="btn-outline" 
                    onClick={() => setSelectedTech(t)}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* MODAL */}
      {selectedTech && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(10px)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '2rem'
          }}
          onClick={() => setSelectedTech(null)}
        >
          <div 
            style={{
              background: 'var(--surface)', border: '1px solid var(--gold)',
              borderRadius: '16px', padding: '3rem', maxWidth: '600px',
              position: 'relative'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedTech(null)}
              style={{
                position: 'absolute', top: '1rem', right: '1.5rem',
                background: 'transparent', border: 'none', color: 'var(--text)',
                fontSize: '2rem', cursor: 'pointer'
              }}
            >
              &times;
            </button>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>{selectedTech.icon}</span>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{selectedTech.title}</h2>
            <p style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontWeight: 600 }}>{selectedTech.desc}</p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{selectedTech.detail}</p>
          </div>
        </div>
      )}
    </div>
  )
}
