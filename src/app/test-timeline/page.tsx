import Timeline from "../../components/Timeline"

const testData = [
  {
    title: "Step 1",
    description: "This is the first step of our process."
  },
  {
    title: "Step 2",
    description: "This is the second step of our process."
  },
  {
    title: "Step 3",
    description: "This is the third step of our process."
  }
]

export default function TestTimeline() {
  return (
    <div className="min-h-screen bg-white">
      <Timeline 
        data={testData}
        title="Test Timeline"
        subtitle="Testing the timeline component"
      />
    </div>
  )
}
