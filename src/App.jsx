import { useCallback, useState } from 'react'
import BriefPreview from './components/BriefPreview.jsx'
import ErrorAlert from './components/ErrorAlert.jsx'
import FileUpload from './components/FileUpload.jsx'
import LoadingState from './components/LoadingState.jsx'
import TicketBoard from './components/TicketBoard.jsx'
import { useFileUpload } from './hooks/useFileUpload.js'
import { generateTickets } from './services/openai.js'

const BRIEF_MAX = 15_000
const BRIEF_TOO_LONG = `Brief is too long (max ~15,000 characters). Please shorten or split the brief.`

export default function App() {
  const {
    file,
    fileContent,
    error: uploadError,
    isReady,
    handleFileDrop,
    handleFileSelect,
    clearFile,
    clearUploadError,
  } = useFileUpload()

  const [view, setView] = useState('upload')
  const [briefContent, setBriefContent] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleGenerate = useCallback(
    async (content) => {
      setError(null)
      if (typeof content === 'string' && content.length > BRIEF_MAX) {
        setError(BRIEF_TOO_LONG)
        setResult(null)
        setView('upload')
        return
      }
      setView('processing')
      setBriefContent(typeof content === 'string' ? content : null)
      try {
        const data = await generateTickets(content)
        setResult(data)
        setView('results')
      } catch (e) {
        setError(e?.message ?? 'Something went wrong.')
        setResult(null)
        setView('upload')
      }
    },
    [],
  )

  const handleReset = useCallback(() => {
    setView('upload')
    setBriefContent(null)
    setResult(null)
    setError(null)
    clearFile()
  }, [clearFile])

  const handleFileSelectWrapped = useCallback(
    (e) => {
      setError(null)
      setResult(null)
      handleFileSelect(e)
    },
    [handleFileSelect],
  )

  const handleFileDropWrapped = useCallback(
    (files) => {
      setError(null)
      setResult(null)
      handleFileDrop(files)
    },
    [handleFileDrop],
  )

  const clearFileWrapped = useCallback(() => {
    setError(null)
    setResult(null)
    clearFile()
  }, [clearFile])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6 lg:px-8">
          <p className="text-lg font-bold text-indigo-600">
            BriefFlow <span aria-hidden>⚡</span>
          </p>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-600 md:text-xs">
            Powered by GPT-4.1 mini
          </span>
        </div>
      </header>

      <main className="mx-auto min-h-0 max-w-6xl px-4 py-6 md:min-h-[calc(100vh-3.5rem)] md:px-6 md:py-8 lg:px-8">
        {view === 'upload' ? (
          <div
            key="upload"
            className="animate-fadeIn space-y-4 transition-opacity duration-300 ease-out"
          >
            <div className="mx-auto max-w-2xl space-y-3">
              {error ? (
                <ErrorAlert message={error} onDismiss={() => setError(null)} />
              ) : null}
              {uploadError ? (
                <ErrorAlert message={uploadError} onDismiss={clearUploadError} />
              ) : null}
            </div>
            <FileUpload
              file={file}
              fileContent={fileContent}
              isReady={isReady}
              handleFileDrop={handleFileDropWrapped}
              handleFileSelect={handleFileSelectWrapped}
              clearFile={clearFileWrapped}
              onGenerate={handleGenerate}
            />
            <BriefPreview content={fileContent} fileName={file?.name} />
          </div>
        ) : null}

        {view === 'processing' ? (
          <div
            key="processing"
            className="flex min-h-[70vh] animate-fadeIn flex-col items-center justify-center py-12 transition-opacity duration-300 ease-out md:min-h-[min(85vh,calc(100vh-5rem))]"
          >
            <LoadingState />
          </div>
        ) : null}

        {view === 'results' && result ? (
          <div
            key="results"
            className="animate-fadeIn transition-opacity duration-300 ease-out"
            aria-label={
              briefContent != null
                ? `Results for brief with ${briefContent.length} characters`
                : 'Results'
            }
          >
            <TicketBoard result={result} onReset={handleReset} />
          </div>
        ) : null}
      </main>
    </div>
  )
}
