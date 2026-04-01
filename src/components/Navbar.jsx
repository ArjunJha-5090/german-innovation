import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, toggleLang } = useLanguage()

  const navLinks = {
    en: [
      { to: '/',             label: 'Home' },
      { to: '/dashboard',    label: 'Dashboard' },
      { to: '/technologies', label: 'Technologies' },
      { to: '/automotive',   label: 'Automotive' },
      { to: '/brands',       label: 'Brands' },
      { to: '/people',       label: 'Pioneers' },
      { to: '/history',      label: 'History' },
    ],
    de: [
      { to: '/',             label: 'Start' },
      { to: '/dashboard',    label: 'Dashboard' },
      { to: '/technologies', label: 'Technologien' },
      { to: '/automotive',   label: 'Automobil' },
      { to: '/brands',       label: 'Marken' },
      { to: '/people',       label: 'Pioniere' },
      { to: '/history',      label: 'Geschichte' },
    ]
  }

  const currentLinks = navLinks[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="nav-logo">GERMAN <span>INNOVATION</span></Link>

        <ul className="nav-links">
          {currentLinks.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <button 
              onClick={toggleLang}
              style={{
                background: 'rgba(255,255,255,0.1)', border: '1px solid var(--gold)', color: 'var(--text)',
                padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', marginLeft: '1rem',
                fontWeight: 600, fontSize: '0.8rem', transition: 'all 0.3s'
              }}
            >
              {lang === 'en' ? 'DE' : 'EN'}
            </button>
          </li>
        </ul>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {currentLinks.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <button 
          onClick={() => { toggleLang(); setMenuOpen(false); }}
          style={{
            background: 'var(--gold)', border: 'none', color: '#000',
            padding: '0.8rem', borderRadius: '4px', cursor: 'pointer',
            fontWeight: 700, fontSize: '1rem', marginTop: '1rem', width: '100%'
          }}
        >
          Switch to {lang === 'en' ? 'German' : 'English'}
        </button>
      </div>
    </>
  )
}

