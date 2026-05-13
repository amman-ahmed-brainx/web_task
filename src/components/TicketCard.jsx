import { useState } from 'react'

const priorityBorder = {
  high: 'border-l-red-500',
  medium: 'border-l-amber-500',
  low: 'border-l-emerald-500',
}

const typePillClass = {
  feature: 'bg-indigo-50 text-primary ring-1 ring-indigo-100',
  bug: 'bg-red-50 text-red-700 ring-1 ring-red-100',
  chore: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
  spike: 'bg-purple-50 text-purple-800 ring-1 ring-purple-100',
  task: 'bg-sky-50 text-sky-800 ring-1 ring-sky-100',
}

function normalizeTicketType(type) {
  if (typeof type !== 'string') return 'feature'
  const t = type.split('|')[0].trim().toLowerCase()
  if (t in typePillClass) return t
  return 'feature'
}

function normalizePriority(priority) {
  if (typeof priority !== 'string') return 'medium'
  const p = priority.split('|')[0].trim().toLowerCase()
  if (p === 'high' || p === 'low' || p === 'medium') return p
  return 'medium'
}

function SectionToggle({ label, open, onToggle, children }) {
  return (
    <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 text-left"
      >
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          {label}
        </span>
        <span className="text-slate-400" aria-hidden>
          {open ? '▾' : '▸'}
        </span>
      </button>
      {open ? <div className="mt-2">{children}</div> : null}
    </div>
  )
}

export default function TicketCard({ ticket }) {
  const normalizedType = normalizeTicketType(ticket.type)
  const priorityValue = normalizePriority(ticket.priority)
  const borderClass = priorityBorder[priorityValue] ?? priorityBorder.medium
  const typeClass = typePillClass[normalizedType] ?? typePillClass.feature

  const ac = Array.isArray(ticket.acceptanceCriteria) ? ticket.acceptanceCriteria : []
  const deps = Array.isArray(ticket.dependencies) ? ticket.dependencies : []

  const [openDesc, setOpenDesc] = useState(true)
  const [openAc, setOpenAc] = useState(false)
  const [openNotes, setOpenNotes] = useState(false)
  const [openDeps, setOpenDeps] = useState(false)

  const priPill =
    priorityValue === 'high'
      ? 'bg-red-50 text-red-800 ring-1 ring-red-100'
      : priorityValue === 'low'
        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100'
        : 'bg-amber-50 text-amber-900 ring-1 ring-amber-100'

  return (
    <article
      className={`rounded-lg border border-slate-200 border-l-4 bg-white shadow-card transition-shadow duration-300 hover:shadow-md ${borderClass}`}
    >
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {ticket.id ? (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
              {ticket.id}
            </span>
          ) : null}
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${typeClass}`}>
            {normalizedType}
          </span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${priPill}`}>
            {priorityValue}
          </span>
          {typeof ticket.storyPoints === 'number' ? (
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-900 ring-1 ring-indigo-200">
              {ticket.storyPoints} pts
            </span>
          ) : null}
        </div>

        <h4 className="mt-3 text-base font-bold leading-snug text-slate-900">{ticket.title}</h4>

        <div className="mt-4 space-y-1">
          <SectionToggle label="Description" open={openDesc} onToggle={() => setOpenDesc((v) => !v)}>
            {ticket.description ? (
              <p className="text-sm leading-relaxed text-slate-700">{ticket.description}</p>
            ) : (
              <p className="text-sm italic text-slate-400">No description.</p>
            )}
          </SectionToggle>

          <SectionToggle
            label="Acceptance Criteria"
            open={openAc}
            onToggle={() => setOpenAc((v) => !v)}
          >
            {ac.length ? (
              <ul className="space-y-1.5 text-sm text-slate-700">
                {ac.map((line, i) => (
                  <li key={`${ticket.id}-ac-${i}`} className="flex gap-2 leading-relaxed">
                    <span className="shrink-0 text-emerald-600">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm italic text-slate-400">None listed.</p>
            )}
          </SectionToggle>

          <SectionToggle
            label="Technical Notes"
            open={openNotes}
            onToggle={() => setOpenNotes((v) => !v)}
          >
            {ticket.technicalNotes ? (
              <div className="rounded-md border border-slate-200 bg-slate-950 px-3 py-2 font-mono text-xs leading-relaxed text-slate-100">
                {ticket.technicalNotes}
              </div>
            ) : (
              <p className="text-sm italic text-slate-400">None listed.</p>
            )}
          </SectionToggle>

          <SectionToggle label="Dependencies" open={openDeps} onToggle={() => setOpenDeps((v) => !v)}>
            {deps.length ? (
              <div className="flex flex-wrap gap-1.5">
                {deps.map((d, i) => (
                  <span
                    key={`${ticket.id}-d-${i}`}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800 ring-1 ring-slate-200"
                  >
                    {d}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-slate-400">None listed.</p>
            )}
          </SectionToggle>
        </div>
      </div>
    </article>
  )
}
