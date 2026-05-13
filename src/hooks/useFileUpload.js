import { useCallback, useState } from 'react'
import { EMPTY_MESSAGE, readFileContent, validateFile } from '../utils/fileValidator.js'

export function useFileUpload() {
  const [file, setFile] = useState(null)
  const [fileContent, setFileContent] = useState('')
  const [error, setError] = useState(null)

  const ingest = useCallback(async (candidate) => {
    setError(null)
    const result = validateFile(candidate)
    if (!result.valid) {
      setFile(null)
      setFileContent('')
      setError(result.error)
      return
    }
    try {
      const text = await readFileContent(candidate)
      if (!text.trim()) {
        setFile(null)
        setFileContent('')
        setError(EMPTY_MESSAGE)
        return
      }
      setFile(candidate)
      setFileContent(text)
    } catch (e) {
      setFile(null)
      setFileContent('')
      setError(e?.message ?? 'Could not read the file.')
    }
  }, [])

  const handleFileDrop = useCallback(
    (files) => {
      if (!files?.length) return
      void ingest(files[0])
    },
    [ingest],
  )

  const handleFileSelect = useCallback(
    (e) => {
      const next = e.target.files?.[0]
      e.target.value = ''
      if (next) void ingest(next)
    },
    [ingest],
  )

  const clearFile = useCallback(() => {
    setFile(null)
    setFileContent('')
    setError(null)
  }, [])

  const isReady = Boolean(file && fileContent.trim().length > 0)

  const clearUploadError = useCallback(() => {
    setError(null)
  }, [])

  return {
    file,
    fileContent,
    error,
    isReady,
    handleFileDrop,
    handleFileSelect,
    clearFile,
    clearUploadError,
  }
}
