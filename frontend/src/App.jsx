import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-brand-500/30">
        {/* Navigation */}
        <header className="p-6 md:px-12 border-b border-border-dark flex justify-between items-center bg-surface-dark/80 backdrop-blur-xl sticky top-0 z-50">
          <Link to="/" className="text-2xl font-black tracking-tight text-white hover:text-brand-400 transition-colors">
            Port<span className="text-brand-500">folio.</span>
          </Link>
          <nav className="flex gap-8 text-sm font-semibold tracking-wide text-gray-300">
            <Link to="/" className="hover:text-brand-400 transition-colors">Home</Link>
            <Link to="/projects" className="hover:text-brand-400 transition-colors">Projects</Link>
            <Link to="/about" className="hover:text-brand-400 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-brand-400 transition-colors">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>


        {/* Footer placeholder */}
        <footer className="p-8 border-t border-border-dark text-center text-sm text-gray-500">
          © {new Date().getFullYear()} My Portfolio. Built with React.
        </footer>
      </div>
    </Router>
  )
}

export default App
