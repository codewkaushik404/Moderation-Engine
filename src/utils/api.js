/**
 * API client with security headers, token injection, and error handling
 */

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'
const REQUEST_TIMEOUT = 30000

class APIClient {
  constructor(baseURL = API_BASE) {
    this.baseURL = baseURL
    this.token = null
  }

  /**
   * Set authentication token
   */
  setToken(token) {
    this.token = token
    localStorage.setItem('auth_token', token)
  }

  /**
   * Get stored token
   */
  getToken() {
    return this.token || localStorage.getItem('auth_token')
  }

  /**
   * Clear token on logout
   */
  clearToken() {
    this.token = null
    localStorage.removeItem('auth_token')
  }

  /**
   * Build request headers with authentication
   */
  getHeaders(customHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders,
    }

    const token = this.getToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Add CSRF token if available
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content
    if (csrfToken) {
      headers['X-CSRF-Token'] = csrfToken
    }

    return headers
  }

  /**
   * Make API request with timeout and error handling
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const {
      method = 'GET',
      headers = {},
      body = null,
      timeout = REQUEST_TIMEOUT,
    } = options

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    try {
      const response = await fetch(url, {
        method,
        headers: this.getHeaders(headers),
        body: body ? JSON.stringify(body) : null,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      // Handle 401 - Unauthorized
      if (response.status === 401) {
        this.clearToken()
        // Could trigger re-authentication here
        throw new Error('Unauthorized. Please login again.')
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      clearTimeout(timeoutId)
      if (error.name === 'AbortError') {
        throw new Error('Request timeout')
      }
      throw error
    }
  }

  /**
   * GET request
   */
  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' })
  }

  /**
   * POST request
   */
  post(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', body })
  }

  /**
   * PUT request
   */
  put(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', body })
  }

  /**
   * DELETE request
   */
  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' })
  }
}

export const apiClient = new APIClient()
export default apiClient
