/**
 * Role-based Access Control utilities
 */

const roleHierarchy = {
  ADMIN: 3,
  MODERATOR: 2,
  VIEWER: 1,
}

const actionPermissions = {
  'view:dashboard': ['ADMIN', 'MODERATOR', 'VIEWER'],
  'view:queues': ['ADMIN', 'MODERATOR', 'VIEWER'],
  'view:audit_logs': ['ADMIN', 'MODERATOR', 'VIEWER'],
  'approve:action': ['ADMIN', 'MODERATOR'],
  'override:decision': ['ADMIN', 'MODERATOR'],
  'ban:user': ['ADMIN', 'MODERATOR'],
  'delete:content': ['ADMIN', 'MODERATOR'],
  'escalate:case': ['ADMIN', 'MODERATOR'],
  'edit:policy': ['ADMIN'],
  'edit:thresholds': ['ADMIN'],
  'manage:moderators': ['ADMIN'],
  'view:analytics': ['ADMIN', 'MODERATOR', 'VIEWER'],
}

/**
 * Check if a role can perform an action
 */
export function canPerformAction(userRole, action) {
  const allowedRoles = actionPermissions[action] || []
  return allowedRoles.includes(userRole)
}

/**
 * Check if a role has permission
 */
export function hasPermission(userRole, permission) {
  return canPerformAction(userRole, permission)
}

/**
 * Get all actions a role can perform
 */
export function getActionsForRole(userRole) {
  return Object.entries(actionPermissions)
    .filter(([_, roles]) => roles.includes(userRole))
    .map(([action, _]) => action)
}

/**
 * Check if user is admin
 */
export function isAdmin(userRole) {
  return userRole === 'ADMIN'
}

/**
 * Check if user is moderator or above
 */
export function isModeratorOrAbove(userRole) {
  return roleHierarchy[userRole] >= roleHierarchy.MODERATOR
}

/**
 * Get role level (for hierarchical checks)
 */
export function getRoleLevel(userRole) {
  return roleHierarchy[userRole] || 0
}

/**
 * Check if one role outranks another
 */
export function outranks(userRole, targetRole) {
  return getRoleLevel(userRole) > getRoleLevel(targetRole)
}

/**
 * Validate action with full context
 */
export function validateActionWithContext(userRole, action, context = {}) {
  if (!canPerformAction(userRole, action)) {
    return {
      allowed: false,
      reason: `User role '${userRole}' cannot perform action '${action}'`,
    }
  }

  // Additional context-specific checks can be added here
  return { allowed: true }
}
