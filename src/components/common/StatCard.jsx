import { motion } from 'framer-motion'
import PropTypes from 'prop-types'
import Icon from './Icon'

const StatCard = ({ label, value, delta, icon, color = '#6366F1', subtext }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -2 }}
    className="bg-[#141924] border border-slate-800/60 rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5" style={{ background: color, filter: 'blur(24px)' }} />
    <div className="flex items-center justify-between">
      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${color}22` }}>
        <span style={{ color }}>
          <Icon name={icon} size={15} />
        </span>
      </div>
    </div>
    <div className="flex items-end gap-3">
      <span className="text-3xl font-bold text-slate-100 tracking-tight">{value}</span>
      {delta && (
        <span className={`text-xs font-medium mb-1 ${delta.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
          {delta}
        </span>
      )}
    </div>
    {subtext && <span className="text-xs text-slate-600">{subtext}</span>}
  </motion.div>
)

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  delta: PropTypes.string,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string,
  subtext: PropTypes.string,
}

export default StatCard
