const MAX_BYTES = 512000

const EMPTY_MESSAGE =
  'The uploaded file is empty. Please upload a brief with content.'

export function validateFile(file) {
  if (!file || !(file instanceof File)) {
    return { valid: false, error: 'No file selected.' }
  }
  const lower = file.name.toLowerCase()
  if (!lower.endsWith('.md')) {
    return { valid: false, error: 'Only Markdown (.md) files are supported.' }
  }
  if (file.size > MAX_BYTES) {
    return { valid: false, error: 'File is too large. Maximum size is 500 KB.' }
  }
  if (file.size === 0) {
    return { valid: false, error: EMPTY_MESSAGE }
  }
  return { valid: true, error: null }
}

export { EMPTY_MESSAGE }

export function readFileContent(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(new Error('Could not read the file.'))
    reader.readAsText(file)
  })
}
