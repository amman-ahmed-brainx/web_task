export function buildExportPayload({ aiResult, uploadedFileName, briefContent }) {
  return {
    exportedAt: new Date().toISOString(),
    sourceFile: uploadedFileName ?? null,
    briefPreview: typeof briefContent === 'string' ? briefContent.slice(0, 4000) : '',
    aiResult: aiResult ?? null,
  }
}

export function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function copyJsonToClipboard(data) {
  await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
}

function escapeCell(s) {
  return String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ')
}

function normalizeType(type) {
  if (typeof type !== 'string') return '—'
  return type.split('|')[0].trim()
}

function normalizePriority(p) {
  if (typeof p !== 'string') return '—'
  return p.split('|')[0].trim()
}

export function exportAsMarkdown(result) {
  if (!result || typeof result !== 'object') return

  let md = ''

  if (result.status === 'clarification_needed') {
    md += '# Clarification needed\n\n'
    if (result.summary) md += `${result.summary}\n\n`
    const qs = Array.isArray(result.clarificationQuestions) ? result.clarificationQuestions : []
    qs.forEach((q, i) => {
      if (typeof q === 'string') {
        md += `## ${i + 1}. Question\n\n${q}\n\n`
        return
      }
      md += `## ${q.id || i + 1} — ${q.category || 'Question'}\n\n`
      md += `${q.question || ''}\n\n`
      if (q.whyItMatters) md += `*Why it matters:* ${q.whyItMatters}\n\n`
    })
  } else if (result.status === 'success') {
    md += '# Project Overview\n\n'
    md += `${result.projectOverview || '_No overview._'}\n\n`
    const stack = Array.isArray(result.techStack) ? result.techStack : []
    if (stack.length) {
      md += 'Tech stack: '
      md += stack.map((t) => `\`${t}\``).join(', ')
      md += '\n\n'
    }
    if (result.totalEstimate) {
      md += `**Estimate:** ${result.totalEstimate}\n\n`
    }

    const epics = Array.isArray(result.epics) ? result.epics : []
    epics.forEach((epic) => {
      md += `## ${epic.title || 'Epic'}\n\n`
      if (epic.id) md += `*${epic.id}*\n\n`
      if (epic.description) md += `${epic.description}\n\n`
      const tickets = Array.isArray(epic.tickets) ? epic.tickets : []
      tickets.forEach((ticket) => {
        md += `### ${ticket.title || 'Ticket'}\n\n`
        const type = normalizeType(ticket.type)
        const priority = normalizePriority(ticket.priority)
        const pts =
          typeof ticket.storyPoints === 'number' ? String(ticket.storyPoints) : '—'
        md += '| Field | Value |\n| --- | --- |\n'
        md += `| Type | ${escapeCell(type)} |\n`
        md += `| Priority | ${escapeCell(priority)} |\n`
        md += `| Story points | ${escapeCell(pts)} |\n\n`
        md += '**Description**\n\n'
        md += `${ticket.description || '_None._'}\n\n`
        const ac = Array.isArray(ticket.acceptanceCriteria) ? ticket.acceptanceCriteria : []
        if (ac.length) {
          md += '**Acceptance criteria**\n\n'
          ac.forEach((line) => {
            md += `[ ] ${line}\n`
          })
          md += '\n'
        }
        if (ticket.technicalNotes) {
          md += `> ${String(ticket.technicalNotes).split('\n').join('\n> ')}\n\n`
        }
        const deps = Array.isArray(ticket.dependencies) ? ticket.dependencies : []
        if (deps.length) {
          md += `**Dependencies:** ${deps.map((d) => `\`${d}\``).join(', ')}\n\n`
        }
      })
    })
  } else {
    md += `# Export\n\n\`\`\`json\n${JSON.stringify(result, null, 2)}\n\`\`\`\n`
  }

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'tickets-export.md'
  anchor.rel = 'noopener'
  anchor.click()
  URL.revokeObjectURL(url)
}
