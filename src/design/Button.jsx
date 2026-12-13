// variant: 'contained' is the one primary action (black); 'outlined' is everything else.
// size: 'small' | 'medium'. iconOnly makes a square button for symbols like + and -.
export default function Button({ variant = 'outlined', size = 'medium', iconOnly = false, className = '', ...props }) {
  const cls = ['ds-button', `ds-button-${variant}`, `ds-button-${size}`, iconOnly && 'ds-button-icon', className]
    .filter(Boolean)
    .join(' ')
  return <button type="button" className={cls} {...props} />
}
