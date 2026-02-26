export const navTree = [
  {
    group: 'Moderation Center',
    icon: 'shield',
    children: [
      {
        label: 'Content Review',
        icon: 'text',
        children: [
          { label: 'Text Queue', id: 'text-queue', icon: 'text' },
          { label: 'Media Queue', id: 'media-queue', icon: 'image' },
          { label: 'Age-Sensitive Queue', id: 'age-sensitive', icon: 'age' },
        ],
      },
      {
        label: 'User Moderation',
        icon: 'user',
        children: [
          { label: 'Flagged Users', id: 'flagged-users', icon: 'flag' },
        ],
      },
      {
        label: 'Case Status',
        icon: 'bot',
        children: [
          { label: 'Automated Actions', id: 'automated-actions', icon: 'lightning' },
          { label: 'Dismissed Reports', id: 'dismissed-reports', icon: 'dismiss' },
        ],
      },
    ],
  },
  {
    group: 'Transparency & Oversight',
    icon: 'audit',
    children: [
      { label: 'Audit Logs', id: 'audit-logs', icon: 'audit' },
      { label: 'Decision Comparison', id: 'decision-comparison', icon: 'compare' },
    ],
  },
  {
    group: 'Analytics',
    icon: 'chart',
    children: [
      { label: 'System Metrics', id: 'system-metrics', icon: 'chart' },
      { label: 'Moderator Performance', id: 'moderator-performance', icon: 'perf' },
    ],
  },
  {
    group: 'Policy',
    icon: 'policy',
    children: [
      { label: 'Policy Library', id: 'policy-library', icon: 'policy' },
      { label: 'Threshold Config', id: 'threshold-config', icon: 'settings' },
    ],
  },
]

export const pageTitle = {
  'text-queue': 'Text Queue',
  'media-queue': 'Media Queue',
  'age-sensitive': 'Age-Sensitive Queue',
  'flagged-users': 'Flagged Users',
  'automated-actions': 'Automated Actions',
  'dismissed-reports': 'Dismissed Reports',
  'audit-logs': 'Audit Logs',
  'decision-comparison': 'Decision Comparison',
  'system-metrics': 'System Metrics',
  'moderator-performance': 'Moderator Performance',
  'policy-library': 'Policy Library',
  'threshold-config': 'Threshold Configuration',
}

export const queueCounts = {
  'text-queue': 4,
  'media-queue': 3,
  'flagged-users': 4,
}
