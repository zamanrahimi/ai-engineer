import homeSource from '../../tutorials/home/home.md?raw'
import who from '../../tutorials/1.introduction/1-what-is-ai-engineer.md?raw'
import journey from '../../tutorials/1.introduction/1.1-ai-journey.md?raw'
import rise from '../../tutorials/1.introduction/2-the-rise-of-ai-engineering.md?raw'
import language from '../../tutorials/1.introduction/3-from-lang-to-larg-lang.md?raw'
import llms from '../../tutorials/1.introduction/4-from-llms-to-foundation-model.md?raw'
import fromFm from '../../tutorials/1.introduction/5-from-fm-to-ai-engineering.md?raw'
import useCases from '../../tutorials/1.introduction/6-fm-use-case.md?raw'
import planning from '../../tutorials/1.introduction/7-plan-ai-applications.md?raw'
import stack from '../../tutorials/1.introduction/8-ai-engineering-stack.md?raw'
import versus from '../../tutorials/1.introduction/9-ai-engineer-vs-ml-engineer.md?raw'
import summary from '../../tutorials/2.ai-foundation-model/1.chapter2_summary.md?raw'
import whatIsFm from '../../tutorials/2.ai-foundation-model/2.what_is_fm_model.md?raw'

/**
 * Which lesson belongs to which topic, keyed by "<stage id>/<topic id>".
 * The roadmap itself is written in tutorials/home/home.md; this map only
 * attaches the lesson files, which have to be imported statically.
 */
const lessons: Record<string, string> = {
  'introduction/who-is-an-ai-engineer': who,
  'introduction/ai-journey': journey,
  'introduction/the-rise-of-ai-engineering': rise,
  'introduction/from-language-models-to-llms': language,
  'introduction/from-llms-to-foundation-models': llms,
  'introduction/from-foundation-models-to-ai-engineering': fromFm,
  'introduction/foundation-model-use-cases': useCases,
  'introduction/planning-ai-applications': planning,
  'introduction/the-ai-engineering-stack': stack,
  'introduction/ai-engineering-vs-ml-engineering': versus,
  'foundation-models/summary': summary,
  'foundation-models/what-is-a-foundation-model': whatIsFm,
}

export type Topic = {
  id: string
  title: string
  /** The lesson itself. Topics on the roadmap that are not written yet have no body. */
  body?: string
  summary?: string
}

export type Stage = {
  id: string
  title: string
  duration: string
  accent: string
  blurb: string
  topics: Topic[]
}

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/* ---------- reading tutorials/home/home.md ---------- */

