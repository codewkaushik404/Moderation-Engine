import PropTypes from 'prop-types'
import Icon from './Icon'

const Button = ({ label, variant = 'default', icon, onClick, disabled = false, className = '', ...props }) => {
  const base = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold tracking-[0.05em] uppercase transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed'

  const variants = {
    default: 'bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white/70 border border-white/[0.07] hover:border-white/[0.12]',
    danger:  'bg-red-500/8 hover:bg-red-500/15 text-red-400 border border-red-500/20 hover:border-red-500/35',
    success: 'bg-emerald-400/8 hover:bg-emerald-400/15 text-emerald-400 border border-emerald-400/20 hover:border-emerald-400/35',
    primary: 'bg-white text-[#0a0b0e] hover:bg-white/90 border border-white/80 font-bold',
    warning: 'bg-amber-500/8 hover:bg-amber-500/15 text-amber-400 border border-amber-500/20 hover:border-amber-500/35',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.default} ${className}`}
      style={{ fontFamily: "'DM Mono', 'IBM Plex Mono', monospace" }}
      {...props}
    >
      {icon && <Icon name={icon} size={12} />}
      {label}
    </button>
  )
}

Button.propTypes = {
  label: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['default', 'danger', 'success', 'primary', 'warning']),
  icon: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  className: PropTypes.string,
}

export default Button
