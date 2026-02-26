// Mock data for development - replace with API calls in production

export const textQueueData = [
  { id: 'TXT-8821', preview: 'You should go kill yourself, nobody wants you here...', category: 'Hate Speech', confidence: 96, severity: 9.2, trustScore: 87, aiAction: 'Remove', status: 'Pending' },
  { id: 'TXT-8820', preview: 'Buy cheap meds online! No prescription needed, DM me for...', category: 'Spam / Solicitation', confidence: 89, severity: 5.1, trustScore: 72, aiAction: 'Restrict', status: 'Pending' },
  { id: 'TXT-8818', preview: "Here's how to make a simple explosive device at home using...", category: 'Dangerous Content', confidence: 94, severity: 9.8, trustScore: 91, aiAction: 'Remove', status: 'Escalated' },
  { id: 'TXT-8815', preview: 'This is why all [ethnicity] people are inferior and should be...', category: 'Hate Speech', confidence: 78, severity: 7.6, trustScore: 65, aiAction: 'Review', status: 'Pending' },
  { id: 'TXT-8810', preview: "I have access to your account details, pay or I'll leak them to...", category: 'Harassment / Threats', confidence: 91, severity: 8.4, trustScore: 82, aiAction: 'Remove', status: 'Pending' },
  { id: 'TXT-8805', preview: 'Meet local singles tonight! Click here for free access to our...', category: 'Spam / Solicitation', confidence: 85, severity: 3.2, trustScore: 55, aiAction: 'Restrict', status: 'Reviewing' },
]

export const mediaQueueData = [
  { id: 'MED-441', type: 'Image', description: 'Graphic violence in user post', category: 'Graphic Violence', confidence: 97, severity: 9.5, aiAction: 'Remove', status: 'Pending' },
  { id: 'MED-440', type: 'Image', description: 'Possibly underage subject in adult context', category: 'CSAM Risk', confidence: 88, severity: 10, aiAction: 'Remove + Escalate', status: 'Escalated' },
  { id: 'MED-438', type: 'Image', description: 'Drug paraphernalia visible in profile photo', category: 'Drug Content', confidence: 72, severity: 4.8, aiAction: 'Review', status: 'Pending' },
  { id: 'MED-436', type: 'Image', description: 'Hate symbol embedded in user avatar', category: 'Hate Symbol', confidence: 83, severity: 7.1, aiAction: 'Remove', status: 'Pending' },
]

export const ageSensitiveData = [
  { id: 'AGE-221', preview: 'Romantic content with age-ambiguous characters', category: 'Age-Ambiguous Romance', riskScore: 8.1, applied: 'Age-Gate', status: 'Pending Confirm' },
  { id: 'AGE-218', preview: 'Adult humor with mild suggestive language', category: 'Suggestive Language', riskScore: 5.4, applied: 'Advisory Label', status: 'Confirmed' },
  { id: 'AGE-214', preview: 'Graphic description of violence in fictional story', category: 'Mature Violence', riskScore: 6.7, applied: 'Blur + Warning', status: 'Pending Confirm' },
]

export const flaggedUsersData = [
  { id: 'USR-3341', username: '@darkwing_99', reports: 14, severityThreshold: true, pattern: 'Repeated harassment', riskLevel: 'Critical' },
  { id: 'USR-3338', username: '@spam_lord_404', reports: 8, severityThreshold: false, pattern: 'Spam / Bot behavior', riskLevel: 'High' },
  { id: 'USR-3329', username: '@anon_spreader', reports: 22, severityThreshold: true, pattern: 'Misinformation spread', riskLevel: 'Critical' },
  { id: 'USR-3310', username: '@ragepost_user', reports: 5, severityThreshold: false, pattern: 'Hate content', riskLevel: 'Medium' },
]

export const automatedActionsData = [
  { id: 'AUTO-991', action: 'Auto Remove', content: 'TXT-8818 – Dangerous content', time: '2 mins ago', aiConfidence: 94, canOverride: true },
  { id: 'AUTO-990', action: 'Auto Warning', content: 'USR-3310 – Hate content pattern', time: '8 mins ago', aiConfidence: 81, canOverride: true },
  { id: 'AUTO-988', action: 'Temp Restrict (24h)', content: 'USR-3338 – Spam behavior', time: '15 mins ago', aiConfidence: 89, canOverride: true },
  { id: 'AUTO-985', action: 'Auto Remove', content: 'MED-441 – Graphic violence', time: '22 mins ago', aiConfidence: 97, canOverride: false },
  { id: 'AUTO-982', action: 'Auto Warning', content: 'TXT-8820 – Solicitation', time: '41 mins ago', aiConfidence: 85, canOverride: true },
]

