// Categorical pill: a tinted background with dense text of the same hue.
// hue is one of the --anchor-<hue>-low/high pairs in tokens.css.
export default function Label({ hue = 'grey', dot = false, children }) {
  return (
    <span className="ds-label" style={{ background: `var(--anchor-${hue}-low)`, color: `var(--anchor-${hue}-high)` }}>
      {dot && <span className="ds-label-dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
