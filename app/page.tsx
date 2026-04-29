import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { GallerySection } from "@/components/gallery-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { FloatingButtons } from "@/components/floating-buttons"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <GallerySection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
