"use client"

import { WaterPumpsLayout } from "@/components/water-pumps-layout"

const lightingProducts = [
  {
    id: "lighting-1",
    model: "GFL3827",
    name: "Flashlight 235mm length",
    description:
      "Compact and reliable flashlight with 235mm length, perfect for everyday use and emergency situations. Features durable construction and long-lasting LED technology.",
    image: "/images/gfl3827-flashlight.png",
    features: [
      "235mm compact length",
      "High-intensity LED light",
      "Durable aluminum construction",
      "Long battery life",
      "Water-resistant design",
      "Easy grip handle",
    ],
    inStock: true,
    isFeatured: true,
    isNew: false,
  },
  {
    id: "lighting-2",
    model: "GFL51032",
    name: "Rechargeable Flashlight",
    description:
      "Advanced rechargeable flashlight with powerful LED technology and long-lasting battery. Ideal for professional and personal use with reliable performance.",
    image: "/images/gfl51032-flashlight.png",
    features: [
      "Rechargeable battery system",
      "High-power LED technology",
      "Multiple brightness settings",
      "USB charging capability",
      "Impact-resistant housing",
      "Emergency strobe function",
    ],
    inStock: true,
    isFeatured: false,
    isNew: true,
  },
  {
    id: "lighting-3",
    model: "GE5563",
    name: "Rech 120 pcs Led lantern/15 hours working",
    description:
      "High-capacity LED lantern with 120 LED lights providing 15 hours of continuous operation. Perfect for camping, emergencies, and outdoor activities.",
    image: "/images/ge5563-lantern.png",
    features: [
      "120 high-efficiency LEDs",
      "15 hours working time",
      "Rechargeable battery",
      "Portable handle design",
      "Multiple lighting modes",
      "Energy-efficient operation",
    ],
    inStock: true,
    isFeatured: false,
    isNew: false,
  },
  {
    id: "lighting-4",
    model: "GE562",
    name: "Rech 48 Pcs led lantern/60 hours working",
    description:
      "Extended-life LED lantern with 48 LED lights offering up to 60 hours of continuous illumination. Ideal for long-term use and extended outdoor activities.",
    image: "/images/ge5562-lantern.png",
    features: [
      "48 high-quality LEDs",
      "60 hours working time",
      "Long-lasting battery",
      "Ergonomic carrying handle",
      "Adjustable brightness levels",
      "Reliable performance",
    ],
    inStock: true,
    isFeatured: false,
    isNew: false,
  },
]

export default function LightingDevicesPage() {
  return (
    <WaterPumpsLayout
      title="Lighting Devices"
      description="Professional lighting equipment and fixtures for indoor and outdoor use"
      products={lightingProducts}
    />
  )
}
