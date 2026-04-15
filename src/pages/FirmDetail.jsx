import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getFirmById, getFundsForFirm, saveFund, deleteFund, uid, today, STATUS_CONFIG, STATUS_ORDER, FUND_TYPES } from '../utils/store'

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

const TYPE_FEES = { Simple: 395, Standard: 495, Complex: 650 }

export default function FirmDetail() {
  const { firmId } = useParams()
  const nav = useNavigate()
  const firm = getFirmById(firmId)
  const [funds, setFunds] = useState(() => getFundsForFirm(firmId))
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name:'', type:'Simple', fy:'2024-25', fee:395 })
  const [deleting, setDeleting] = useState(null)
  const [filter, setFilter] = useState('all')

  const refresh = () => setFunds(getFundsForFirm(firmId))

  if (!firm) return <div className="p-6 text-gray-400">Firm not found. <Link to="/firms" className="text-teal">Go back</Link></div>

  function openAdd() { setEditing(null); setForm({ name:'', type:'Simple', fy:'2024-25', fee:395 }); setModal(true) }
  function openEdit(f) { setEditing(f.id); setForm({ name:f.name, type:f.type, fy:f.fy, fee:f.fee }); setModal(true) }

  function save() {
    if (!form.name) return
    saveFund({
      id: editing || uid(),
      firmId,
      status: editing ? funds.find(f=>f.id===editing)?.status : 'awaiting_docs',
      turnaround: null,
      updatedAt: today(),
      ...form
    })
    setModal(false)
    refresh()
  }

  function quickStatus(fundId, status) {
    const fund = funds.find(f => f.id === fundId)
    if (!fund) return
    const turnaround = status === 'complete' && !fund.turnaround
      ? Math.ceil((new Date() - new Date(fund.updatedAt)) / (1000*60*60*24)) || 1
      : fund.turnaround
    saveFund({ ...fund, status, turnaround, updatedAt: today() })
    refresh()
  }

  function confirmDelete() { deleteFund(deleting); setDeleting(null); refresh() }

  const filtered = filter === 'all' ? funds : funds.filter(f => f.status === filter)

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
        <Link to="/firms" className="hover:text-teal transition-colors">Firms</Link>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 9l4-3-4-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="text-gray-700">{firm.name}</span>
      </div>

      <div className="card p-5 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-pale border border-teal/20 flex items-center justify-center text-teal font-bold text-lg flex-shrink-0">
              {firm.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{firm.name}</h1>
              <div className="text-sm text-gray-500 mt-0.5">{firm.contact}</div>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-400 flex-wrap">
                <span className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1a3.5 3.5 0 100 7A3.5 3.5 0 006 1zM1 11c0-2.2 2.2-4 5-4s5 1.8 5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                  {firm.email}
                </span>
                {firm.phone && <span className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 2.5C1 1.7 1.7 1 2.5 1h1.2c.4 0 .7.2.8.6l.8 2.4c.1.4 0 .8-.3 1L3.8 5.7C4.7 7.5 6.5 9.3 8.3 10.2l.7-1.2c.2-.3.6-.4 1-.3l2.4.8c.4.1.6.4.6.8V11.5c0 .8-.7 1.5-1.5 1.5C5 13 -1 7 -1 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                  {firm.phone}
                </span>}
                {firm.city && <span className="bg-gray-100 px-2 py-0.5 rounded-full">{firm.city}</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full font-medium">{funds.length} fund{funds.length !== 1 ? 's' : ''}</span>
            <button onClick={openAdd} className="btn-primary flex items-center gap-1.5 text-xs px-3 py-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              Add fund
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <button onClick={() => setFilter('all')} className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${filter==='all' ? 'bg-dark text-white border-dark' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>All</button>
        {STATUS_ORDER.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${filter===s ? STATUS_CONFIG[s].color : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>
            {STATUS_CONFIG[s].label} ({funds.filter(f=>f.status===s).length})
          </button>
        ))}
      </div>

      <div className="space-y-2 animate-fade-in">
        {filtered.length === 0 && (
          <div className="card py-14 text-center">
            <p className="text-gray-400 text-sm mb-3">No funds yet for this firm</p>
            <button onClick={openAdd} className="btn-primary inline-flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              Add first fund
            </button>
          </div>
        )}
        {filtered.map(fund => {
          const cfg = STATUS_CONFIG[fund.status]
          return (
            <div key={fund.id} className="card hover:border-teal/20 transition-all group">
              <div className="flex items-center gap-4 p-4">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                <div className="flex-1 min-w-0">
                  <Link to={`/firms/${firmId}/funds/${fund.id}`} className="text-sm font-semibold text-gray-800 hover:text-teal transition-colors">{fund.name}</Link>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {fund.type} · FY {fund.fy} · ${fund.fee} + GST
                    {fund.status === 'complete' && fund.turnaround ? ` · ${fund.turnaround} day turnaround` : ''}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={fund.status}
                    onChange={e => quickStatus(fund.id, e.target.value)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal/30 cursor-pointer"
                    onClick={e => e.stopPropagation()}
                  >
                    {STATUS_ORDER.map(s => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
                  </select>

                  <Link to={`/firms/${firmId}/funds/${fund.id}`} className="p-1.5 rounded-lg text-gray-400 hover:text-teal hover:bg-teal-pale transition-all">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                  <button onClick={() => openEdit(fund)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-all">
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M10 2l2 2-7 7H3v-2L10 2z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <button onClick={() => setDeleting(fund.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 4h10M5 4V2.5h4V4M4 4l.5 7.5h5L10 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {modal && (
        <Modal title={editing ? 'Edit fund' : 'Add new fund'} onClose={() => setModal(false)}>
          <div className="space-y-4">
            <div><label className="label">Fund name *</label><input className="input" value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Johnson Family SMSF" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Fund type *</label>
                <select className="input" value={form.type} onChange={e => setForm({...form, type:e.target.value, fee:TYPE_FEES[e.target.value]})}>
                  {FUND_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div><label className="label">Financial year</label><input className="input" value={form.fy} onChange={e => setForm({...form, fy:e.target.value})} placeholder="2024-25" /></div>
            </div>
            <div><label className="label">Fee ($) + GST</label><input className="input" type="number" value={form.fee} onChange={e => setForm({...form, fee:parseInt(e.target.value)||0})} /></div>
            <div className="flex gap-2 pt-2">
              <button onClick={save} disabled={!form.name} className="btn-primary flex-1">{editing ? 'Save changes' : 'Add fund'}</button>
              <button onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete fund" onClose={() => setDeleting(null)}>
          <p className="text-sm text-gray-600 mb-4">This will permanently delete this fund and all its notes. This cannot be undone.</p>
          <div className="flex gap-2">
            <button onClick={confirmDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Delete fund</button>
            <button onClick={() => setDeleting(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
