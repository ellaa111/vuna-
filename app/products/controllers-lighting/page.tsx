import { ProductLayout } from "@/components/product-layout"
import { Settings } from "lucide-react"

const controllersLightingProducts = [
  {
    id: "cl-001",
    name: "Smart Light Controller WiFi",
    description: "WiFi-enabled smart light controller with smartphone app and voice control support.",
    rating: 4.7,
    reviews: 234,
    image: "/placeholder.svg?key=smart-controller",
    features: ["WiFi Enabled", "App Control", "Voice Control", "Scheduling"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "cl-002",
    name: "DMX Lighting Controller 512",
    description: "Professional DMX lighting controller with 512 channels for stage and architectural lighting.",
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.svg?key=dmx-controller",
    features: ["512 Channels", "Professional Grade", "Scene Memory", "MIDI Compatible"],
    inStock: true,
  },
  {
    id: "cl-003",
    name: "LED Strip Controller RGB",
    description: "RGB LED strip controller with remote control and multiple color modes.",
    rating: 4.5,
    reviews: 456,
    image: "/placeholder.svg?key=led-strip-controller",
    features: ["RGB Control", "Remote Included", "Multiple Modes", "Easy Installation"],
    inStock: true,
    isNew: true,
  },
  {
    id: "cl-004",
    name: "Motion Sensor Light Switch",
    description: "Automatic motion sensor light switch with adjustable sensitivity and timer.",
    rating: 4.4,
    reviews: 345,
    image: "/placeholder.svg?key=motion-switch",
    features: ["Motion Detection", "Adjustable Sensitivity", "Timer Function", "Easy Wiring"],
    inStock: true,
  },
  {
    id: "cl-005",
    name: "Dimmer Switch Smart",
    description: "Smart dimmer switch with app control and compatibility with LED and incandescent bulbs.",
    rating: 4.6,
    reviews: 267,
    image: "/placeholder.svg?key=smart-dimmer",
    features: ["App Control", "LED Compatible", "Voice Control", "Schedule Timer"],
    inStock: true,
  },
  {
    id: "cl-006",
    name: "Outdoor Timer Controller",
    description: "Weatherproof outdoor timer controller for landscape and security lighting automation.",
    rating: 4.3,
    reviews: 156,
    image: "/placeholder.svg?key=outdoor-timer",
    features: ["Weatherproof", "Multiple Programs", "Manual Override", "Dusk-to-Dawn"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "cl-007",
    name: "Wireless Light Remote",
    description: "Universal wireless remote control for multiple light fixtures with zone control.",
    rating: 4.2,
    reviews: 189,
    image: "/placeholder.svg?key=wireless-remote",
    features: ["Universal Compatible", "Zone Control", "Long Range", "Battery Powered"],
    inStock: true,
  },
  {
    id: "cl-008",
    name: "Lighting Control Panel",
    description: "Central lighting control panel for whole-house automation with touchscreen interface.",
    rating: 4.9,
    reviews: 45,
    image: "/placeholder.svg?key=control-panel",
    features: ["Touchscreen Interface", "Whole House Control", "Scene Programming", "Professional Installation"],
    inStock: false,
  },
]

export default function ControllersLightingPage() {
  return (
    <ProductLayout
      title="Controllers & Lighting Devices"
      description="Smart control systems and lighting equipment for automated home and commercial lighting"
      products={controllersLightingProducts}
      categoryIcon={<Settings className="w-8 h-8 text-white" />}
    />
  )
}
