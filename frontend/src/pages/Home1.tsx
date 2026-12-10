import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import './home1.css'
import { findStage, findTopic, slug, stages, subtopics, type Stage, type Topic } from '../content'

function headingText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(headingText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    return headingText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}

function Lesson({ topic }: { topic: Topic }) {
  const headingCounts = new Map<string, number>()

  const nextHeadingId = (children: ReactNode) => {
    const base = slug(headingText(children)) || 'section'
    const count = headingCounts.get(base) ?? 0
    headingCounts.set(base, count + 1)
    return count ? `${base}-${count + 1}` : base
  }

  if (!topic.body) {
    return (
      <article>
        <h1>{topic.title}</h1>
        <p className="planned-note">
          This topic is on the roadmap, but the lesson is not written yet. Pick another topic from the menu on
          the left, or start with a stage that already has lessons.
        </p>
      </article>
    )
  }

  return (
    <article>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={nextHeadingId(children)}>{children}</h2>,
          h3: ({ children }) => <h3 id={nextHeadingId(children)}>{children}</h3>,
        }}
      >
        {topic.body}
      </ReactMarkdown>
    </article>
  )
}

function Overview({ stage }: { stage: Stage }) {
  return (
    <article className="overview">
      <p className="overview-eyebrow">Stage {String(stages.indexOf(stage) + 1).padStart(2, '0')} · {stage.duration}</p>
      <h1>{stage.title}</h1>
      <p className="overview-lede">{stage.blurb}</p>
      <h2 className="overview-heading">Main topics</h2>
      <ul className="topic-cards">
        {stage.topics.map((topic) => (
          <li key={topic.id}>
            <Link to={`/home-1/${stage.id}/${topic.id}`}>
              <strong>{topic.title}</strong>
              {topic.summary ? <span>{topic.summary}</span> : null}
              <em>{topic.body ? 'Read the lesson' : 'Planned'}</em>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Home1() {
  const { stageId, topicId } = useParams()
  const stage = findStage(stageId)
  const topic = stage ? findTopic(stage, topicId) : undefined
  const sections = useMemo(() => subtopics(topic?.body), [topic?.body])
  const [menuOpen, setMenuOpen] = useState(false)
  const contentRef = useRef<HTMLElement>(null)

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0)
  }, [stageId, topicId])

  if (!stage) return <Navigate to="/" replace />
  if (topicId && !topic) return <Navigate to={`/home-1/${stage.id}`} replace />

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app">
      <header className="header">
        <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          Menu
        </button>
        <Link className="brand" to="/">
          <img className="brand-avatar" src="https://github.com/zamanrahimi.png?size=128" alt="Sam ZRahimi" />
          Sam ZRahimi
        </Link>
        <Link className="back-link" to="/blog">Blog</Link>
        <Link className="back-link" to="/">All stages</Link>
      </header>
      <div className="body">
        <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
          <section className="category" style={{ '--stage-accent': stage.accent } as CSSProperties}>
            <h2>{stage.title}</h2>
            <NavLink className="stage-overview-link" to={`/home-1/${stage.id}`} end onClick={closeMenu}>
              Main topics
            </NavLink>
            <ul>
              {stage.topics.map((entry) => {
                const active = entry.id === topic?.id
                return (
                  <li key={entry.id}>
                    <NavLink
                      to={`/home-1/${stage.id}/${entry.id}`}
                      className={active ? 'active' : undefined}
                      onClick={closeMenu}
                    >
                      {entry.title}
                      {entry.body ? null : <span className="planned-dot" title="Not written yet" />}
                    </NavLink>
                    {active && sections.length ? (
                      <ul className="subtopics">
                        {sections.map((section) => (
                          <li key={section.id} className={section.level === 3 ? 'nested' : undefined}>
                            <button
                              type="button"
                              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            >
                              {section.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </section>
        </aside>
        <main className="content" ref={contentRef}>
          {topic ? <Lesson topic={topic} /> : <Overview stage={stage} />}
        </main>
      </div>
    </div>
  )
}
