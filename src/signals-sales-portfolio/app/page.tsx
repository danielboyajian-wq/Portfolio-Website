import NavBar from "@/components/NavBar"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Timeline from "@/components/Timeline"
import SuccessStories from "@/components/SuccessStories"
import Footer from "@/components/Footer"
import ScrollAnimations from "@/components/ScrollAnimations"
import FloatingProfile from "@/components/FloatingProfile"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <NavBar />
      <section id="hero" className="relative">
        <Hero />
      </section>
      <ScrollAnimations staggerDelay={0.15}>
        <section id="services" className="bg-white">
          <Services />
        </section>
      </ScrollAnimations>
      <ScrollAnimations staggerDelay={0.2}>
        <section id="timeline" className="bg-white">
          <Timeline />
        </section>
      </ScrollAnimations>
      <ScrollAnimations staggerDelay={0.12}>
        <section id="success-stories" className="bg-white">
          <SuccessStories />
        </section>
      </ScrollAnimations>
      <section id="contact">
        <Footer className="bg-white" />
      </section>
      
      {/* Floating Profile Component */}
      <FloatingProfile />
    </main>
  )
}