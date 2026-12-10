import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { finalGoal, firstLesson, stages, writtenCount, type Stage } from '../frontend/src/content'
import './home.css'

const firstLessonPath = `/home-1/${firstLesson.stage.id}/${firstLesson.topic.id}`

function accentStyle(stage: Stage): CSSProperties {
  return { '--accent': stage.accent } as CSSProperties
}

function StageCard({ stage, index }: { stage: Stage; index: number }) {
  const ready = writtenCount(stage)
  return (
    <li>
      <Link className="stage" to={`/home-1/${stage.id}`} style={accentStyle(stage)}>
        <span className="stage-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="stage-head">
          <span className="stage-title">{stage.title}</span>
          <span className="stage-duration">{stage.duration}</span>
        </span>
        <span className="stage-blurb">{stage.blurb}</span>
        <span className="stage-topics">
          {stage.topics.map((topic) => (
            <span key={topic.id} className="stage-topic">{topic.title}</span>
          ))}
        </span>
        <span className="stage-foot">
          {ready ? `${ready} ${ready === 1 ? 'lesson' : 'lessons'} written` : 'Lessons planned'}
          <span className="stage-open">Open</span>
        </span>
      </Link>
    </li>
  )
}

export default function Home() {
  return (
    <div className="home">
      <header className="top">
        <Link className="mark" to="/">
          <img className="mark-badge" src="https://github.com/zamanrahimi.png?size=128" alt="Sam ZRahimi" />
          Sam ZRahimi
        </Link>
        <nav>
          <a href="#roadmap">Roadmap</a>
          <a href="#goal">Final goal</a>
          <Link className="start" to={firstLessonPath}>Start learning</Link>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">A personal learning website</p>
        <h1>
          Complete <span>AI Engineer</span> Roadmap
        </h1>
        <p className="lede">
          The whole path in one place, from writing Python to shipping an AI product. Open a stage to see its
          topics, and read the lessons that are written so far.
        </p>
        <div className="hero-actions">
          <Link className="start" to={firstLessonPath}>Start with {firstLesson.topic.title}</Link>
          <a className="ghost" href="#roadmap">Browse the roadmap</a>
        </div>
      </section>

      <section className="roadmap" id="roadmap">
        <h2>The learning path</h2>
        <p className="section-note">{stages.length} stages, in the order they build on each other.</p>
        <ol className="stages">
          {stages.map((stage, index) => (
            <StageCard key={stage.id} stage={stage} index={index} />
          ))}
        </ol>
      </section>

      <section className="goal" id="goal">
        <h2>Final goal</h2>
        <ol className="goal-chain">
          {finalGoal.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <footer className="site-footer">
        <p>A personal learning website, written while working through the roadmap.</p>
        <nav aria-label="Roadmap stages">
          <h2>Stages</h2>
          <ul>
            {stages.map((stage) => (
              <li key={stage.id}>
                <Link to={`/home-1/${stage.id}`}>{stage.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </div>
  )
}
