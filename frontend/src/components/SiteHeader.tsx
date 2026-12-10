import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './site-header.css'

/** The header on the dark pages. Nav links are passed in by each page. */
export default function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="top">
      <Link className="mark" to="/">
        <img className="mark-badge" src="https://github.com/zamanrahimi.png?size=128" alt="Sam ZRahimi" />
        Sam ZRahimi
      </Link>
      <nav>{children}</nav>
    </header>
  )
}
