import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getFirms, getFunds, saveFirm, deleteFirm, uid, today, STATUS_CONFIG } from '../utils/store'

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

export default function Firms() {
  const [firms, setFirms] = useState(getFirms)
  const [funds, setFunds] = useState(getFunds)
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name:'', contact:'', email:'', phone:'', city:'' })
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState(null)

  const refresh = () => { setFirms(getFirms()); setFunds(getFunds()) }

  function openAdd() { setEditing(null); setForm({ name:'', contact:'', email:'', phone:'', city:'' }); setModal(true) }
  function openEdit(f) { setEditing(f.id); setForm({ name:f.name, contact:f.contact, email:f.email, phone:f.phone||'', city:f.city||'' }); setModal(true) }

  function save() {
    if (!form.name || !form.contact || !form.email) return
    saveFirm({ id: editing || uid(), createdAt: today(), ...form })
    setModal(false)
    refresh()
  }

  function confirmDelete() {
    deleteFirm(deleting)
    setDeleting(null)
    refresh()
  }

  const filtered = firms.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.contact.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Accounting Firms</h1>
          <p className="text-sm text-gray-400 mt-0.5">{firms.length} active client{firms.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          Add firm
        </button>
      </div>

      <div className="mb-4">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search firms or contacts..."
            className="input pl-8"
          />
        </div>
      </div>

      <div className="space-y-2 animate-fade-in">
        {filtered.length === 0 && (
          <div className="card py-16 text-center">
            <p className="text-gray-400 text-sm">No firms found</p>
          </div>
        )}
        {filtered.map(firm => {
          const firmFunds = funds.filter(f => f.firmId === firm.id)
          const complete = firmFunds.filter(f => f.status === 'complete').length
          const inProgress = firmFunds.filter(f => ['in_review','query_sent','submitted'].includes(f.status)).length
          const awaiting = firmFunds.filter(f => f.status === 'awaiting_docs').length

          return (
            <div key={firm.id} className="card hover:border-teal/20 transition-all group">
              <div className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-xl bg-teal-pale border border-teal/20 flex items-center justify-center text-teal font-semibold text-sm flex-shrink-0">
                  {firm.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link to={`/firms/${firm.id}`} className="text-sm font-semibold text-gray-900 hover:text-teal transition-colors">{firm.name}</Link>
                    {firm.city && <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{firm.city}</span>}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{firm.contact} · {firm.email}{firm.phone ? ` · ${firm.phone}` : ''}</div>
                </div>

                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                  {complete > 0 && <span className="text-xs font-medium text-teal bg-teal-pale px-2 py-1 rounded-full border border-teal/20">{complete} complete</span>}
                  {inProgress > 0 && <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full border border-purple-200">{inProgress} in progress</span>}
                  {awaiting > 0 && <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-200">{awaiting} awaiting</span>}
                  {firmFunds.length === 0 && <span className="text-xs text-gray-400">No funds yet</span>}
                </div>

                <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                  <Link to={`/firms/${firm.id}`} className="p-2 rounded-lg text-gray-400 hover:text-teal hover:bg-teal-pale transition-all">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                  <button onClick={() => openEdit(firm)} className="p-2 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-all">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M10 2l2 2-7 7H3v-2L10 2z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <button onClick={() => setDeleting(firm.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4h10M5 4V2.5h4V4M4 4l.5 7.5h5L10 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {modal && (
        <Modal title={editing ? 'Edit firm' : 'Add new firm'} onClose={() => setModal(false)}>
          <div className="space-y-4">
            <div><label className="label">Firm name *</label><input className="input" value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Mitchell & Co Accounting" /></div>
            <div><label className="label">Contact name *</label><input className="input" value={form.contact} onChange={e => setForm({...form, contact:e.target.value})} placeholder="Sarah Mitchell" /></div>
            <div><label className="label">Email *</label><input className="input" type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="sarah@mitchellandco.com.au" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="03 9211 4455" /></div>
              <div><label className="label">City</label><input className="input" value={form.city} onChange={e => setForm({...form, city:e.target.value})} placeholder="Melbourne" /></div>
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={save} disabled={!form.name || !form.contact || !form.email} className="btn-primary flex-1">
                {editing ? 'Save changes' : 'Add firm'}
              </button>
              <button onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete firm" onClose={() => setDeleting(null)}>
          <p className="text-sm text-gray-600 mb-4">This will permanently delete this firm and all associated funds and notes. This cannot be undone.</p>
          <div className="flex gap-2">
            <button onClick={confirmDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Delete firm</button>
            <button onClick={() => setDeleting(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
