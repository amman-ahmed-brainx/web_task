import { useState } from 'react'
import ClarificationPanel from './ClarificationPanel.jsx'
import EpicSection from './EpicSection.jsx'
import ErrorAlert from './ErrorAlert.jsx'
import ExportBar from './ExportBar.jsx'

const NO_TICKETS_WARNING =
  'The AI generated a success response but found no actionable tickets. Try providing a more detailed brief.'

export default function TicketBoard({ result, onReset }) {
  const [unexpectedDismissed, setUnexpectedDismissed] = useState(false)

  if (!result || typeof result !== 'object') return null

  if (result.status === 'clarification_needed') {
    return (
      <ClarificationPanel
        summary={result.summary}
        questions={result.clarificationQuestions}
        onReset={onReset}
      />
    )
  }

  if (result.status === 'success') {
    const epics = Array.isArray(result.epics) ? result.epics : []
    const hasEpics = epics.length > 0
    const hasTickets = epics.some((e) => Array.isArray(e?.tickets) && e.tickets.length > 0)
    const showNoTicketsWarning = !hasEpics || !hasTickets

    return (
      <div className="space-y-8 pb-12">
        <div className="rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-indigo-50/40 p-5 shadow-card transition-shadow duration-300 hover:shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Plan ready
          </p>
          {result.projectOverview ? (
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
              {result.projectOverview}
            </p>
          ) : null}
          {Array.isArray(result.techStack) && result.techStack.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {result.techStack.map((t, idx) => (
                <span
                  key={`${idx}-${t}`}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-800 shadow-sm ring-1 ring-slate-200/80"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
          {result.totalEstimate ? (
            <p className="mt-4 text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Estimate: </span>
              {result.totalEstimate}
            </p>
          ) : null}
        </div>

        <ExportBar result={result} />

        {showNoTicketsWarning ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-4 text-center text-sm font-medium text-amber-950 transition-shadow duration-300 hover:shadow-md">
            {NO_TICKETS_WARNING}
          </div>
        ) : null}

        {!showNoTicketsWarning ? (
          <div className="space-y-5">
            {epics.map((epic) =>
              Array.isArray(epic?.tickets) && epic.tickets.length ? (
                <EpicSection key={epic.id ?? epic.title} epic={epic} />
              ) : null,
            )}
          </div>
        ) : null}

        <div className="flex justify-center border-t border-slate-200 pt-8">
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
          >
            Start Over
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {!unexpectedDismissed ? (
        <ErrorAlert
          message="Unexpected response status. Start over and try again."
          onDismiss={() => setUnexpectedDismissed(true)}
        />
      ) : null}
      <button
        type="button"
        onClick={onReset}
        className="w-full rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-800 ring-1 ring-slate-300 transition hover:bg-slate-50"
      >
        Start Over
      </button>
    </div>
  )
}
