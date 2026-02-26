import { motion } from 'framer-motion'
import PropTypes from 'prop-types'

const ConfidenceBar = ({ value, color = '#00e5a0', label = false }) => (
  <div className="flex items-center gap-2">
    <div
      className="flex-1 h-0.5 rounded-full overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.06)' }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="h-full rounded-full"
        style={{
          background: color,
          boxShadow: `0 0 6px ${color}88`,
        }}
      />
    </div>
    <span
      className="text-[10px] text-white/30 w-8 text-right tabular-nums"
      style={{ fontFamily: "'DM Mono', 'IBM Plex Mono', monospace" }}
    >
      {value}%
    </span>
  </div>
)

ConfidenceBar.propTypes = {
  value: PropTypes.number.isRequired,
  color: PropTypes.string,
  label: PropTypes.bool,
}

export default ConfidenceBar