const EXPLICIT_ID = /\s*\{#([\w-]+)\}\s*$/
const BULLET = /^-\s+(.+)$/
/** A "- key: value" settings bullet. Topic bullets start with a capital. */
const SETTING = /^([a-z][\w-]*):\s*(.+)$/

type Section = { title: string; id?: string; lines: string[] }

function splitSections(markdown: string) {
  const intro: string[] = []
  const sections: Section[] = []
  let current: Section | null = null
  let inComment = false

  for (const line of markdown.split(/\r?\n/)) {
    if (inComment) {
      if (line.includes('-->')) inComment = false
      continue
    }
    if (line.trimStart().startsWith('<!--')) {
      if (!line.includes('-->')) inComment = true
      continue
    }
    const heading = /^##\s+(.+)$/.exec(line)
    if (heading) {
      const raw = heading[1].trim()
      const explicit = EXPLICIT_ID.exec(raw)
      const title = raw.replace(EXPLICIT_ID, '').trim()
      current = { title, id: explicit?.[1], lines: [] }
      sections.push(current)
      continue
    }
    ;(current ?? { lines: intro }).lines.push(line)
  }
  return { intro, sections }
}

function bullets(lines: string[]): string[] {
  return lines
    .map((line) => BULLET.exec(line.trim())?.[1].trim())
    .filter((item): item is string => Boolean(item))
}

function settings(lines: string[]): Record<string, string> {
  const found: Record<string, string> = {}
  for (const item of bullets(lines)) {
    const match = SETTING.exec(item)
    if (match) found[match[1].toLowerCase()] = match[2].trim()
  }
  return found
}

/** The first line that is neither blank, a bullet, nor a heading. */
function paragraph(lines: string[]): string {
  for (const line of lines) {
    const text = line.trim()
    if (!text || text.startsWith('-') || text.startsWith('#')) continue
    return text
  }
  return ''
}

function parseTopics(lines: string[], stageId: string): Topic[] {
  return bullets(lines).map((item) => {
    const split = item.indexOf(': ')
    const title = (split === -1 ? item : item.slice(0, split)).trim()
    const summary = split === -1 ? undefined : item.slice(split + 2).trim()
    const id = slug(title)
    return { id, title, summary, body: lessons[`${stageId}/${id}`] }
  })
}

function parseHome(markdown: string) {
  const { intro, sections } = splitSections(markdown)
  const meta = settings(intro)
  const title = /^#\s+(.+)$/m.exec(intro.join('\n'))?.[1].trim() ?? 'AI Engineer Roadmap'

  const stages: Stage[] = []
  let finalGoal: string[] = []

  for (const section of sections) {
    if (section.title.toLowerCase() === 'final goal') {
      finalGoal = bullets(section.lines)
      continue
    }
    const topicsAt = section.lines.findIndex((line) => /^###\s+/.test(line.trim()))
    const head = topicsAt === -1 ? section.lines : section.lines.slice(0, topicsAt)
    const tail = topicsAt === -1 ? [] : section.lines.slice(topicsAt + 1)
    const options = settings(head)
    const id = section.id ?? slug(section.title)
    stages.push({
      id,
      title: section.title,
      duration: options.duration ?? '',
      accent: options.accent ?? '#22d3ee',
      blurb: paragraph(head),
      topics: parseTopics(tail, id),
    })
  }

  return { hero: { title, eyebrow: meta.eyebrow ?? '', lede: meta.lede ?? '' }, stages, finalGoal }
}

const home = parseHome(homeSource)

/** The heading of the home page, where *stars* mark the highlighted words. */
export const hero = home.hero

/** The roadmap, in the order it is written in home.md. */
export const stages = home.stages

/** The chain along the bottom of the roadmap. */
export const finalGoal = home.finalGoal

if (import.meta.env.DEV) {
  const wired = new Set(stages.flatMap((stage) => stage.topics.map((topic) => `${stage.id}/${topic.id}`)))
  for (const key of Object.keys(lessons)) {
    if (!wired.has(key)) console.warn(`[content] lesson "${key}" matches no topic in tutorials/home/home.md`)
  }
}

/* ---------- lookups used by the pages ---------- */

export function findStage(stageId?: string): Stage | undefined {
  return stages.find((item) => item.id === stageId)
}

export function findTopic(stage: Stage, topicId?: string): Topic | undefined {
  return stage.topics.find((item) => item.id === topicId)
}

/** Lessons that are written, as opposed to roadmap entries that are still planned. */
export function writtenCount(stage: Stage): number {
  return stage.topics.filter((topic) => topic.body).length
}

export const firstLesson = (() => {
  for (const stage of stages) {
    const topic = stage.topics.find((item) => item.body)
    if (topic) return { stage, topic }
  }
  return { stage: stages[0], topic: stages[0].topics[0] }
})()

export type Subtopic = { id: string; title: string; level: 2 | 3 }

export function subtopics(markdown?: string): Subtopic[] {
  if (!markdown) return []
  const seen = new Map<string, number>()
  const items: Subtopic[] = []
  for (const line of markdown.split(/\r?\n/)) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const title = match[2].replace(/[*_`]/g, '').trim()
    const base = slug(title) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    items.push({
      id: count ? `${base}-${count + 1}` : base,
      title,
      level: match[1].length as 2 | 3,
    })
  }
  return items
}
