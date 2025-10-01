import { ProductLayout } from "@/components/product-layout"
import { Lightbulb } from "lucide-react"

const solarFloodLightProducts = [
  {
    id: "sfl-001",
    name: "Solar Flood Light 200W LED",
    description: "High-power solar flood light with remote control and motion sensor for security lighting.",
    rating: 4.8,
    reviews: 234,
    image: "/placeholder.svg?key=solar-flood-200w",
    features: ["200W LED", "Motion Sensor", "Remote Control", "IP67 Waterproof"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "sfl-002",
    name: "Solar Flood Light 100W",
    description: "Medium-power solar flood light with dusk-to-dawn operation and adjustable brightness.",
    rating: 4.6,
    reviews: 189,
    image: "/placeholder.svg?key=solar-flood-100w",
    features: ["100W LED", "Dusk-to-Dawn", "Adjustable Brightness", "Easy Installation"],
    inStock: true,
  },
  {
    id: "sfl-003",
    name: "Solar Flood Light 50W Compact",
    description: "Compact solar flood light perfect for residential use with smart light control.",
    rating: 4.7,
    reviews: 345,
    image: "/placeholder.svg?key=solar-flood-50w",
    features: ["50W LED", "Compact Design", "Smart Control", "Long Battery Life"],
    inStock: true,
    isNew: true,
  },
  {
    id: "sfl-004",
    name: "Solar Flood Light 300W Pro",
    description: "Professional-grade solar flood light for commercial applications with advanced features.",
    rating: 4.9,
    reviews: 67,
    image: "/placeholder.svg?key=solar-flood-300w",
    features: ["300W LED", "Commercial Grade", "Advanced Timer", "Weather Resistant"],
    inStock: true,
  },
  {
    id: "sfl-005",
    name: "Solar Flood Light RGB Color",
    description: "Color-changing solar flood light with smartphone app control and music sync.",
    rating: 4.4,
    reviews: 156,
    image: "/placeholder.svg?key=solar-flood-rgb",
    features: ["RGB Color Changing", "App Control", "Music Sync", "Party Mode"],
    inStock: true,
  },
  {
    id: "sfl-006",
    name: "Solar Flood Light Twin Head",
    description: "Dual-head solar flood light with independent motion sensors and adjustable heads.",
    rating: 4.5,
    reviews: 123,
    image: "/placeholder.svg?key=solar-flood-twin",
    features: ["Dual LED Heads", "Independent Sensors", "Adjustable Heads", "Wide Coverage"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "sfl-007",
    name: "Solar Flood Light 25W Mini",
    description: "Mini solar flood light for accent lighting and small area illumination.",
    rating: 4.2,
    reviews: 278,
    image: "/placeholder.svg?key=solar-flood-25w",
    features: ["25W LED", "Mini Size", "Accent Lighting", "Budget Friendly"],
    inStock: true,
  },
  {
    id: "sfl-008",
    name: "Solar Flood Light Security Kit",
    description: "Complete security lighting kit with multiple flood lights and central control.",
    rating: 4.7,
    reviews: 89,
    image: "/placeholder.svg?key=solar-security-kit",
    features: ["4-Light Kit", "Central Control", "Security Features", "Professional Installation"],
    inStock: false,
  },
]

export default function SolarFloodLightPage() {
  return (
    <ProductLayout
      title="Solar Flood Lights"
      description="Energy-efficient outdoor lighting solutions for security and landscape illumination"
      products={solarFloodLightProducts}
      categoryIcon={<Lightbulb className="w-8 h-8 text-white" />}
    />
  )
}
