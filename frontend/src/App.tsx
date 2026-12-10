import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Blog, { BlogPost } from './pages/Blog'
import Home from './pages/Home'
import Home1 from './pages/Home1'

/** Keeps links to the old /:stage/:topic URLs working. */
function LegacyLesson() {
  const { stageId, topicId } = useParams()
  return <Navigate to={`/home-1/${stageId}/${topicId}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:postId" element={<BlogPost />} />
      <Route path="/home-1/:stageId" element={<Home1 />} />
      <Route path="/home-1/:stageId/:topicId" element={<Home1 />} />
      <Route path="/:stageId/:topicId" element={<LegacyLesson />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
