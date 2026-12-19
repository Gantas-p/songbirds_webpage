import { Seo, StructuredData } from './seo/Seo'
import SiteHeader from './components/SiteHeader'
import Hero from './components/Hero'
import Circles from './components/Circles'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Seo />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Circles />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StructuredData />
    </>
  )
}
