import { WaterTreatmentLayout } from "@/components/water-treatment-layout"

const waterTreatmentProducts = [
  {
    id: "wt-001",
    model: "DG3000P",
    name: "200 HR SERVICE Kit DG3000P",
    description:
      "Complete 4-stage water filtration service kit with premium filter cartridges for comprehensive water treatment. Includes sediment, carbon, and specialty filters for optimal water quality.",
    image: "/images/mini-ro200l.png",
    features: [
      "4-Stage Filtration System",
      "200L Daily Capacity",
      "Premium Filter Cartridges",
      "Easy Installation",
      "NSF Certified Components",
      "12 Month Filter Life",
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "wt-002",
    model: "TUV-10",
    name: 'Dayliff 10" Triple UV Purifier',
    description:
      "Advanced 3-stage water purification system with UV sterilization technology. Combines mechanical filtration with ultraviolet disinfection for safe, clean drinking water.",
    image: "/images/dayliff-triple-uv-filter.png",
    features: [
      "3-Stage + UV Purification",
      "10L/min Flow Rate",
      "25W UV Sterilization Lamp",
      "Wall Mount Design",
      "Automatic UV Monitoring",
      "99.9% Bacteria Elimination",
    ],
    inStock: true,
    isNew: true,
  },
  {
    id: "wt-003",
    model: "TWD-500",
    name: "Dayliff Treated Water Dispenser",
    description:
      "Premium stainless steel water dispenser with hot and cold water functionality. Features advanced filtration and temperature control for office and home use.",
    image: "/images/dayliff-treated-water-dispenser.png",
    features: [
      "Hot & Cold Water Dispensing",
      "Stainless Steel Construction",
      "Digital Temperature Display",
      "Child Safety Lock",
      "Energy Efficient Cooling",
      "Built-in Filtration System",
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: "wt-004",
    model: "MRO-50GDP",
    name: "Dayliff 6-Stage 50GDP Mini Ro",
    description:
      "Compact 6-stage reverse osmosis system producing 50 gallons per day of purified water. Complete with storage tank and all necessary components for residential installation.",
    image: "/images/mini-ro.png",
    features: [
      "6-Stage RO Filtration",
      "50 GPD Production Capacity",
      "Storage Tank Included",
      "TDS Reduction >95%",
      "Compact Under-sink Design",
      "Auto Shut-off System",
    ],
    inStock: true,
  },
  {
    id: "wt-005",
    model: "TF3-CT",
    name: "Dayliff TF3 Tapure Filter",
    description:
      "Convenient countertop water filtration system with multiple components including faucet attachments and portable filters. Perfect for kitchen and travel use.",
    image: "/images/tapure.png",
    features: [
      "3-Stage Countertop Filter",
      "Portable Design",
      "Faucet Attachment Included",
      "Multiple Filter Components",
      "Easy Maintenance",
      "Travel-Friendly",
    ],
    inStock: true,
  },
]

export default function WaterTreatmentPage() {
  return (
    <WaterTreatmentLayout
      title="Water Treatment Systems"
      description="Advanced water purification and treatment solutions for clean, safe water"
      products={waterTreatmentProducts}
    />
  )
}
