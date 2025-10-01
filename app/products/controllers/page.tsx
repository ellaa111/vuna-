import { ControllersLayout } from "@/components/controllers-layout"

const controllersProducts = [
  {
    id: "ctrl-001",
    model: "BRIO-PC-2000",
    name: "Control Brio Pump Controller",
    description:
      "Advanced electronic pump controller with digital display, pressure gauge, and automatic pump control. Features dry run protection, adjustable pressure settings, and LED status indicators for reliable water system automation.",
    image: "/images/brio-pump-controller.jpg",
    features: [
      "Digital pressure display",
      "Automatic pump start/stop",
      "Dry run protection",
      "Adjustable pressure settings",
      "LED status indicators",
      "Built-in pressure gauge",
      "Easy installation",
      "Compact design",
    ],
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
  {
    id: "ctrl-002",
    model: "DAYLIFF-AUTO-PUMP",
    name: "Dayliff Auto Pump Controller",
    description:
      "Intelligent automatic pressure control unit designed for domestic and light commercial water supply systems. Provides consistent water pressure with energy-efficient operation and comprehensive pump protection features.",
    image: "/images/dayliff-750-pool-pump.jpg",
    features: [
      "Automatic pressure control",
      "Energy efficient operation",
      "Pump protection system",
      "Easy setup and operation",
      "Durable construction",
      "Low maintenance",
      "Compact design",
      "Reliable performance",
    ],
    inStock: true,
    isFeatured: false,
    isNew: true,
  },
]

export default function ControllersPage() {
  return (
    <ControllersLayout
      title="Controllers"
      description="Smart control systems and automation equipment for various applications"
      products={controllersProducts}
    />
  )
}
