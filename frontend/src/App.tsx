import { Routes, Route, Link } from 'react-router'
import Home from '@/pages/Home'
import MapPage from '@/pages/MapPage'
import Learn from '@/pages/Learn'
import Article from '@/pages/Article'
import Quiz from '@/pages/Quiz'

export default function App() {
  return (
    <div>
      <nav className="flex gap-4 p-4 border-b">
        <Link to="/">Главная</Link>
        <Link to="/map">Карта</Link>
        <Link to="/learn">Статьи и квизы</Link>
      </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/learn" element={<Learn />} />
      <Route path="/learn/article/:id" element={<Article />} />
      <Route path="/learn/quiz/:id" element={<Quiz />} />
    </Routes>
    </div>
  )
}