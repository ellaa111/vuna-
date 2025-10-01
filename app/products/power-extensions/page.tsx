import { ProductLayout } from "@/components/product-layout"
import { Zap } from "lucide-react"

const powerExtensionProducts = [
  {
    id: "pe-001",
    model: "GES5803",
    name: "Extension Socket With USB Port",
    description:
      "Multi-outlet extension socket with integrated USB charging ports for convenient device charging and power distribution.",
    image: "/images/ges5803-usb-extension.png",
    features: [
      "Multiple AC outlets",
      "Built-in USB charging ports",
      "Surge protection",
      "Individual switches",
      "Heavy-duty construction",
      "Safety certified",
    ],
    inStock: true,
    isFeatured: true,
    isNew: false,
    discount: 10,
  },
  {
    id: "pe-002",
    model: "GES4092",
    name: "Extension Socket 5 Way",
    description:
      "5-way extension socket with individual switches for safe and convenient power distribution to multiple devices.",
    image: "/images/ges4092-extension-socket.png",
    features: [
      "5 individual outlets",
      "Individual on/off switches",
      "Overload protection",
      "Durable housing",
      "Long power cord",
      "Safety compliant",
    ],
    inStock: true,
    isFeatured: false,
    isNew: false,
    discount: 10,
  },
]

export default function PowerExtensionsPage() {
  return (
    <ProductLayout
      title="Power Extensions"
      description="Electrical power extension and distribution solutions for home and industrial applications"
      products={powerExtensionProducts}
      categoryIcon={<Zap className="w-8 h-8 text-white" />}
    />
  )
}
