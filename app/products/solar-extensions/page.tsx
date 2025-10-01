import { ProductLayout } from "@/components/product-layout"
import { Sun } from "lucide-react"

const solarExtensionProducts = [
  {
    id: "se-001",
    name: "Solar Panel Extension Kit 400W",
    description: "High-efficiency solar panel extension kit for expanding existing solar systems.",
    rating: 4.8,
    reviews: 156,
    image: "/placeholder.svg?key=solar-panel",
    features: ["400W Output", "Monocrystalline", "25-Year Warranty", "Easy Installation"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "se-002",
    name: "Solar Battery Storage 10kWh",
    description: "Lithium-ion battery storage system for solar energy backup and grid independence.",
    rating: 4.7,
    reviews: 89,
    image: "/placeholder.svg?key=solar-battery",
    features: ["10kWh Capacity", "Lithium-Ion", "Smart Management", "10-Year Warranty"],
    inStock: true,
  },
  {
    id: "se-003",
    name: "Solar Charge Controller MPPT",
    description: "Maximum Power Point Tracking charge controller for optimal solar charging efficiency.",
    rating: 4.6,
    reviews: 234,
    image: "/placeholder.svg?key=charge-controller",
    features: ["MPPT Technology", "LCD Display", "Multiple Protection", "Remote Monitoring"],
    inStock: true,
    isNew: true,
  },
  {
    id: "se-004",
    name: "Solar Inverter 3000W",
    description: "Pure sine wave solar inverter for converting DC power to AC for home use.",
    rating: 4.5,
    reviews: 167,
    image: "/placeholder.svg?key=solar-inverter",
    features: ["3000W Output", "Pure Sine Wave", "LCD Display", "Multiple Protections"],
    inStock: true,
  },
  {
    id: "se-005",
    name: "Solar Monitoring System",
    description: "Wireless solar system monitoring with smartphone app and cloud analytics.",
    rating: 4.4,
    reviews: 123,
    image: "/placeholder.svg?key=solar-monitor",
    features: ["Wireless Monitoring", "Smartphone App", "Cloud Analytics", "Real-time Data"],
    inStock: true,
  },
  {
    id: "se-006",
    name: "Solar Ground Mount Kit",
    description: "Adjustable ground mounting system for solar panels with tilt optimization.",
    rating: 4.3,
    reviews: 78,
    image: "/placeholder.svg?key=ground-mount",
    features: ["Adjustable Tilt", "Galvanized Steel", "Easy Assembly", "Wind Resistant"],
    inStock: true,
  },
  {
    id: "se-007",
    name: "Solar Cable Management Kit",
    description: "Complete cable management solution for solar installations with weatherproof connectors.",
    rating: 4.2,
    reviews: 245,
    image: "/placeholder.svg?key=cable-kit",
    features: ["Weatherproof", "MC4 Connectors", "UV Resistant", "Complete Kit"],
    inStock: true,
  },
  {
    id: "se-008",
    name: "Solar Micro-Inverter Set",
    description: "High-efficiency micro-inverters for individual panel optimization and monitoring.",
    rating: 4.9,
    reviews: 67,
    image: "/placeholder.svg?key=micro-inverter",
    features: ["Panel-Level Optimization", "25-Year Warranty", "Monitoring Included", "Easy Installation"],
    inStock: false,
  },
]

export default function SolarExtensionsPage() {
  return (
    <ProductLayout
      title="Solar Extensions & Accessories"
      description="Expand and optimize your solar power system with professional-grade components"
      products={solarExtensionProducts}
      categoryIcon={<Sun className="w-8 h-8 text-white" />}
    />
  )
}
