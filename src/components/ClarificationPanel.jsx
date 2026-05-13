function categoryBadgeClass(category) {
  const c = typeof category === 'string' ? category.toLowerCase() : ''
  if (c.includes('tech')) return 'bg-indigo-100 text-indigo-800 ring-1 ring-indigo-200'
  if (c.includes('role') || c.includes('permission')) return 'bg-violet-100 text-violet-800 ring-1 ring-violet-200'
  if (c.includes('data') || c.includes('model')) return 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200'
  if (c.includes('integrat')) return 'bg-amber-100 text-amber-900 ring-1 ring-amber-200'
  if (c.includes('design')) return 'bg-pink-100 text-pink-800 ring-1 ring-pink-200'
  if (c.includes('scope')) return 'bg-slate-200 text-slate-800 ring-1 ring-slate-300'
  return 'bg-amber-100 text-amber-900 ring-1 ring-amber-200'
}

function questionKey(q, i) {
  if (typeof q === 'string') return `q-${i}-${q.slice(0, 20)}`
  return q?.id ?? `q-${i}-${String(q?.question ?? '').slice(0, 16)}`
}

export default function ClarificationPanel({ summary, questions, onReset }) {
  const list = Array.isArray(questions) ? questions : []

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-xl border border-amber-300/80 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 shadow-card transition-shadow duration-300 hover:shadow-md">
        <p className="text-center text-sm font-semibold text-amber-950">
          ⚠️ Clarification Needed Before Generating Tickets
        </p>
        <p className="mt-1 text-center text-xs text-amber-900/85">
          A quick checklist so your next brief has everything the team needs—no blame, just clarity.
        </p>
      </div>

      {summary ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-shadow duration-300 hover:shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Summary</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">{summary}</p>
        </div>
      ) : null}

      {list.length ? (
        <ul className="space-y-3">
          {list.map((q, i) => {
            if (typeof q === 'string') {
              return (
                <li
                  key={questionKey(q, i)}
                  className="rounded-xl border border-amber-100 bg-white p-4 shadow-card transition-shadow duration-300 hover:shadow-md"
                >
                  <p className="text-sm font-bold text-slate-900">{q}</p>
                </li>
              )
            }
            const badge = categoryBadgeClass(q.category)
            return (
              <li
                key={questionKey(q, i)}
                className="rounded-xl border border-amber-100/90 bg-white p-4 shadow-card transition-shadow duration-300 hover:border-amber-200/80 hover:shadow-md"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {q.id ? (
                    <span className="font-mono text-xs text-slate-500">{q.id}</span>
                  ) : null}
                  {q.category ? (
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badge}`}>
                      {q.category}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm font-bold leading-snug text-slate-900">{q.question}</p>
                {q.whyItMatters ? (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    <span className="font-medium text-slate-600">Why it matters: </span>
                    {q.whyItMatters}
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : null}

      <div className="flex justify-center pb-2 pt-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover"
        >
          Upload Revised Brief
        </button>
      </div>
    </div>
  )
}
