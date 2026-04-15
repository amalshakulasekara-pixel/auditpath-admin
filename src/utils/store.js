export const ADMIN_PASSWORD = 'AuditAdmin2025'
export const CLIENT_PASSWORD = 'AuditClient2025'

export const STATUS_CONFIG = {
  awaiting_docs: { label: 'Awaiting Documents', color: 'bg-amber-50 text-amber-700 border border-amber-200', dot: 'bg-amber-400' },
  submitted: { label: 'Docs Submitted', color: 'bg-blue-50 text-blue-700 border border-blue-200', dot: 'bg-blue-400' },
  in_review: { label: 'Audit In Progress', color: 'bg-purple-50 text-purple-700 border border-purple-200', dot: 'bg-purple-400' },
  query_sent: { label: 'Query Sent', color: 'bg-orange-50 text-orange-700 border border-orange-200', dot: 'bg-orange-400' },
  complete: { label: 'Audit Complete', color: 'bg-teal-pale text-teal-deep border border-teal/20', dot: 'bg-teal' },
}

export const FUND_TYPES = ['Simple', 'Standard', 'Complex']

export const STATUS_ORDER = ['awaiting_docs', 'submitted', 'in_review', 'query_sent', 'complete']

const SEED_FIRMS = [
  { id: 'f1', name: 'Mitchell & Co Accounting', contact: 'Sarah Mitchell', email: 'sarah@mitchellandco.com.au', phone: '03 9211 4455', city: 'Melbourne', createdAt: '2025-03-01' },
  { id: 'f2', name: 'Chen Advisory Group', contact: 'James Chen', email: 'james@chenadvisory.com.au', phone: '02 8833 7700', city: 'Sydney', createdAt: '2025-03-08' },
  { id: 'f3', name: 'Patel Partners', contact: 'Priya Patel', email: 'priya@patelpartners.com.au', phone: '07 3399 2200', city: 'Brisbane', createdAt: '2025-03-15' },
  { id: 'f4', name: 'Thompson SMSF Specialists', contact: 'David Thompson', email: 'david@thompsonsmsf.com.au', phone: '03 9755 8800', city: 'Melbourne', createdAt: '2025-04-01' },
]

const SEED_FUNDS = [
  { id: 'fd1', firmId: 'f1', name: 'Johnson Family SMSF', type: 'Simple', fy: '2024-25', status: 'complete', fee: 395, turnaround: 4, updatedAt: '2025-04-10' },
  { id: 'fd2', firmId: 'f1', name: 'Mitchell Retirement Fund', type: 'Standard', fy: '2024-25', status: 'in_review', fee: 495, turnaround: null, updatedAt: '2025-04-12' },
  { id: 'fd3', firmId: 'f1', name: 'Nguyen Super Fund', type: 'Simple', fy: '2024-25', status: 'submitted', fee: 395, turnaround: null, updatedAt: '2025-04-11' },
  { id: 'fd4', firmId: 'f1', name: 'Williams SMSF', type: 'Standard', fy: '2024-25', status: 'query_sent', fee: 495, turnaround: null, updatedAt: '2025-04-13' },
  { id: 'fd5', firmId: 'f1', name: 'Anderson Pension Fund', type: 'Complex', fy: '2024-25', status: 'awaiting_docs', fee: 650, turnaround: null, updatedAt: '2025-04-09' },
  { id: 'fd6', firmId: 'f2', name: 'Chen Family SMSF', type: 'Standard', fy: '2024-25', status: 'in_review', fee: 495, turnaround: null, updatedAt: '2025-04-12' },
  { id: 'fd7', firmId: 'f2', name: 'Liu Retirement Trust', type: 'Simple', fy: '2024-25', status: 'complete', fee: 395, turnaround: 3, updatedAt: '2025-04-08' },
  { id: 'fd8', firmId: 'f2', name: 'Wang Super Fund', type: 'Complex', fy: '2024-25', status: 'query_sent', fee: 650, turnaround: null, updatedAt: '2025-04-13' },
  { id: 'fd9', firmId: 'f3', name: 'Patel Family SMSF', type: 'Simple', fy: '2024-25', status: 'complete', fee: 395, turnaround: 5, updatedAt: '2025-04-07' },
  { id: 'fd10', firmId: 'f3', name: 'Sharma Retirement Fund', type: 'Standard', fy: '2024-25', status: 'submitted', fee: 495, turnaround: null, updatedAt: '2025-04-11' },
  { id: 'fd11', firmId: 'f4', name: 'Thompson SMSF', type: 'Standard', fy: '2024-25', status: 'awaiting_docs', fee: 495, turnaround: null, updatedAt: '2025-04-09' },
  { id: 'fd12', firmId: 'f4', name: 'Roberts Family Fund', type: 'Complex', fy: '2024-25', status: 'awaiting_docs', fee: 650, turnaround: null, updatedAt: '2025-04-09' },
]

