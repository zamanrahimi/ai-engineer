import ReactMarkdown from 'react-markdown'
import { Link, Navigate, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import SiteHeader from '../components/SiteHeader'
import { excerpt, findPost, posts, readableDate, type Post } from '../blog'
import './blog.css'

const AVATAR = 'https://github.com/zamanrahimi.png?size=128'
const NAME = 'Sam ZRahimi'
const HANDLE = '@zamanrahimi'

function Nav() {
  return (
    <>
      <Link to="/">Roadmap</Link>
      <Link className="here keep" to="/blog">Blog</Link>
    </>
  )
}

function Images({ images, alt }: { images: string[]; alt: string }) {
  if (!images.length) return null
  return (
    <div className={`post-images count-${Math.min(images.length, 4)}`}>
      {images.slice(0, 4).map((src, index) => (
        <img key={src} src={src} alt={index === 0 ? alt : ''} loading="lazy" />
      ))}
    </div>
  )
}

/** LinkedIn's own embed, so the post reads exactly as it does there. */
function LinkedInPost({ urn, height }: { urn: string; height?: number }) {
  return (
    <div className="post-embed">
      <iframe
        src={`https://www.linkedin.com/embed/feed/update/${urn}`}
        height={height ?? 580}
        title="LinkedIn post"
        allowFullScreen
        loading="lazy"
      />
      <a
        className="post-open"
        href={`https://www.linkedin.com/feed/update/${urn}/`}
        target="_blank"
        rel="noreferrer"
      >
        View on LinkedIn
      </a>
    </div>
  )
}

function Byline({ date }: { date?: string }) {
  return (
    <p className="post-byline">
      <strong>{NAME}</strong>
      <span>{HANDLE}</span>
      {date ? (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={date}>{readableDate(date)}</time>
        </>
      ) : null}
    </p>
  )
}

/** One entry in the feed. Articles are summarised, short posts are shown whole. */
function FeedPost({ post }: { post: Post }) {
  return (
    <article className="post">
      <img className="post-avatar" src={AVATAR} alt="" />
      <div className="post-main">
        <Byline date={post.date} />
        {post.title ? (
          <>
            <h2 className="post-title">
              <Link to={`/blog/${post.id}`}>{post.title}</Link>
            </h2>
            {post.body ? <p className="post-excerpt">{excerpt(post.body)}</p> : null}
          </>
        ) : post.body ? (
          <div className="post-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
          </div>
        ) : null}
        {post.linkedin ? <LinkedInPost urn={post.linkedin} height={post.embedHeight} /> : null}
        <Images images={post.images} alt={post.title ?? 'Attached image'} />
        <Link className="post-open" to={`/blog/${post.id}`}>
          {post.title ? 'Read the article' : 'Open post'}
        </Link>
      </div>
    </article>
  )
}

export function BlogPost() {
  const { postId } = useParams()
  const post = findPost(postId)
  if (!post) return <Navigate to="/blog" replace />

  return (
    <div className="blog">
      <SiteHeader>
        <Nav />
      </SiteHeader>
      <main className="feed">
        <div className="feed-head">
          <Link className="feed-back" to="/blog">Back to the blog</Link>
        </div>
        <article className="post single">
          <img className="post-avatar" src={AVATAR} alt="" />
          <div className="post-main">
            <Byline date={post.date} />
            {post.title ? <h1 className="post-title">{post.title}</h1> : null}
            {post.body ? (
              <div className="post-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
              </div>
            ) : null}
            {post.linkedin ? <LinkedInPost urn={post.linkedin} height={post.embedHeight} /> : null}
            <Images images={post.images} alt={post.title ?? 'Attached image'} />
          </div>
        </article>
      </main>
    </div>
  )
}

export default function Blog() {
  return (
    <div className="blog">
      <SiteHeader>
        <Nav />
      </SiteHeader>
      <main className="feed">
        <div className="feed-head">
          <h1>Blog</h1>
          <p>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
        </div>
        {posts.length ? (
          <div className="posts">
            {posts.map((post) => (
              <FeedPost key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="feed-empty">
            No posts yet. Add a dated markdown file to tutorials/blog and it shows up here.
          </p>
        )}
      </main>
    </div>
  )
}
