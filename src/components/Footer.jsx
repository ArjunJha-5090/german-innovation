import FlagStripe from './FlagStripe'

export default function Footer() {
  return (
    <footer className="footer" style={{ zIndex: 10 }}>
      <div className="container">
        <div className="footer-logo">GERMAN <span>INNOVATION</span></div>
        <p>Made by Arjun Jha and Shubh Kashyap</p>
        <div style={{ margin: '1.2rem auto', maxWidth: 80 }}>
          <FlagStripe height={4} />
        </div>
        <p>© 2025 German Innovation. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  )
}