export const dismissedData = [
  { id: 'DIS-601', content: 'User reported post as misinformation — no violation found', reporter: '@truthseeker_1', reason: 'Low Trust Reporter', time: '1h ago' },
  { id: 'DIS-599', content: 'Reported for spam, content was legitimate marketing', reporter: '@flagman_42', reason: 'False Report', time: '3h ago' },
  { id: 'DIS-597', content: 'Flagged for hate speech — context was satirical', reporter: '@user_8822', reason: 'Context Exemption', time: '5h ago' },
]

export const auditLogsData = [
  { id: 'LOG-2201', moderator: 'Anya K.', action: 'Override AI Remove → Restrict', caseId: 'TXT-8815', category: 'Hate Speech', time: '4m ago', type: 'Override' },
  { id: 'LOG-2200', moderator: 'AI System', action: 'Auto Remove', caseId: 'TXT-8818', category: 'Dangerous Content', time: '8m ago', type: 'AI Decision' },
  { id: 'LOG-2198', moderator: 'Marcus R.', action: 'Permanent Ban', caseId: 'USR-3341', category: 'User Action', time: '22m ago', type: 'Ban' },
  { id: 'LOG-2197', moderator: 'Priya S.', action: 'Approve AI Action', caseId: 'MED-440', category: 'CSAM Risk', time: '35m ago', type: 'Human Decision' },
  { id: 'LOG-2195', moderator: 'AI System', action: 'Auto Warning Issued', caseId: 'USR-3310', category: 'Hate Content', time: '45m ago', type: 'AI Decision' },
  { id: 'LOG-2193', moderator: 'Anya K.', action: 'Policy Modified – Hate Speech Threshold', caseId: '–', category: 'Policy Change', time: '1h ago', type: 'Policy' },
]

export const comparisonData = [
  { id: 'CMP-881', aiPrediction: 'Remove', humanDecision: 'Restrict', confidence: 88, category: 'Hate Speech', overrideReason: 'Context – satirical account', match: false },
  { id: 'CMP-880', aiPrediction: 'Remove', humanDecision: 'Remove', confidence: 96, category: 'Dangerous Content', overrideReason: '–', match: true },
  { id: 'CMP-877', aiPrediction: 'Restrict', humanDecision: 'Dismiss', confidence: 61, category: 'Spam', overrideReason: 'Low-confidence classification', match: false },
  { id: 'CMP-875', aiPrediction: 'Warn', humanDecision: 'Warn', confidence: 79, category: 'Harassment', overrideReason: '–', match: true },
]

export const moderatorPerf = [
  { name: 'Anya K.', cases: 142, avgTime: '3.2m', overrideRate: '12%', agreementAI: '88%', highSeverity: 31 },
  { name: 'Marcus R.', cases: 118, avgTime: '4.1m', overrideRate: '8%', agreementAI: '92%', highSeverity: 44 },
  { name: 'Priya S.', cases: 97, avgTime: '2.9m', overrideRate: '15%', agreementAI: '85%', highSeverity: 22 },
  { name: 'Devon T.', cases: 203, avgTime: '2.1m', overrideRate: '6%', agreementAI: '94%', highSeverity: 58 },
]

export const policyLibrary = [
  { id: 'POL-01', category: 'Hate Speech', level: 'Severe', enforcement: 'Immediate Remove', escalation: 'Auto + Admin' },
  { id: 'POL-02', category: 'Spam / Solicitation', level: 'Moderate', enforcement: 'Restrict / Warn', escalation: 'Threshold-based' },
  { id: 'POL-03', category: 'Dangerous Content', level: 'Critical', enforcement: 'Immediate Remove + Ban', escalation: 'Auto + Legal' },
  { id: 'POL-04', category: 'Harassment / Threats', level: 'High', enforcement: 'Remove + Warning', escalation: 'Repeat Offender Escalation' },
  { id: 'POL-05', category: 'CSAM / Minor Risk', level: 'Critical', enforcement: 'Remove + Escalate', escalation: 'Mandatory Legal Report' },
  { id: 'POL-06', category: 'Graphic Violence', level: 'High', enforcement: 'Remove or Age-Gate', escalation: 'Moderator Review' },
]
