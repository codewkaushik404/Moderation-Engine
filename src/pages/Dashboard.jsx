import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/common/Icon'
import Button from '../components/common/Button'
import Badge from '../components/common/Badge'
import SectionHeader from '../components/common/SectionHeader'
import ConfidenceBar from '../components/common/ConfidenceBar'
import StatCard from '../components/common/StatCard'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { useDashboard } from '../hooks/useDashboard'
import { navTree, pageTitle, queueCounts } from '../constants/navTree'
import { canPerformAction } from '../utils/permissions'
import {
  textQueueData,
  mediaQueueData,
  ageSensitiveData,
  flaggedUsersData,
  automatedActionsData,
  dismissedData,
  auditLogsData,
  comparisonData,
  moderatorPerf,
  policyLibrary,
} from '../mock/data'

// ─── Design tokens ────────────────────────────────────────────────────────────
const TOKEN = {
  bg:       '#0a0b0e',
  surface:  'rgba(255,255,255,0.025)',
  border:   'rgba(255,255,255,0.06)',
  accent:   '#00e5a0',
  mono:     "'DM Mono', 'IBM Plex Mono', monospace",
}

const severityColor = (v) =>
  v >= 9 ? '#f87171' : v >= 7 ? '#fbbf24' : '#94a3b8'

