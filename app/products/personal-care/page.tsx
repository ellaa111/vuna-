import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const personalCareProducts = [
  {
    id: "pc-001",
    model: "GTR56022",
    name: "2 in 1 Rech Trimmer Dual Charging",
    description: "Professional rechargeable trimmer with dual charging capability for versatile grooming needs.",
    image: "/images/gtr56022-trimmer.png",
    features: ["Dual Charging", "Rechargeable Battery", "Professional Grade", "Versatile Use"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "pc-002",
    model: "GTR34",
    name: "Rechargeable Trimmer",
    description: "Compact and efficient rechargeable trimmer for precise grooming and styling.",
    image: "/images/gtr34-trimmer.png",
    features: ["Rechargeable", "Compact Design", "Precision Cutting", "Easy Maintenance"],
    inStock: true,
  },
  {
    id: "pc-003",
    model: "GLS8691",
    name: "Rechargeable Lady's Shaver",
    description: "Gentle and effective rechargeable shaver designed specifically for women's grooming needs.",
    image: "/images/gls8691-shaver.png",
    features: ["Lady's Design", "Gentle Shaving", "Rechargeable", "Ergonomic Handle"],
    inStock: true,
  },
  {
    id: "pc-004",
    model: "GH715",
    name: "Hair Styler 6 in one",
    description: "Complete hair styling kit with 6 different attachments for all your styling needs.",
    image: "/images/gh715-hair-styler.png",
    features: ["6 Attachments", "Multi-Function", "Professional Results", "Complete Kit"],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "pc-005",
    model: "GEEPAS",
    name: "Professional Hair Dryer",
    description: "High-performance hair dryer with ionic technology for fast and gentle drying.",
    image: "/images/pink-hair-dryer.png",
    features: ["Ionic Technology", "Multiple Heat Settings", "Cool Shot Button", "Lightweight Design"],
    inStock: true,
  },
]

export default function PersonalCarePage() {
  return (
    <WaterPumpsLayout
      title="Personal Care - Health & Wellness"
      description="Professional personal care products for grooming, styling, and wellness applications"
      products={personalCareProducts}
    />
  )
}
