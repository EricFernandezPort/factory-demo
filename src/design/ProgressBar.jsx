// Horizontal progress. percent is 0-100. done switches the fill to the success color.
export default function ProgressBar({ percent, done = false, label, min = 0, max = 100, now }) {
  return (
    <div
      className={`ds-progress${done ? ' ds-progress-done' : ''}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={now ?? percent}
    >
      <div className="ds-progress-fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
