import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import { LoadingBlock } from './components/States.jsx'

// Home is eager (first paint); the rest are split into separate chunks.
const About = lazy(() => import('./pages/About.jsx'))
const HowItWorks = lazy(() => import('./pages/HowItWorks.jsx'))
const Components = lazy(() => import('./pages/Components.jsx'))
const Team = lazy(() => import('./pages/Team.jsx'))
const Timeline = lazy(() => import('./pages/Timeline.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Documentation = lazy(() => import('./pages/Documentation.jsx'))
const Challenges = lazy(() => import('./pages/Challenges.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="components" element={<Components />} />
          <Route path="team" element={<Team />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="documentation" element={<Documentation />} />
          <Route path="challenges" element={<Challenges />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
