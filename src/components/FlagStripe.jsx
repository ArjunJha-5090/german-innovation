export default function FlagStripe({ height = 4 }) {
  return (
    <div className="flag-stripe" style={{ height }}>
      <span className="s-black" />
      <span className="s-red" />
      <span className="s-gold" />
    </div>
  )
}
