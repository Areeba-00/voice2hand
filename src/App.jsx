import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Industries from './pages/Industries'
import IndustryPage from './pages/IndustryPage'
import Solutions from './pages/Solutions'
import SolutionPage from './pages/SolutionPage'
import Technology from './pages/Technology'
import About from './pages/About'
import Contact from './pages/Contact'
import Placeholder from './pages/Placeholder'
import NotFound from './pages/NotFound'

/* Legal copy has to come from the company, not from us — these stay stubs. */
const LEGAL = [
  { path: 'privacy',       title: 'Privacy Policy' },
  { path: 'terms',         title: 'Terms & Conditions' },
  { path: 'accessibility', title: 'Accessibility Statement' },
]

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="industries" element={<Industries />} />
          <Route path="industries/:slug" element={<IndustryPage />} />

          <Route path="solutions" element={<Solutions />} />
          <Route path="solutions/:slug" element={<SolutionPage />} />

          <Route path="technology" element={<Technology />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          {LEGAL.map(l => (
            <Route
              key={l.path}
              path={l.path}
              element={<Placeholder kicker="Legal" title={l.title} />}
            />
          ))}

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
