import PromoBanner from './components/PromoBanner.jsx'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import ArtistGallery from './components/ArtistGallery.jsx'
import PiercingSection from './components/PiercingSection.jsx'
import AftercareSection from './components/AftercareSection.jsx'
import ContactSection from './components/ContactSection.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <PromoBanner />
      <Navbar />

      <main className="relative">
        <HeroSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <ArtistGallery />
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <PiercingSection />
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <AftercareSection />
        <ContactSection />
      </main>
    </div>
  )
}
