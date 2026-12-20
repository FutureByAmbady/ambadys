import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { portfolio } from './data/portfolio'
import './styles/tokens.css'
import './App.css'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero portfolio={portfolio} />
        <About portfolio={portfolio} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <Experience portfolio={portfolio} />
        <Contact portfolio={portfolio} />
      </main>
      <Footer name={portfolio.name} />
    </>
  )
}

export default App
