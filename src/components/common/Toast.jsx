import { useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'
import { ToastContext } from '../../contexts/ToastContext'

const TOAST_STYLES = {
  success: {
    bg: 'rgba(0,229,160,0.08)',
    border: 'rgba(0,229,160,0.2)',
    text: '#00e5a0',
    icon: 'check',
  },
  warning: {
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.2)',
    text: '#fbbf24',
    icon: 'exclamation',
  },
  error: {
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.2)',
    text: '#f87171',
    icon: 'x',
  },
  info: {
    bg: 'rgba(56,189,248,0.08)',
    border: 'rgba(56,189,248,0.2)',
    text: '#38bdf8',
    icon: 'info',
  },
}

const Toast = () => {
  const { toasts, removeToast } = useContext(ToastContext)

  return (
    <AnimatePresence>
      {toasts.map((toast) => {
        const s = TOAST_STYLES[toast.type] || TOAST_STYLES.info
        return (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 z-50"
          >
            <div
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl backdrop-blur-md shadow-2xl"
              style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                fontFamily: "'DM Mono', 'IBM Plex Mono', monospace",
              }}
            >
              {/* Indicator dot */}
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: s.text, boxShadow: `0 0 6px ${s.text}` }}
              />

              <span className="text-[11px] font-semibold tracking-[0.04em]" style={{ color: s.text }}>
                {toast.message}
              </span>

              <button
                onClick={() => removeToast(toast.id)}
                className="ml-2 opacity-40 hover:opacity-80 transition-opacity"
                style={{ color: s.text }}
              >
                <Icon name="x" size={13} />
              </button>
            </div>
          </motion.div>
        )
      })}
    </AnimatePresence>
  )
}

export default Toast
