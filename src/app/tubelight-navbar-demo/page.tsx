import { NavBarDemo } from "@/components/ui/navbar-demo"

export default function TubelightNavbarDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Content sections to demonstrate navigation */}
      <section id="home" className="h-screen flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">Home</h1>
          <p className="text-xl text-gray-300">Welcome to the tubelight navbar demo</p>
        </div>
      </section>
      
      <section id="about" className="h-screen flex items-center justify-center bg-black/20">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">About</h1>
          <p className="text-xl text-gray-300">Learn more about our services</p>
        </div>
      </section>
      
      <section id="projects" className="h-screen flex items-center justify-center bg-black/40">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-gray-300">Explore our latest work</p>
        </div>
      </section>
      
      <section id="resume" className="h-screen flex items-center justify-center bg-black/60">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">Resume</h1>
          <p className="text-xl text-gray-300">View our experience and skills</p>
        </div>
      </section>
      
      {/* The tubelight navbar */}
      <NavBarDemo />
    </div>
  )
}
