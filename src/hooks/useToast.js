import { useContext, useCallback } from 'react'
import { ToastContext } from '../contexts/ToastContext'

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  const { addToast, removeToast } = context

  const success = useCallback(
    (message, duration = 3000) => addToast(message, 'success', duration),
    [addToast]
  )

  const error = useCallback((message, duration = 4000) => addToast(message, 'error', duration), [
    addToast,
  ])

  const warning = useCallback(
    (message, duration = 3500) => addToast(message, 'warning', duration),
    [addToast]
  )

  const info = useCallback((message, duration = 3000) => addToast(message, 'info', duration), [
    addToast,
  ])

  return {
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  }
}
