import useScrollReveal from '../hooks/useScrollReveal'
import FlagStripe from '../components/FlagStripe'

export default function PeoplePage() {
  const revealRef = useScrollReveal()

  const pioneers = [
    { 
      name: 'Albert Einstein', 
      role: 'Physicist · Nobel 1921', 
      desc: 'Theory of relativity, photoelectric effect, E=mc². One of the greatest minds in scientific history.',
      img: '/scientists/einstein.png',
    },
    { 
      name: 'Johannes Gutenberg', 
      role: 'Inventor · c.1440', 
      desc: 'Invented the printing press with movable type, triggering the Printing Revolution and the Renaissance.',
      img: '/scientists/gutenberg.png',
    },
    { 
      name: 'Karl Benz', 
      role: 'Engineer · 1886', 
      desc: 'Invented the first true automobile powered by an internal combustion engine. Founder of Mercedes-Benz.',
      img: '/scientists/benz.png',
    },
    { 
      name: 'Konrad Zuse', 
      role: 'Computer Pioneer · 1941', 
      desc: 'Built the Z3, the world\'s first functional program-controlled Turing-complete computer.',
      img: '/scientists/zuse.png',
    },
    { 
      name: 'Max Planck', 
      role: 'Physicist · Nobel 1918', 
      desc: 'The father of quantum theory. His work revolutionized our understanding of atomic and subatomic processes.',
      img: '/scientists/planck.png',
    },
    { 
      name: 'Ludwig van Beethoven', 
      role: 'Composer · 1770', 
      desc: 'One of the most influential composers of all time, bridging the Classical and Romantic eras.',
      avatar: '🎵'
    },
  ]

  return (
    <div ref={revealRef}>
      <section className="page-hero">
        <div className="container">
          <div className="reveal">
            <div className="page-hero-label">Visionaries</div>
            <h1>Pioneering <span style={{ color: 'var(--gold)' }}>Minds</span></h1>
            <p>
              Germany has produced a disproportionate number of thinkers who fundamentally changed the direction of human civilization.
            </p>
          </div>
        </div>
      </section>

      <FlagStripe height={4} />

      <main className="section bg-surface">
        <div className="container">
          <div className="v2-grid grid-3">
            {pioneers.map((p, i) => (
              <div key={i} className={`person-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="avatar">
                  {p.img ? <img src={p.img} alt={p.name} /> : p.avatar}
                </div>
                <div className="person-role">{p.role}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
