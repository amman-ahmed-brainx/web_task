import TicketCard from './TicketCard.jsx'

export default function EpicSection({ epic }) {
  const tickets = Array.isArray(epic.tickets) ? epic.tickets : []

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-shadow duration-300 hover:shadow-md">
      <header className="bg-primary px-5 py-4 text-primary-foreground shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {epic.id ? (
              <p className="font-mono text-xs font-medium text-indigo-200">{epic.id}</p>
            ) : null}
            <h2 className="mt-1 text-lg font-bold tracking-tight">{epic.title}</h2>
            {epic.description ? (
              <p className="mt-2 text-sm leading-relaxed text-indigo-100">{epic.description}</p>
            ) : null}
          </div>
          <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
            {tickets.length} ticket{tickets.length === 1 ? '' : 's'}
          </span>
        </div>
      </header>
      <div className="space-y-3 bg-slate-50/50 p-4">
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </section>
  )
}
