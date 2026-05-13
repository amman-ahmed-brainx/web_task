export default function BriefPreview({ content, fileName }) {
  if (!content?.trim()) return null
  const label = fileName ? `Full brief — ${fileName}` : 'Full brief'
  return (
    <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-shadow duration-300 hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-900">{label}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          {content.length.toLocaleString()} chars
        </span>
      </div>
      <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
        {content}
      </pre>
    </div>
  )
}
