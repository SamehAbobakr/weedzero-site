import Seo from '../components/Seo.jsx'
import Hero from '../sections/Hero.jsx'
import AboutPreview from '../sections/AboutPreview.jsx'
import ProjectPreview from '../sections/ProjectPreview.jsx'
import FeaturedMedia from '../sections/FeaturedMedia.jsx'
import FaqSection from '../sections/FaqSection.jsx'

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <AboutPreview />
      <ProjectPreview />
      <FeaturedMedia />
      <FaqSection />
    </>
  )
}
