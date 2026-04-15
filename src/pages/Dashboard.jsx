import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getFirms, getFunds, STATUS_CONFIG, STATUS_ORDER } from '../utils/store'

function StatCard({ label, value, sub, color = 'teal' }) {
  const colors = {
    teal: 'bg-teal-pale text-teal border-teal/20',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    gray: 'bg-gray-100 text-gray-500 border-gray-200',
  }
  return (
    <div className="card p-5 animate-fade-in">
      <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</div>
      <div className="text-3xl font-bold text-gray-900 mb-0.5">{value}</div>
      {sub && <div className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border mt-1 ${colors[color]}`}>{sub}</div>}
    </div>
  )
}

export default function Dashboard() {
  const firms = getFirms()
  const funds = getFunds()

  const stats = useMemo(() => {
    const byStatus = {}
    STATUS_ORDER.forEach(s => byStatus[s] = 0)
    funds.forEach(f => { if (byStatus[f.status] !== undefined) byStatus[f.status]++ })
    return { firms: firms.length, funds: funds.length, byStatus }
  }, [])

  const recent = useMemo(() => {
    return [...funds].sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 8)
  }, [])

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">FY 2024–25 audit season overview</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Accounting Firms" value={stats.firms} sub="Active clients" color="teal" />
        <StatCard label="Total Funds" value={stats.funds} sub="This season" color="blue" />
        <StatCard label="Complete" value={stats.byStatus.complete} sub="Signed & delivered" color="teal" />
        <StatCard label="In Progress" value={stats.byStatus.in_review + stats.byStatus.query_sent} sub="Needs attention" color="amber" />
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {STATUS_ORDER.map(s => (
          <div key={s} className="card px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className={`w-2 h-2 rounded-full ${STATUS_CONFIG[s].dot}`} />
              <span className="text-sm text-gray-600">{STATUS_CONFIG[s].label}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{stats.byStatus[s]}</span>
          </div>
        ))}
      </div>

      <div className="card animate-fade-in">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-medium text-gray-900 text-sm">Recent fund activity</h2>
          <Link to="/firms" className="text-xs text-teal hover:text-teal-deep font-medium transition-colors">View all firms →</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recent.map(fund => {
            const firm = firms.find(f => f.id === fund.firmId)
            const cfg = STATUS_CONFIG[fund.status]
            return (
              <Link
                key={fund.id}
                to={`/firms/${fund.firmId}/funds/${fund.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors group"
              >
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate group-hover:text-teal transition-colors">{fund.name}</div>
                  <div className="text-xs text-gray-400 truncate">{firm?.name} · {fund.type} · ${fund.fee} + GST</div>
                </div>
                <span className={`status-badge ${cfg.color} flex-shrink-0`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </span>
                <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-teal transition-colors flex-shrink-0" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
