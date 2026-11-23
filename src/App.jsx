import Hero from './components/Hero'
import { Footer, Header, StickyCta } from './components/Layout'
import { Audience, Curriculum, Faq, Final, Format, Formats, Outcomes, Teachers, Why } from './components/Sections'

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Formats />
        <Audience />
        <Why />
        <Curriculum />
        <Format />
        <Teachers />
        <Outcomes />
        <Faq />
        <Final />
      </main>
      <Footer />
      <StickyCta />
    </div>
  )
}