// ─── TextQueue ────────────────────────────────────────────────────────────────
function TextQueue() {
  const [expandedRow, setExpandedRow] = useState(null)
  const [lockedRows, setLockedRows]   = useState([])
  const { success } = useToast()

  const handleExpand = (id) => {
    if (!lockedRows.includes(id)) setLockedRows([...lockedRows, id])
    setExpandedRow(expandedRow === id ? null : id)
  }

  return (
    <div>
      <SectionHeader
        title="Text Queue"
        count={textQueueData.filter((r) => r.status === 'Pending').length}
        actions={
          <>
            <Button label="Filter" icon="settings" />
            <Button label="Export" icon="audit" />
          </>
        }
      />

      {/* Column headers — Notion-style */}
      <div
        className="grid grid-cols-8 gap-3 px-4 py-2 mb-1 text-[10px] tracking-[0.1em] uppercase text-white/25"
        style={{ fontFamily: TOKEN.mono }}
      >
        <div>ID</div>
        <div className="col-span-2">Preview</div>
        <div>Category</div>
        <div>Confidence</div>
        <div>Severity</div>
        <div>Trust</div>
        <div className="text-right">Action · Status</div>
      </div>

      <div className="space-y-1">
        {textQueueData.map((row, i) => (
          <motion.div
            key={row.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
            className="rounded-xl overflow-hidden"
            style={{ border: `1px solid ${expandedRow === row.id ? 'rgba(0,229,160,0.15)' : TOKEN.border}` }}
          >
            {/* Row */}
            <div
              className="grid grid-cols-8 gap-3 px-4 py-3 cursor-pointer items-center transition-colors"
              style={{ background: expandedRow === row.id ? 'rgba(0,229,160,0.03)' : TOKEN.surface }}
              onClick={() => handleExpand(row.id)}
              onMouseEnter={(e) => { if (expandedRow !== row.id) e.currentTarget.style.background = 'rgba(255,255,255,0.035)' }}
              onMouseLeave={(e) => { if (expandedRow !== row.id) e.currentTarget.style.background = TOKEN.surface }}
            >
              {/* ID */}
              <div className="flex items-center gap-1.5">
                {lockedRows.includes(row.id) && (
                  <Icon name="lock" size={11} className="text-amber-400/70" />
                )}
                <span className="text-[10px] text-white/30 tabular-nums" style={{ fontFamily: TOKEN.mono }}>
                  {row.id}
                </span>
              </div>

              {/* Preview */}
              <div className="col-span-2 text-[11px] text-white/55 truncate">
                {row.preview}
              </div>

              {/* Category */}
              <div>
                <Badge
                  label={row.category}
                  variant={
                    row.category.includes('Hate')      ? 'danger'
                    : row.category.includes('Dangerous') ? 'critical'
                    : 'warning'
                  }
                />
              </div>

              {/* Confidence */}
              <div>
                <ConfidenceBar value={row.confidence} color={TOKEN.accent} />
              </div>

              {/* Severity */}
              <div className="flex items-center gap-1">
                <span
                  className="text-[11px] font-bold tabular-nums"
                  style={{ color: severityColor(row.severity), fontFamily: TOKEN.mono }}
                >
                  {row.severity}
                </span>
                <span className="text-[10px] text-white/20" style={{ fontFamily: TOKEN.mono }}>/10</span>
              </div>

              {/* Trust */}
              <div>
                <ConfidenceBar value={row.trustScore} color="rgba(255,255,255,0.3)" />
              </div>

              {/* Action + Status */}
              <div className="flex items-center gap-1.5 justify-end">
                <Badge
                  label={row.aiAction}
                  variant={row.aiAction === 'Remove' ? 'danger' : row.aiAction === 'Restrict' ? 'warning' : 'info'}
                />
                <Badge
                  label={row.status}
                  variant={row.status === 'Pending' ? 'gray' : row.status === 'Escalated' ? 'critical' : 'purple'}
                />
              </div>
            </div>

            {/* Expanded panel */}
            <AnimatePresence>
              {expandedRow === row.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ borderTop: `1px solid rgba(0,229,160,0.1)`, background: 'rgba(0,0,0,0.3)' }}
                >
                  <div className="px-4 py-4 flex items-start gap-6">
                    {/* Content preview */}
                    <div className="flex-1">
                      <p
                        className="text-[10px] text-white/25 mb-2 tracking-[0.1em] uppercase"
                        style={{ fontFamily: TOKEN.mono }}
                      >
                        Full Content Preview
                      </p>
                      <p
                        className="text-[12px] text-white/60 p-3 rounded-lg leading-relaxed"
                        style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${TOKEN.border}` }}
                      >
                        {row.preview} [content truncated for moderation review]
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 min-w-[280px]">
                      <p
                        className="text-[10px] text-white/25 mb-1 tracking-[0.1em] uppercase"
                        style={{ fontFamily: TOKEN.mono }}
                      >
                        Moderator Actions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          label="Approve"
                          variant="success"
                          icon="check"
                          onClick={() => success(`Approved: ${row.id}`)}
                        />
                        <Button label="Override" variant="warning" icon="compare" />
                        <Button label="Delete" variant="danger" icon="x" />
                        <Button label="Escalate" icon="flag" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ─── Stub views ───────────────────────────────────────────────────────────────
function StubView({ title, count }) {
  return (
    <div>
      <SectionHeader title={title} count={count} />
      <div
        className="rounded-xl p-12 flex flex-col items-center justify-center gap-3"
        style={{ background: TOKEN.surface, border: `1px solid ${TOKEN.border}` }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: TOKEN.accent, boxShadow: `0 0 8px ${TOKEN.accent}` }}
        />
        <p
          className="text-[11px] text-white/25 tracking-[0.1em] uppercase"
          style={{ fontFamily: TOKEN.mono }}
        >
          {title} — coming soon
        </p>
      </div>
    </div>
  )
}

// ─── AuditLogs ────────────────────────────────────────────────────────────────
function AuditLogs() {
  const [filter, setFilter] = useState('all')

  const typeColors = {
    Override: 'warning',
    'AI Decision': 'info',
    Ban: 'danger',
    'Human Decision': 'success',
    Policy: 'purple',
  }

  const filtered =
    filter === 'all'
      ? auditLogsData
      : auditLogsData.filter((l) => l.type.toLowerCase() === filter)

  const filters = ['all', 'override', 'ban', 'policy']

  return (
    <div>
      <SectionHeader
        title="Audit Logs"
        count={auditLogsData.length}
        actions={
          <div className="flex gap-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-[0.06em] uppercase transition-all"
                style={{
                  fontFamily: TOKEN.mono,
                  background: filter === f ? TOKEN.accent : 'rgba(255,255,255,0.04)',
                  color: filter === f ? '#0a0b0e' : 'rgba(255,255,255,0.35)',
                  border: `1px solid ${filter === f ? TOKEN.accent : 'rgba(255,255,255,0.07)'}`,
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        }
      />

      <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${TOKEN.border}` }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: `1px solid ${TOKEN.border}`, background: 'rgba(255,255,255,0.02)' }}>
              {['Log ID', 'Moderator', 'Action', 'Case ID', 'Category', 'Time', 'Type'].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-[10px] font-semibold tracking-[0.1em] uppercase text-white/25"
                  style={{ fontFamily: TOKEN.mono }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, i) => (
              <motion.tr
                key={log.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="transition-colors"
                style={{ borderBottom: `1px solid rgba(255,255,255,0.04)` }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.025)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td className="px-4 py-3 text-[11px] text-white/25 tabular-nums" style={{ fontFamily: TOKEN.mono }}>
                  {log.id}
                </td>
                <td className="px-4 py-3 text-[12px] text-white/60">{log.moderator}</td>
                <td className="px-4 py-3 text-[12px] text-white/60">{log.action}</td>
                <td className="px-4 py-3 text-[11px] tabular-nums" style={{ fontFamily: TOKEN.mono, color: TOKEN.accent }}>
                  {log.caseId}
                </td>
                <td className="px-4 py-3">
                  <Badge label={log.category} variant={typeColors[log.type] || 'gray'} />
                </td>
                <td className="px-4 py-3 text-[10px] text-white/25" style={{ fontFamily: TOKEN.mono }}>
                  {log.time}
                </td>
                <td className="px-4 py-3">
                  <Badge label={log.type} variant={typeColors[log.type] || 'gray'} />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user, role } = useAuth()
  const { activePage, setActivePage, expandedGroups, toggleGroup, expandedSections, toggleSection } =
    useDashboard()
  const [searchOpen, setSearchOpen] = useState(false)

  const pageMap = {
    'text-queue':          <TextQueue />,
    'media-queue':         <StubView title="Media Queue"             count={mediaQueueData.filter((r) => r.status === 'Pending').length} />,
    'age-sensitive':       <StubView title="Age-Sensitive Queue"     count={ageSensitiveData.length} />,
    'flagged-users':       <StubView title="Flagged Users Queue"     count={flaggedUsersData.length} />,
    'automated-actions':   <StubView title="Automated Actions"       count={automatedActionsData.length} />,
    'dismissed-reports':   <StubView title="Dismissed Reports"       count={dismissedData.length} />,
    'audit-logs':          <AuditLogs />,
    'decision-comparison': <StubView title="Decision Comparison" />,
    'system-metrics':      <StubView title="System Metrics" />,
    'moderator-performance': <StubView title="Moderator Performance" />,
    'policy-library':      <StubView title="Policy Library" />,
    'threshold-config':    canPerformAction(role, 'edit:thresholds')
      ? <StubView title="Threshold Configuration" />
      : null,
  }

  return (
    <div
      className="flex h-screen overflow-hidden font-sans"
      style={{ background: TOKEN.bg, color: 'rgba(255,255,255,0.75)' }}
    >
      {/* ── Sidebar ─────────────────────────────────────────────────── */}
      <div
        className="w-60 shrink-0 flex flex-col overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.015)', borderRight: `1px solid ${TOKEN.border}` }}
      >
        {/* Logo */}
        <div className="px-4 py-5" style={{ borderBottom: `1px solid ${TOKEN.border}` }}>
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid rgba(255,255,255,0.1)` }}
            >
              <span style={{ color: TOKEN.accent }}>
                <Icon name="shield" size={14} />
              </span>
            </div>
            <div>
              <p
                className="text-[13px] font-bold text-white tracking-tight"
                style={{ fontFamily: TOKEN.mono }}
              >
                GuardLayer
              </p>
              <p
                className="text-[9px] tracking-[0.15em] uppercase text-white/25"
                style={{ fontFamily: TOKEN.mono }}
              >
                Moderation Engine
              </p>
            </div>
          </div>
        </div>

        {/* Live queue pill */}
        <div className="px-3 pt-3">
          <div
            className="flex items-center justify-between px-3 py-2 rounded-lg"
            style={{ background: 'rgba(0,229,160,0.05)', border: '1px solid rgba(0,229,160,0.12)' }}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#00e5a0] animate-pulse"
                style={{ boxShadow: '0 0 6px #00e5a0' }}
              />
              <span
                className="text-[10px] text-white/40 tracking-[0.06em] uppercase"
                style={{ fontFamily: TOKEN.mono }}
              >
                Live Queue
              </span>
            </div>
            <span
              className="text-[10px] font-bold"
              style={{ color: TOKEN.accent, fontFamily: TOKEN.mono }}
            >
              11 Pending
            </span>
          </div>
        </div>

        {/* Nav tree — Notion-style */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navTree.map((group) => (
            <div key={group.group} className="mb-1">
              {/* Group header */}
              <button
                onClick={() => toggleGroup(group.group)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded transition-colors group"
                style={{ fontFamily: TOKEN.mono }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <span className="text-[9px] tracking-[0.14em] uppercase text-white/25 font-semibold">
                  {group.group}
                </span>
                <motion.span
                  animate={{ rotate: expandedGroups.includes(group.group) ? 90 : 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-white/20"
                >
                  <Icon name="chevron" size={10} />
                </motion.span>
              </button>

              <AnimatePresence>
                {expandedGroups.includes(group.group) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="overflow-hidden"
                  >
                    {group.children.map((child) => (
                      <div key={child.label}>
                        {child.children ? (
                          <>
                            <button
                              onClick={() => toggleSection(child.label)}
                              className="w-full flex items-center justify-between pl-3 pr-2 py-1.5 rounded text-[11px] transition-colors"
                              style={{ fontFamily: TOKEN.mono, color: 'rgba(255,255,255,0.45)' }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                                e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent'
                                e.currentTarget.style.color = 'rgba(255,255,255,0.45)'
                              }}
                            >
                              <div className="flex items-center gap-2">
                                <Icon name={child.icon} size={12} />
                                <span>{child.label}</span>
                              </div>
                              <motion.span
                                animate={{ rotate: expandedSections.includes(child.label) ? 90 : 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Icon name="chevron" size={10} />
                              </motion.span>
                            </button>

                            <AnimatePresence>
                              {expandedSections.includes(child.label) && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.14 }}
                                  className="overflow-hidden"
                                >
                                  {child.children.map((item) => {
                                    const isActive = activePage === item.id
                                    return (
                                      <button
                                        key={item.id}
                                        onClick={() => setActivePage(item.id)}
                                        className="w-full flex items-center justify-between pl-7 pr-2 py-1.5 rounded text-[11px] transition-all"
                                        style={{
                                          fontFamily: TOKEN.mono,
                                          background: isActive ? 'rgba(0,229,160,0.08)' : 'transparent',
                                          color: isActive ? TOKEN.accent : 'rgba(255,255,255,0.35)',
                                          border: isActive ? `1px solid rgba(0,229,160,0.15)` : '1px solid transparent',
                                        }}
                                        onMouseEnter={(e) => {
                                          if (!isActive) {
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                                            e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
                                          }
                                        }}
                                        onMouseLeave={(e) => {
                                          if (!isActive) {
                                            e.currentTarget.style.background = 'transparent'
                                            e.currentTarget.style.color = 'rgba(255,255,255,0.35)'
                                          }
                                        }}
                                      >
                                        <div className="flex items-center gap-2">
                                          <Icon name={item.icon} size={11} />
                                          <span>{item.label}</span>
                                        </div>
                                        {queueCounts[item.id] && (
                                          <span
                                            className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                                            style={{
                                              background: 'rgba(239,68,68,0.12)',
                                              color: '#f87171',
                                              border: '1px solid rgba(239,68,68,0.2)',
                                              fontFamily: TOKEN.mono,
                                            }}
                                          >
                                            {queueCounts[item.id]}
                                          </span>
                                        )}
                                      </button>
                                    )
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          (() => {
                            const isActive = activePage === child.id
                            return (
                              <button
                                onClick={() => setActivePage(child.id)}
                                className="w-full flex items-center gap-2 pl-3 pr-2 py-1.5 rounded text-[11px] transition-all"
                                style={{
                                  fontFamily: TOKEN.mono,
                                  background: isActive ? 'rgba(0,229,160,0.08)' : 'transparent',
                                  color: isActive ? TOKEN.accent : 'rgba(255,255,255,0.35)',
                                  border: isActive ? `1px solid rgba(0,229,160,0.15)` : '1px solid transparent',
                                }}
                                onMouseEnter={(e) => {
                                  if (!isActive) {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  if (!isActive) {
                                    e.currentTarget.style.background = 'transparent'
                                    e.currentTarget.style.color = 'rgba(255,255,255,0.35)'
                                  }
                                }}
                              >
                                <Icon name={child.icon} size={12} />
                                <span>{child.label}</span>
                              </button>
                            )
                          })()
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Profile */}
        <div style={{ borderTop: `1px solid ${TOKEN.border}` }} className="p-3">
          <button
            className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg transition-colors"
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
              style={{ background: 'rgba(0,229,160,0.12)', color: TOKEN.accent, fontFamily: TOKEN.mono }}
            >
              {user?.avatar || 'AK'}
            </div>
            <div className="text-left">
              <p className="text-[11px] font-medium text-white/70" style={{ fontFamily: TOKEN.mono }}>
                {user?.name}
              </p>
              <p className="text-[9px] text-white/25 tracking-[0.08em] uppercase" style={{ fontFamily: TOKEN.mono }}>
                {user?.role}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* ── Main content ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div
          className="h-12 flex items-center justify-between px-6 shrink-0"
          style={{
            borderBottom: `1px solid ${TOKEN.border}`,
            background: 'rgba(10,11,14,0.8)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2" style={{ fontFamily: TOKEN.mono }}>
            <span className="text-[11px] text-white/25 tracking-[0.06em] uppercase">Moderation Center</span>
            <Icon name="chevron" size={11} className="text-white/15" />
            <span className="text-[11px] text-white/55 tracking-[0.06em] uppercase">
              {pageTitle[activePage]}
            </span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] transition-all"
              style={{
                fontFamily: TOKEN.mono,
                background: searchOpen ? 'rgba(255,255,255,0.06)' : 'transparent',
                border: `1px solid ${searchOpen ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
                color: 'rgba(255,255,255,0.35)',
              }}
            >
              <Icon name="search" size={13} />
              <span className="tracking-[0.04em]">Search cases…</span>
            </button>

            {/* Bell */}
            <button
              className="relative p-1.5 rounded-lg transition-colors"
              style={{ color: 'rgba(255,255,255,0.35)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'rgba(255,255,255,0.35)'
              }}
            >
              <Icon name="bell" size={15} />
              <span
                className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                style={{ background: '#f87171', boxShadow: '0 0 4px #f87171' }}
              />
            </button>

            {/* Avatar */}
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold cursor-pointer"
              style={{ background: 'rgba(0,229,160,0.12)', color: TOKEN.accent, fontFamily: TOKEN.mono }}
            >
              {user?.avatar || 'AK'}
            </div>
          </div>
        </div>

        {/* Page */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {pageMap[activePage]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
