import { SwimmingPoolsLayout } from "@/components/swimming-pools-layout"

const swimmingPoolProducts = [
  {
    id: "sp-001",
    model: "DSD-3/7-0.37KW",
    name: "Dayliff DSD 3/7 0.37kW 1PH PUMP C/W 30m Cable",
    description:
      "High-performance stainless steel submersible pump designed for deep well applications and pool water supply. Features robust construction with 30m cable for deep installation and reliable operation for continuous duty cycles.",
    image: "/images/dsd-submersible-pump.png",
    features: [
      "0.37kW single phase motor",
      "Stainless steel construction",
      "30m cable included",
      "Deep well capability",
      "High flow rate performance",
      "Corrosion resistant materials",
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "sp-002",
    model: "DPL-750-0.75KW",
    name: "Dayliff DPL 750 0.75kW Pool Pump",
    description:
      "Energy-efficient pool circulation pump with 0.75kW motor and advanced control features. Orange and black design with high-performance motor for optimal pool water circulation and filtration systems.",
    image: "/images/dayliff-750-pool-pump.png",
    features: [
      "0.75kW high-efficiency motor",
      "Self-priming design",
      "Corrosion resistant housing",
      "Energy efficient operation",
      "Easy maintenance access",
      "Professional grade performance",
    ],
    inStock: true,
    isNew: true,
  },
  {
    id: "sp-003",
    model: "FLOOR-BRUSH-18",
    name: 'Dayliff Floor Brush-18"',
    description:
      "Professional 18-inch pool cleaning brush with durable blue bristles designed for effective cleaning of pool floors and walls. Features ergonomic design with sturdy construction for thorough pool maintenance.",
    image: "/images/dayliff-algae-wall-brush.png",
    features: [
      "18-inch cleaning width",
      "Durable blue bristles",
      "Ergonomic handle design",
      "Professional grade construction",
      "Suitable for all pool surfaces",
      "Lightweight yet sturdy build",
    ],
    inStock: true,
  },
]

export default function SwimmingPoolsPage() {
  return (
    <SwimmingPoolsLayout
      title="Swimming Pool Equipment"
      description="Professional pool equipment and maintenance solutions for crystal clear water"
      products={swimmingPoolProducts}
    />
  )
}
