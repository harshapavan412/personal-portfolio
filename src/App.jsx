import Preloader from './components/Preloader'
import ShaderBG from './components/ShaderBG'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Marquee } from './components/UI'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import { Education, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <Preloader />
      <ShaderBG />
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </>
  )
}
