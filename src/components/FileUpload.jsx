import { useState } from 'react'

function formatSizeKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`
}

function CheckIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-emerald-600"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function FileUpload({
  file,
  fileContent,
  isReady,
  handleFileDrop,
  handleFileSelect,
  clearFile,
  onGenerate,
}) {
  const [dragActive, setDragActive] = useState(0)
  const previewSnippet = fileContent.slice(0, 300)

  const dropZoneClass = dragActive
    ? 'border-primary bg-indigo-50/70 shadow-md'
    : 'border-slate-300 bg-white hover:border-primary/50 hover:bg-indigo-50/30'

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div
        role="presentation"
        onDragEnter={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setDragActive((n) => n + 1)
        }}
        onDragLeave={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setDragActive((n) => Math.max(0, n - 1))
        }}
        onDragOver={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
        onDrop={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setDragActive(0)
          handleFileDrop(e.dataTransfer.files)
        }}
        className={`flex flex-col items-center rounded-xl border-2 border-dashed px-6 py-10 text-center shadow-card transition-all duration-300 hover:shadow-md ${dropZoneClass}`}
      >
        <p className="text-sm font-medium text-slate-800">Drop your Markdown brief here</p>
        <p className="mt-1 text-xs text-slate-500">.md only · max 500 KB</p>
        <label className="mt-6 inline-flex cursor-pointer">
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-100">
            Browse files
          </span>
          <input
            type="file"
            accept=".md,text/markdown"
            className="sr-only"
            onChange={handleFileSelect}
          />
        </label>
      </div>

      {isReady && file ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-shadow duration-300 hover:shadow-md">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <CheckIcon />
              <div className="min-w-0 text-left">
                <p className="truncate text-sm font-semibold text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-600">{formatSizeKb(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearFile}
              className="shrink-0 rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              aria-label="Remove file"
            >
              ✕ Remove
            </button>
          </div>
          <div className="mt-4">
            <p className="mb-2 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
              Preview
            </p>
            <pre className="max-h-28 overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-3 text-left font-mono text-xs leading-relaxed text-slate-100">
              {previewSnippet}
              {fileContent.length > 300 ? '…' : ''}
            </pre>
          </div>
          <button
            type="button"
            disabled={!isReady}
            onClick={() => onGenerate(fileContent)}
            className="mt-5 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate Tickets →
          </button>
        </div>
      ) : null}
    </div>
  )
}
