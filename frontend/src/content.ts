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

export type Topic = {
  id: string
  title: string
  body: string
}

export type Category = {
  id: string
  title: string
  topics: Topic[]
}

export const categories: Category[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    topics: [
      { id: 'who-is-an-ai-engineer', title: 'Who is an AI Engineer', body: who },
      { id: 'ai-journey', title: 'AI Journey', body: journey },
      { id: 'the-rise-of-ai-engineering', title: 'The Rise of AI Engineering', body: rise },
      { id: 'from-language-models-to-llms', title: 'From Language Models to LLMs', body: language },
      { id: 'from-llms-to-foundation-models', title: 'From LLMs to Foundation Models', body: llms },
      { id: 'from-foundation-models-to-ai-engineering', title: 'From Foundation Models to AI Engineering', body: fromFm },
      { id: 'foundation-model-use-cases', title: 'Foundation Model Use Cases', body: useCases },
      { id: 'planning-ai-applications', title: 'Planning AI Applications', body: planning },
      { id: 'the-ai-engineering-stack', title: 'The AI Engineering Stack', body: stack },
      { id: 'ai-engineering-vs-ml-engineering', title: 'AI Engineering vs ML Engineering', body: versus },
    ],
  },
  {
    id: 'foundation-models',
    title: 'Foundation Models',
    topics: [
      { id: 'summary', title: 'Summary', body: summary },
      { id: 'what-is-a-foundation-model', title: 'What Is a Foundation Model', body: whatIsFm },
    ],
  },
]

export function findTopic(categoryId?: string, topicId?: string): { category: Category; topic: Topic } {
  const category = categories.find((item) => item.id === categoryId) ?? categories[0]
  const topic = category.topics.find((item) => item.id === topicId) ?? category.topics[0]
  return { category, topic }
}

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export type Subtopic = { id: string; title: string; level: 2 | 3 }

export function subtopics(markdown: string): Subtopic[] {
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