const SEED_NOTES = [
  { id: 'n1', fundId: 'fd4', author: 'Jess — Audit Path', text: 'Commercial property at 45 Crown St was valued at $1.2M in both FY23 and FY24. Requesting updated independent valuation from CoreLogic or registered valuer.', createdAt: '2025-04-13T09:30:00' },
  { id: 'n2', fundId: 'fd4', author: 'Jess — Audit Path', text: 'Client confirmed CoreLogic valuation from March 2025 is available. Awaiting upload.', createdAt: '2025-04-13T11:45:00' },
  { id: 'n3', fundId: 'fd8', author: 'Jess — Audit Path', text: 'Crypto holdings: 0.82 BTC + 4.2 ETH. Requesting exchange statements and end-of-year valuations in AUD.', createdAt: '2025-04-13T10:15:00' },
]

function seedIfEmpty() {
  if (!localStorage.getItem('ap_seeded')) {
    localStorage.setItem('ap_firms', JSON.stringify(SEED_FIRMS))
    localStorage.setItem('ap_funds', JSON.stringify(SEED_FUNDS))
    localStorage.setItem('ap_notes', JSON.stringify(SEED_NOTES))
    localStorage.setItem('ap_seeded', 'true')
  }
}

export function initStore() { seedIfEmpty() }

export function getFirms() { return JSON.parse(localStorage.getItem('ap_firms') || '[]') }
export function getFunds() { return JSON.parse(localStorage.getItem('ap_funds') || '[]') }
export function getNotes() { return JSON.parse(localStorage.getItem('ap_notes') || '[]') }

export function getFirmById(id) { return getFirms().find(f => f.id === id) }
export function getFundById(id) { return getFunds().find(f => f.id === id) }
export function getFundsForFirm(firmId) { return getFunds().filter(f => f.firmId === firmId) }
export function getNotesForFund(fundId) { return getNotes().filter(n => n.fundId === fundId).sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt)) }

export function saveFirm(firm) {
  const firms = getFirms()
  const idx = firms.findIndex(f => f.id === firm.id)
  if (idx >= 0) firms[idx] = firm
  else firms.push(firm)
  localStorage.setItem('ap_firms', JSON.stringify(firms))
}

export function saveFund(fund) {
  const funds = getFunds()
  const idx = funds.findIndex(f => f.id === fund.id)
  if (idx >= 0) funds[idx] = fund
  else funds.push(fund)
  localStorage.setItem('ap_funds', JSON.stringify(funds))
}

export function addNote(note) {
  const notes = getNotes()
  notes.push(note)
  localStorage.setItem('ap_notes', JSON.stringify(notes))
}

export function deleteFirm(id) {
  localStorage.setItem('ap_firms', JSON.stringify(getFirms().filter(f => f.id !== id)))
  localStorage.setItem('ap_funds', JSON.stringify(getFunds().filter(f => f.firmId !== id)))
}

export function deleteFund(id) {
  localStorage.setItem('ap_funds', JSON.stringify(getFunds().filter(f => f.id !== id)))
  localStorage.setItem('ap_notes', JSON.stringify(getNotes().filter(n => n.fundId !== id)))
}

export function uid() { return Math.random().toString(36).slice(2, 10) }
export function now() { return new Date().toISOString() }
export function today() { return new Date().toISOString().split('T')[0] }
