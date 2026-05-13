import OpenAI from 'openai'
import { SYSTEM_PROMPT } from '../constants/systemPrompt.js'

const API_KEY_ERROR =
  'API key not configured. Add VITE_OPENAI_API_KEY to your .env file.'

function ensureApiKey() {
  const key = import.meta.env.VITE_OPENAI_API_KEY
  if (typeof key !== 'string' || key.trim() === '') {
    throw new Error(API_KEY_ERROR)
  }
}

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
})

function mapToUserError(err) {
  const status =
    typeof err?.status === 'number'
      ? err.status
      : typeof err?.response?.status === 'number'
        ? err.response.status
        : undefined
  if (status === 401 || err?.code === 'invalid_api_key') {
    return new Error('Invalid API key. Check your .env file.')
  }
  if (status === 429) {
    return new Error('Rate limit reached. Please wait a moment and try again.')
  }
  if (typeof status === 'number' && status >= 500) {
    return new Error('OpenAI service error. Please try again.')
  }
  const name = err?.name ?? ''
  const msg = String(err?.message ?? '')
  if (
    name === 'TypeError' ||
    /failed to fetch/i.test(msg) ||
    /network/i.test(msg) ||
    err?.cause?.code === 'ECONNREFUSED'
  ) {
    return new Error('Network error. Check your internet connection.')
  }
  return err instanceof Error ? err : new Error('Something went wrong.')
}

export async function generateTickets(briefContent) {
  ensureApiKey()

  if (typeof briefContent !== 'string' || briefContent.trim().length === 0) {
    throw new Error('No brief content provided')
  }

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4.1-mini',
      max_tokens: 4000,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Process this client brief and return the JSON output:\n\n${briefContent}`,
        },
      ],
    })

    const text = completion.choices[0]?.message?.content
    if (!text) {
      throw new Error('OpenAI service error. Please try again.')
    }

    let parsed
    try {
      parsed = JSON.parse(text)
    } catch {
      throw new Error('AI returned an unexpected response format.')
    }

    if (!parsed || typeof parsed !== 'object' || !('status' in parsed)) {
      throw new Error('AI returned an unexpected response format.')
    }

    return parsed
  } catch (err) {
    if (err?.message === API_KEY_ERROR || err?.message === 'No brief content provided') {
      throw err
    }
    if (
      err?.message === 'AI returned an unexpected response format.' ||
      err?.message === 'OpenAI service error. Please try again.'
    ) {
      throw err
    }
    throw mapToUserError(err)
  }
}
