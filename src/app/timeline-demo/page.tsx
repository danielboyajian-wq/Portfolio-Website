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

export default function TimelineDemo() {
  return (
    <div className="min-h-screen">
      <Timeline 
        data={timelineData}
        title="My Process"
        subtitle="A systematic approach to scaling your business through data-driven optimization"
      />
    </div>
  )
}
