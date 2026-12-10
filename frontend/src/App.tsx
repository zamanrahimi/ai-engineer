import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import { categories, findTopic, slug, subtopics } from './content'
import Home from './Home'

function headingText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(headingText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    return headingText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}

function Article() {
  const { categoryId, topicId } = useParams()
  const { category, topic } = findTopic(categoryId, topicId)
  const sections = useMemo(() => subtopics(topic.body), [topic.body])
  const [menuOpen, setMenuOpen] = useState(false)
  const contentRef = useRef<HTMLElement>(null)
  const headingCounts = new Map<string, number>()

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0)
  }, [topic.id])

  const nextHeadingId = (children: ReactNode) => {
    const base = slug(headingText(children)) || 'section'
    const count = headingCounts.get(base) ?? 0
    headingCounts.set(base, count + 1)
    return count ? `${base}-${count + 1}` : base
  }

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
      </header>
      <div className="body">
        <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
          {categories.map((item) => (
            <section key={item.id} className="category">
              <h2>{item.title}</h2>
              <ul>
                {item.topics.map((entry) => {
                  const active = item.id === category.id && entry.id === topic.id
                  return (
                    <li key={entry.id}>
                      <NavLink to={`/${item.id}/${entry.id}`} className={active ? 'active' : undefined} onClick={closeMenu}>
                        {entry.title}
                      </NavLink>
                      {active ? (
                        <ul className="subtopics">
                          {sections.map((section) => (
                            <li key={section.id} className={section.level === 3 ? 'nested' : undefined}>
                              <button type="button" onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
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
          ))}
        </aside>
        <main className="content" ref={contentRef}>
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
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:categoryId/:topicId" element={<Article />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
