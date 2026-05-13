import { useEffect, useState } from 'react'

const MESSAGES = [
  'Analyzing your brief...',
  'Identifying epics and features...',
  'Breaking down into developer tasks...',
  'Writing acceptance criteria...',
  'Estimating story points...',
]

export default function LoadingState() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 shadow-card-md">
      <div className="relative">
        <div
          className="h-14 w-14 animate-spin rounded-full border-4 border-indigo-100 border-t-primary"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-40"
          style={{ animationDuration: '2s' }}
          aria-hidden
        />
      </div>
      <p
        key={MESSAGES[index]}
        className="mt-8 max-w-md animate-[fadeIn_0.35s_ease-out] text-center text-sm font-medium text-slate-800"
      >
        {MESSAGES[index]}
      </p>
      <p className="mt-2 max-w-sm text-center text-xs text-slate-500">
        This usually takes a few seconds. Keep this tab open.
      </p>
      <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-indigo-100">
        <div className="h-full w-full origin-left animate-[indigoPulse_2s_ease-in-out_infinite] bg-primary" />
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes indigoPulse {
          0%, 100% { transform: scaleX(0.15); opacity: 0.5; }
          50% { transform: scaleX(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
