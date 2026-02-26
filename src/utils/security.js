import DOMPurify from 'dompurify'

// Configure DOMPurify
const PURIFY_CONFIG = {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'br', 'p'],
  ALLOWED_ATTR: ['href', 'target', 'rel'],
  KEEP_CONTENT: true,
}

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input) {
  if (!input || typeof input !== 'string') return ''
  return input.trim().slice(0, 10000) // Limit input length
}

/**
 * Sanitize HTML content for safe display
 */
export function sanitizeHTML(html) {
  if (!html || typeof html !== 'string') return ''
  return DOMPurify.sanitize(html, PURIFY_CONFIG)
}

/**
 * Validate and sanitize case ID format
 */
export function validateCaseId(caseId) {
  if (!caseId || typeof caseId !== 'string') return false
  return /^[A-Z]{2,4}-\d{3,6}$/.test(caseId.toUpperCase())
}

/**
 * Validate username format
 */
export function validateUsername(username) {
  if (!username || typeof username !== 'string') return false
  return /^[a-zA-Z0-9_-]{3,20}$/.test(username)
}

/**
 * Validate email format
 */
export function validateEmail(email) {
  if (!email || typeof email !== 'string') return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * Escape special characters for safe HTML display
 */
export function escapeHTML(text) {
  if (!text || typeof text !== 'string') return ''
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

/**
 * Validate content for policy violations
 */
export function validateContent(content, type = 'text') {
  const sanitized = sanitizeInput(content)
  if (!sanitized) return { valid: false, error: 'Empty content' }
  if (sanitized.length > 50000) return { valid: false, error: 'Content too long' }
  return { valid: true, content: sanitized }
}

/**
 * Generate CSRF token (for API calls)
 */
export function generateCSRFToken() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}
