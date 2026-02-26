import React, { createContext, useState, useCallback } from 'react'

export const DashboardContext = createContext()

export function DashboardProvider({ children }) {
  const [activePage, setActivePage] = useState('text-queue')
  const [expandedGroups, setExpandedGroups] = useState([
    'Moderation Center',
    'Transparency & Oversight',
    'Analytics',
    'Policy',
  ])
  const [expandedSections, setExpandedSections] = useState([
    'Content Review',
    'User Moderation',
    'Case Status',
  ])
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    severity: 'all',
  })
  const [lockedRows, setLockedRows] = useState([])

  const toggleGroup = useCallback((group) => {
    setExpandedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    )
  }, [])

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    )
  }, [])

  const toggleRowLock = useCallback((rowId) => {
    setLockedRows((prev) =>
      prev.includes(rowId) ? prev.filter((id) => id !== rowId) : [...prev, rowId]
    )
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({
      status: 'all',
      category: 'all',
      severity: 'all',
    })
    setSearchQuery('')
  }, [])

  const contextValue = {
    activePage,
    setActivePage,
    expandedGroups,
    toggleGroup,
    expandedSections,
    toggleSection,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    resetFilters,
    lockedRows,
    toggleRowLock,
  }

  return <DashboardContext.Provider value={contextValue}>{children}</DashboardContext.Provider>
}
