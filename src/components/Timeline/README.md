# Minimal Timeline Component

A clean, minimal vertical timeline component built with Next.js and Framer Motion, designed for premium portfolio websites. Features elegant interactions, subtle animations, and SSR-safe implementation.

## Features

- ✅ **Minimal Design**: Clean, uncluttered layout with no large vertical lines or heavy borders
- ✅ **Interactive Elements**: Smooth hover effects with scale animations and color transitions
- ✅ **SSR Safe**: No complex DOM refs or scroll-dependent hooks - pure client-side animations
- ✅ **Premium Styling**: ShadCN UI conventions with proper design tokens and typography
- ✅ **Responsive Design**: Optimized for all screen sizes with elegant mobile layout
- ✅ **Accessible**: Semantic HTML structure with proper keyboard navigation

## Design Principles

- **Typography**: Space Grotesk for headings, Inter for body text
- **Colors**: ShadCN design tokens (`text-foreground`, `text-muted-foreground`)
- **Spacing**: Generous vertical spacing (`space-y-16`) between timeline steps
- **Layout**: Centered container with `max-w-3xl`, minimal visual elements
- **Interactions**: Subtle hover effects and tactile feedback without overwhelming animations

## Usage

### Basic Usage

```tsx
import Timeline from "@/components/Timeline"

const timelineData = [
  {
    title: "Step 1",
    description: "Description of the first step"
  },
  {
    title: "Step 2", 
    description: "Description of the second step"
  }
]

export default function MyPage() {
  return (
    <Timeline data={timelineData} />
  )
}
```

### Advanced Usage

```tsx
import Timeline from "@/components/Timeline"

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

export default function MyPage() {
  return (
    <Timeline 
      data={timelineData}
      title="My Process"
      subtitle="A systematic approach to scaling your business through data-driven optimization"
      className="custom-timeline-class"
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `TimelineData[]` | **Required** | Array of timeline steps with title and description |
| `title` | `string` | `"My Process"` | Main heading for the timeline section |
| `subtitle` | `string` | `"A systematic approach..."` | Subtitle text below the main heading |
| `className` | `string` | `""` | Additional CSS classes for custom styling |

## Types

```tsx
interface TimelineData {
  title: string
  description: string
}

interface TimelineProps {
  data: TimelineData[]
  title?: string
  subtitle?: string
  className?: string
}
```

## Implementation Details

### SSR Safety

The component uses a simple `hasMounted` state to ensure all animations only run after client-side hydration:

```tsx
const [hasMounted, setHasMounted] = useState(false)

useEffect(() => {
  setHasMounted(true)
}, [])
```

### Interactive Animations

Each timeline step includes smooth hover and tap interactions:

```tsx
<motion.li
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="group relative"
>
  <div className="transition-colors duration-200 group-hover:bg-muted/50">
    {/* Content */}
  </div>
</motion.li>
```

### Entry Animations

Steps animate in with staggered delays for a polished effect:

```tsx
initial={{ opacity: 0, y: 20 }}
animate={hasMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
transition={{ 
  duration: 0.5, 
  delay: hasMounted ? index * 0.1 : 0,
  ease: [0.25, 0.46, 0.45, 0.94]
}}
```

## Styling

The component uses Tailwind CSS with ShadCN design tokens:

- **Background**: Inherits from parent container (no explicit background color)
- **Typography**: `font-heading` (Space Grotesk) for headings, `font-sans` (Inter) for body
- **Colors**: `text-foreground`, `text-muted-foreground`, `text-primary`
- **Layout**: `max-w-3xl` container, `space-y-16` spacing, `px-4 md:px-8` padding
- **Interactions**: `bg-muted/50` hover state, `text-primary` hover color

### Custom Styling

You can customize the appearance by:

1. Passing a `className` prop for additional styles
2. Modifying the component's internal Tailwind classes
3. Using CSS custom properties for theme customization

## Browser Support

- Modern browsers with CSS Grid and Flexbox support
- Graceful degradation for older browsers
- Mobile-responsive design with touch interactions

## Performance Considerations

- Lightweight animations with minimal DOM manipulation
- No scroll event listeners or complex calculations
- Optimized re-renders using React best practices
- Minimal bundle size impact

## Demo

Visit `/timeline-demo` to see the component in action with the provided content.
