import PropTypes from 'prop-types'

const Badge = ({ label, variant = 'default', className = '' }) => {
  const variants = {
    default:  'bg-white/[0.05] text-white/45 border border-white/[0.07]',
    danger:   'bg-red-500/10 text-red-400 border border-red-500/20',
    warning:  'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    success:  'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20',
    info:     'bg-sky-500/10 text-sky-400 border border-sky-500/20',
    critical: 'bg-red-500/15 text-red-300 border border-red-400/25',
    purple:   'bg-violet-500/10 text-violet-400 border border-violet-500/20',
    gray:     'bg-white/[0.03] text-white/30 border border-white/[0.06]',
    live:     'bg-transparent text-[#00e5a0] border border-[#00e5a0]/30',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold tracking-wide ${variants[variant] || variants.default} ${className}`}
    >
      {label}
    </span>
  )
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(Object.keys({ default: 1, danger: 1, warning: 1, success: 1, info: 1, critical: 1, purple: 1, gray: 1 })),
  className: PropTypes.string,
}

export default Badge
