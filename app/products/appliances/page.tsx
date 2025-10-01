import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const applianceProducts = [
  {
    id: "ap-001",
    model: "GF9488",
    name: '16" Inch Stand Fan',
    description:
      "High-performance 16-inch stand fan with adjustable height and oscillation feature for optimal air circulation in homes and offices.",
    image: "/images/gf9488-stand-fan.png",
    features: [
      "16-inch blade diameter",
      "Adjustable height stand",
      "3-speed settings",
      "Oscillation function",
      "Stable base design",
      "Energy efficient motor",
    ],
    inStock: true,
    isFeatured: true,
    discount: "-10%",
    detailedSpecs: {
      power: "65W",
      warranty: "12 Months",
    },
  },
  {
    id: "ap-002",
    model: "GEF3014",
    name: '6" Ventilation Fan',
    description:
      "Compact 6-inch ventilation fan perfect for bathrooms, kitchens, and small spaces requiring efficient air circulation.",
    image: "/images/geepas-stand-fan.png",
    features: [
      "6-inch compact design",
      "High-speed motor",
      "Low noise operation",
      "Easy wall mounting",
      "Durable plastic construction",
      "Efficient air extraction",
    ],
    inStock: true,
    discount: "-10%",
    detailedSpecs: {
      power: "25W",
      warranty: "12 Months",
    },
  },
  {
    id: "ap-003",
    model: "KNS16071",
    name: "Steam Iron",
    description:
      "Professional steam iron with temperature control and non-stick soleplate for efficient wrinkle removal and fabric care.",
    image: "/images/kns16071-steam-iron.png",
    features: [
      "Steam and dry ironing",
      "Temperature control dial",
      "Non-stick soleplate",
      "Water level indicator",
      "Ergonomic handle",
      "Auto shut-off safety",
    ],
    inStock: true,
    isNew: true,
    discount: "-10%",
    detailedSpecs: {
      power: "1200W",
      warranty: "12 Months",
    },
  },
  {
    id: "ap-004",
    model: "KND16001",
    name: "Dry Iron",
    description:
      "Reliable dry iron with adjustable temperature settings and lightweight design for everyday ironing needs.",
    image: "/images/knd16001-dry-iron.png",
    features: [
      "Dry ironing function",
      "Adjustable temperature",
      "Lightweight design",
      "Non-stick coating",
      "Heat indicator light",
      "Comfortable grip handle",
    ],
    inStock: true,
    discount: "-10%",
    detailedSpecs: {
      power: "1000W",
      warranty: "12 Months",
    },
  },
]

export default function AppliancesPage() {
  return (
    <WaterPumpsLayout
      title="Appliances - Home & Commercial Solutions"
      description="Quality home and commercial appliances for everyday use including fans, irons, and ventilation equipment"
      products={applianceProducts}
    />
  )
}
