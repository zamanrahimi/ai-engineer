import { Link } from 'react-router-dom'
import { categories, type Topic } from './content'
import './home.css'

const notes: Record<string, string> = {
  'who-is-an-ai-engineer': 'Builds applications on foundation models and makes them useful in real products.',
  'ai-journey': 'The path from a language model, to a large one, to a foundation model, to the engineering.',
  'the-rise-of-ai-engineering': 'Why companies hire people who put models into apps, not only people who train them.',
  'from-language-models-to-llms': 'How a model that predicts the next word grew into a large language model.',
  'from-llms-to-foundation-models': 'What changed when those models started covering more than text.',
  'from-foundation-models-to-ai-engineering': 'The step from a general model to an application someone can use.',
  'foundation-model-use-cases': 'The jobs these models are already doing in products.',
  'planning-ai-applications': 'How to plan a project before writing the first prompt.',
  'the-ai-engineering-stack': 'The layers you actually work in, from the model to the product.',
  'ai-engineering-vs-ml-engineering': 'How this role sits next to machine learning and full-stack work.',
  summary: 'A short map of training data, modeling, post-training, and sampling.',
  'what-is-a-foundation-model': 'What a foundation model is, and how it is trained, tuned, and sampled.',
}

const first = categories[0].topics[0]
const firstPath = `/${categories[0].id}/${first.id}`

function LessonCard({ categoryId, topic, kind }: { categoryId: string; topic: Topic; kind: string }) {
  return (
    <Link className="course-card" to={`/${categoryId}/${topic.id}`}>
      <span className="course-kind">{kind}</span>
      <h3>{topic.title}</h3>
      <p>{notes[topic.id]}</p>
    </Link>
  )
}

export default function Home() {
  return (
    <div className="home">
      <div className="announce">
        <Link to={firstPath}>New lessons. Start with {first.title}</Link>
      </div>
      <header className="top">
        <Link className="mark" to="/">
          <img className="mark-badge" src="https://github.com/zamanrahimi.png?size=128" alt="Sam ZRahimi" />
          Sam ZRahimi
        </Link>
        <nav>
          <a href="#courses">Lessons</a>
          <a href="#path">Tracks</a>
          <Link className="start" to={firstPath}>Start</Link>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">// AI engineering, from the lessons</p>
        <h1>Learn to build with AI engineering skills</h1>
        <p className="lede">
          Read the lessons in order. They start with the role, follow the path from language models to foundation models, and stop where the application work begins.
        </p>
        <div className="hero-actions">
          <Link className="start" to={firstPath}>Start the first lesson</Link>
          <a className="ghost" href="#courses">Browse lessons</a>
        </div>
      </section>

      <section className="quote-wrap">
        <blockquote>
          <p>An AI engineer builds applications on top of foundation models. The work is to make the model useful, not to train it from scratch.</p>
          <footer>From the first lesson, Who is an AI Engineer</footer>
        </blockquote>
      </section>

      <section className="steps">
        <p className="eyebrow light">// How these lessons work</p>
        <h2>Explore, learn, build a habit</h2>
        <p className="lede light">Twelve short lessons. Two tracks. Open one and read it through.</p>
        <ol>
          <li><span>01</span> Start with who an AI engineer is, and what the job is for.</li>
          <li><span>02</span> Follow the path from language models to foundation models.</li>
          <li><span>03</span> Read a lesson straight through, then come back for the next one.</li>
        </ol>
      </section>

      <section className="courses" id="courses">
        <p className="eyebrow">// Lessons</p>
        <h2>Browse the lessons</h2>
        {categories.map((category) => (
          <div key={category.id} className="track">
            <h3>{category.title}</h3>
            <div className="cards">
              {category.topics.map((topic) => (
                <LessonCard key={topic.id} categoryId={category.id} topic={topic} kind={category.title} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="path" id="path">
        <div>
          <p className="eyebrow">// A place to begin</p>
          <h2>Start your AI journey</h2>
          <p>The introduction is the long track. Foundation models is the second. Take them in that order.</p>
          <Link className="start" to={firstPath}>Open the first lesson</Link>
        </div>
        <ol>
          {categories.map((category, index) => (
            <li key={category.id}>
              <span>0{index + 1}</span>
              <Link to={`/${category.id}/${category.topics[0].id}`}>
                <strong>{category.title}</strong>
                <em>{category.topics.length} lessons</em>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <footer className="site-footer">
        <p>Lessons for learning AI engineering.</p>
        <nav aria-label="Lessons">
          <h2>Lessons</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/${category.id}/${category.topics[0].id}`}>{category.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </div>
  )
}
