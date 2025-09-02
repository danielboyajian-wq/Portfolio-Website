import Timeline from "../../components/Timeline"

const timelineData = [
  {
    title: "Hook Discovery",
    description: "We launch 40–50 hooks across unique angles and USPs in CTR campaigns to quickly uncover which messages capture attention and drive engagement."
  },
  {
    title: "Conversion Validation", 
    description: "Winning hooks graduate into conversion campaigns, where we test them across creatives to pinpoint the combinations that drive the highest purchase volume."
  },
  {
    title: "Offer & Landing Page Optimization",
    description: "If AOV is limiting scale, we refine the offer and optimize landing pages to increase average order value and maximize long-term customer value."
  }
]

export default function TimelineExample() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-foreground mb-6">
            Minimal Timeline Component
          </h1>
          <p className="font-sans text-muted-foreground text-xl max-w-2xl mx-auto">
            Clean, crisp design with subtle interactions and premium portfolio styling
          </p>
        </div>
      </section>

      {/* Timeline Component */}
      <Timeline 
        data={timelineData}
        title="My Process"
        subtitle="A systematic approach to scaling your business through data-driven optimization"
      />

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-foreground">
            Design Features
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-xl text-foreground">Minimal Design</h3>
              <p className="font-sans text-muted-foreground">
                Clean, uncluttered layout with subtle visual elements. No large vertical lines or heavy borders - just elegant typography and spacing.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-xl text-foreground">Interactive Elements</h3>
              <p className="font-sans text-muted-foreground">
                Smooth hover effects with scale animations and color transitions. Tactile feedback on mobile with tap animations.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-xl text-foreground">SSR Safe</h3>
              <p className="font-sans text-muted-foreground">
                No complex DOM refs or scroll-dependent hooks. Pure client-side animations that work seamlessly with Next.js 15+.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-xl text-foreground">Premium Styling</h3>
              <p className="font-sans text-muted-foreground">
                ShadCN UI conventions with proper design tokens. Space Grotesk headings, Inter body text, and elegant color transitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Code Preview */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-8 text-center text-foreground">
            Implementation
          </h2>
          <div className="bg-muted rounded-lg p-6 border">
            <pre className="text-sm text-muted-foreground overflow-x-auto">
{`import Timeline from "@/components/Timeline"

const timelineData = [
  {
    title: "Hook Discovery",
    description: "We launch 40–50 hooks across unique angles..."
  },
  {
    title: "Conversion Validation", 
    description: "Winning hooks graduate into conversion campaigns..."
  },
  {
    title: "Offer & Landing Page Optimization",
    description: "If AOV is limiting scale, we refine the offer..."
  }
]

export default function MyPage() {
  return (
    <Timeline 
      data={timelineData}
      title="My Process"
      subtitle="A systematic approach to scaling your business"
    />
  )
}`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  )
}
