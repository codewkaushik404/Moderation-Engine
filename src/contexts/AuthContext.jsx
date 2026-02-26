import React, { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    id: 'USR-001',
    name: 'Kaushik K.S.',
    email: 'kaushik@guardlayer.com',
    role: 'MODERATOR',
    avatar: 'KKS',
  })

  const [isAuthenticated, setIsAuthenticated] = useState(true)

  // Permission matrix
  const rolePermissions = {
    ADMIN: [
      'view_all_queues',
      'approve_actions',
      'override_decisions',
      'ban_users',
      'view_audit_logs',
      'edit_policies',
      'edit_thresholds',
      'manage_moderators',
    ],
    MODERATOR: [
      'view_all_queues',
      'approve_actions',
      'override_decisions',
      'ban_users',
      'view_audit_logs',
    ],
    VIEWER: ['view_all_queues', 'view_audit_logs'],
  }

  const getPermissions = useCallback(() => {
    return rolePermissions[user.role] || []
  }, [user.role])

  const hasPermission = useCallback((permission) => {
    return getPermissions().includes(permission)
  }, [getPermissions])

  const canPerformAction = useCallback((action) => {
    const permissionMap = {
      delete_content: 'approve_actions',
      ban_user: 'ban_users',
      override_decision: 'override_decisions',
      edit_policy: 'edit_policies',
      edit_thresholds: 'edit_thresholds',
    }
    return hasPermission(permissionMap[action] || '')
  }, [hasPermission])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
    setUser(null)
  }, [])

  const login = useCallback((credentials) => {
    // Mock login - in real app would call API
    setIsAuthenticated(true)
    setUser({
      id: 'USR-001',
      name: 'Anya K.',
      email: credentials.email,
      role: 'MODERATOR',
      avatar: 'AK',
    })
  }, [])

  const contextValue = {
    user,
    isAuthenticated,
    role: user?.role,
    permissions: getPermissions(),
    hasPermission,
    canPerformAction,
    login,
    logout,
  }

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
}
