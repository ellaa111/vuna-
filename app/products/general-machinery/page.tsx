import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const generalMachineryProducts = [
  {
    id: "gm-001",
    model: "DG 1200P",
    name: "Dayliff Petrol Generator",
    description:
      "Reliable portable petrol generator with robust construction for backup power and outdoor applications. Features automatic voltage regulation and low oil shutdown protection.",
    image: "/images/dayliff-generator.png",
    features: [
      "1200W Power Output",
      "Automatic Voltage Regulation",
      "Low Oil Shutdown Protection",
      "Portable Design",
      "Fuel Efficient Engine",
      "Easy Start System",
    ],
    inStock: true,
    isFeatured: true,
    detailedSpecs: {
      power: "1200W",
      weight: "25kg",
      warranty: "12 Months",
      applications: [
        "Emergency backup power",
        "Construction sites",
        "Outdoor events",
        "Remote locations",
        "Home backup power",
      ],
    },
  },
]

export default function GeneralMachineryPage() {
  return (
    <WaterPumpsLayout
      title="General Machinery - Power Solutions"
      description="Reliable generators and power equipment for industrial, commercial and residential applications"
      products={generalMachineryProducts}
    />
  )
}
