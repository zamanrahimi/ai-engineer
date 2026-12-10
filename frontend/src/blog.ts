/**
 * The blog reads every dated markdown file in tutorials/blog. Adding a post
 * means adding a file there — see tutorials/blog/README.md for the format.
 */

const sources = import.meta.glob('../../tutorials/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const imageUrls = import.meta.glob('../../tutorials/blog/images/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

/** Images are listed by filename in a post, so index them that way. */
const images: Record<string, string> = {}
for (const [path, url] of Object.entries(imageUrls)) {
  images[path.slice(path.lastIndexOf('/') + 1)] = url
}

export type Post = {
  id: string
  /** Set on an article. A post without one is shown in full in the feed. */
  title?: string
  date: string
  body: string
  images: string[]
}

const FILENAME = /(\d{4}-\d{2}-\d{2})-(.+)\.md$/
const SETTING = /^-\s+(title|images):\s*(.+)$/

function parse(body: string) {
  const lines = body.split(/\r?\n/)
  const settings: Record<string, string> = {}
  let start = 0

  for (; start < lines.length; start += 1) {
    const line = lines[start].trim()
    if (!line) continue
    const match = SETTING.exec(line)
    if (!match) break
    settings[match[1]] = match[2].trim()
  }

  return { settings, body: lines.slice(start).join('\n').trim() }
}

export const posts: Post[] = Object.entries(sources)
  .map(([path, source]): Post | undefined => {
    const name = FILENAME.exec(path.slice(path.lastIndexOf('/') + 1))
    if (!name) return undefined
    const { settings, body } = parse(source)
    return {
      id: name[2],
      date: name[1],
      title: settings.title,
      body,
      images: (settings.images ?? '')
        .split(',')
        .map((item) => images[item.trim()])
        .filter(Boolean),
    }
  })
  .filter((post): post is Post => Boolean(post))
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1))

export function findPost(postId?: string): Post | undefined {
  return posts.find((post) => post.id === postId)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function readableDate(date: string): string {
  const [year, month, day] = date.split('-')
  const name = MONTHS[Number(month) - 1]
  return name ? `${name} ${Number(day)}, ${year}` : date
}

/** The opening of an article, for its card in the feed. */
export function excerpt(body: string, limit = 220): string {
  const text = body
    .split(/\n{2,}/)
    .filter((block) => !/^#{1,6}\s/.test(block.trim()))
    .map((block) => block.replace(/[*_`>]/g, '').replace(/\s+/g, ' ').trim())
    .find((block) => block.length > 0)
  if (!text) return ''
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text
}
