import PropTypes from 'prop-types'
import Badge from './Badge'

const SectionHeader = ({ title, count, actions }) => (
  <div className="flex items-center justify-between mb-6">
    <div className="flex items-center gap-3">
      {/* Teal accent rule */}
      <span
        className="w-px h-4 rounded-full flex-shrink-0"
      />
      <h2
        className="text-[18px] font-semibold text-white/85 tracking-[0.06em] "
        style={{ fontFamily: "'DM Mono', 'IBM Plex Mono', monospace" }}
      >
        {title}
      </h2>
      {count !== undefined && (
        <Badge label={count.toString()} variant="default" className="px-2 py-0.5" />
      )}
    </div>
    {actions && (
      <div className="flex items-center gap-1">{actions}</div>
    )}
  </div>
)

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  count: PropTypes.number,
  actions: PropTypes.node,
}

export default SectionHeader
