// Demo cue: the shop is connected to production.
export default function LiveBadge() {
  return (
    <div className="live-badge" role="status" aria-label="Connected to live production">
      <span className="live-dot" aria-hidden="true" />
      Live Production
    </div>
  )
}
