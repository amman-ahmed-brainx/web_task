import { useEffect, useState } from 'react'
import { exportAsMarkdown } from '../utils/exportUtils.js'

export default function ExportBar({ result }) {
  const [copyLabel, setCopyLabel] = useState('')

  useEffect(() => {
    if (!copyLabel) return undefined
    const t = setTimeout(() => setCopyLabel(''), 2000)
    return () => clearTimeout(t)
  }, [copyLabel])

  return (
    <div className="sticky top-0 z-20 -mx-1 border-b border-slate-200/90 bg-slate-50/95 px-1 py-3 shadow-sm backdrop-blur-sm transition-shadow duration-300 hover:shadow-md sm:-mx-0 sm:rounded-xl sm:border sm:px-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(JSON.stringify(result, null, 2))
              setCopyLabel('Copied ✓')
            } catch {
              setCopyLabel('Copy failed')
            }
          }}
          className="min-w-[160px] rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
        >
          {copyLabel || 'Copy JSON'}
        </button>
        <button
          type="button"
          onClick={() => exportAsMarkdown(result)}
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover"
        >
          Export as Markdown
        </button>
      </div>
    </div>
  )
}
