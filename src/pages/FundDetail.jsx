import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getFundById, getFirmById, getNotesForFund, saveFund, addNote, STATUS_CONFIG, STATUS_ORDER, uid, now, today } from '../utils/store'

export default function FundDetail() {
  const { firmId, fundId } = useParams()
  const [fund, setFund] = useState(() => getFundById(fundId))
  const firm = getFirmById(firmId)
  const [notes, setNotes] = useState(() => getNotesForFund(fundId))
  const [noteText, setNoteText] = useState('')
  const [savingStatus, setSavingStatus] = useState(false)

  const refresh = () => { setFund(getFundById(fundId)); setNotes(getNotesForFund(fundId)) }

  if (!fund || !firm) return (
    <div className="p-6 text-gray-400">
      Fund not found. <Link to="/firms" className="text-teal">Go back</Link>
    </div>
  )

  function updateStatus(status) {
    setSavingStatus(true)
    const turnaround = status === 'complete' && !fund.turnaround
      ? Math.ceil((new Date() - new Date(fund.updatedAt)) / (1000*60*60*24)) || 1
      : fund.turnaround
    const updated = { ...fund, status, turnaround, updatedAt: today() }
    saveFund(updated)
    setTimeout(() => { refresh(); setSavingStatus(false) }, 300)
  }

  function submitNote(e) {
    e.preventDefault()
    if (!noteText.trim()) return
    addNote({ id: uid(), fundId, author: 'Jess — Audit Path', text: noteText.trim(), createdAt: now() })
    setNoteText('')
    setNotes(getNotesForFund(fundId))
  }

  const statusIdx = STATUS_ORDER.indexOf(fund.status)
  const cfg = STATUS_CONFIG[fund.status]

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
        <Link to="/firms" className="hover:text-teal transition-colors">Firms</Link>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 9l4-3-4-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <Link to={`/firms/${firmId}`} className="hover:text-teal transition-colors truncate max-w-32">{firm.name}</Link>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 9l4-3-4-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="text-gray-700 truncate">{fund.name}</span>
      </div>

      <div className="card p-5 mb-4 animate-fade-in">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">{fund.name}</h1>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{fund.type} fund</span>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">FY {fund.fy}</span>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${fund.fee} + GST</span>
              {fund.status === 'complete' && fund.turnaround && (
                <span className="text-xs text-teal bg-teal-pale border border-teal/20 px-2 py-0.5 rounded-full">{fund.turnaround} day turnaround</span>
              )}
            </div>
          </div>
          <span className={`status-badge ${cfg.color} flex-shrink-0`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
        </div>

        <div className="mb-4">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">Audit progress</div>
          <div className="flex items-center gap-0">
            {STATUS_ORDER.map((s, i) => {
              const done = i <= statusIdx
              const active = i === statusIdx
              const scfg = STATUS_CONFIG[s]
              return (
                <div key={s} className="flex items-center flex-1">
                  <button
                    onClick={() => updateStatus(s)}
                    disabled={savingStatus}
                    className={`flex flex-col items-center gap-1.5 flex-shrink-0 group transition-all`}
                    style={{ minWidth: 0 }}
                    title={scfg.label}
                  >
                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      active ? 'border-teal bg-teal' :
                      done ? 'border-teal bg-teal/20' :
                      'border-gray-200 bg-white group-hover:border-gray-300'
                    }`}>
                      {done && !active && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2 2 4-4" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                      {active && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className={`text-xs leading-tight text-center font-medium transition-colors hidden sm:block ${active ? 'text-teal' : done ? 'text-teal/70' : 'text-gray-400 group-hover:text-gray-600'}`}>
                      {scfg.label.split(' ').slice(0,2).join(' ')}
                    </span>
                  </button>
                  {i < STATUS_ORDER.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-1 transition-all ${i < statusIdx ? 'bg-teal' : 'bg-gray-100'}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Update status</div>
          <div className="flex flex-wrap gap-2">
            {STATUS_ORDER.map(s => (
              <button
                key={s}
                onClick={() => updateStatus(s)}
                disabled={fund.status === s || savingStatus}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all disabled:opacity-40 disabled:cursor-default ${
                  fund.status === s ? STATUS_CONFIG[s].color + ' opacity-100' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {STATUS_CONFIG[s].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card animate-fade-in">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-medium text-gray-900 text-sm">Auditor notes & queries</h2>
          <p className="text-xs text-gray-400 mt-0.5">Notes visible to client in their portal</p>
        </div>

        <div className="divide-y divide-gray-50">
          {notes.length === 0 && (
            <div className="py-8 text-center text-gray-400 text-sm">No notes yet. Add the first note below.</div>
          )}
          {notes.map(note => (
            <div key={note.id} className="px-5 py-4 animate-slide-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-teal">{note.author}</span>
                <span className="text-xs text-gray-400">
                  {new Date(note.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{note.text}</p>
            </div>
          ))}
        </div>

        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
          <form onSubmit={submitNote} className="flex gap-3">
            <textarea
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              placeholder="Add a note or query for this fund... (visible to client)"
              rows={3}
              className="input flex-1 resize-none text-sm"
              onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submitNote(e) }}
            />
            <button
              type="submit"
              disabled={!noteText.trim()}
              className="btn-primary self-end px-5 whitespace-nowrap"
            >
              Add note
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-2">Press Cmd+Enter to submit</p>
        </div>
      </div>
    </div>
  )
}
