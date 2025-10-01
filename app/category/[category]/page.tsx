import { notFound } from "next/navigation"
import { ProductLayout } from "@/components/product-layout"
import { Droplets, Wrench, Waves, Heart, ChefHat, Lightbulb, Settings, Zap } from "lucide-react"

// Category configuration matching the folder structure
const categoryConfig = {
  "water-pumps": {
    title: "Water Pumps",
    description:
      "Industrial and commercial water pumping solutions for all applications including centrifugal, submersible, and booster pumps",
    icon: <Wrench className="w-8 h-8 text-white" />,
    folder: "water-pumps",
  },
  "water-treatment": {
    title: "Water Treatment",
    description: "Advanced water purification and treatment systems for residential and commercial use",
    icon: <Droplets className="w-8 h-8 text-white" />,
    folder: "water-treatment",
  },
  "swimming-pools": {
    title: "Swimming Pools",
    description: "Complete pool equipment and maintenance solutions including pumps, filters, and cleaning systems",
    icon: <Waves className="w-8 h-8 text-white" />,
    folder: "swimming-pools",
  },
  "power-extensions": {
    title: "Power Extensions",
    description: "Electrical power extension and distribution solutions for home and industrial applications",
    icon: <Zap className="w-8 h-8 text-white" />,
    folder: "power-extensions",
  },
  "personal-care": {
    title: "Personal Care",
    description: "Health and wellness products for personal hygiene and care",
    icon: <Heart className="w-8 h-8 text-white" />,
    folder: "personal-care",
  },
  "kitchen-appliances": {
    title: "Kitchen Appliances",
    description: "Modern kitchen equipment and appliances for cooking and food preparation",
    icon: <ChefHat className="w-8 h-8 text-white" />,
    folder: "kitchen-appliances",
  },
  appliances: {
    title: "Appliances",
    description:
      "Home and commercial appliances for various applications including fans, irons, and ventilation equipment",
    icon: <Settings className="w-8 h-8 text-white" />,
    folder: "appliances",
  },
  "solar-flood-lights": {
    title: "Solar Flood Lights",
    description: "Energy-efficient outdoor lighting solutions powered by solar energy",
    icon: <Lightbulb className="w-8 h-8 text-white" />,
    folder: "solar-flood-lights",
  },
  controllers: {
    title: "Controllers",
    description: "Smart control systems and automation equipment for various applications",
    icon: <Settings className="w-8 h-8 text-white" />,
    folder: "controllers",
  },
  "lighting-devices": {
    title: "Lighting Devices",
    description: "Professional lighting equipment and fixtures for indoor and outdoor use",
    icon: <Lightbulb className="w-8 h-8 text-white" />,
    folder: "lighting-devices",
  },
}

function getStaticProducts(categorySlug: string) {
  const config = categoryConfig[categorySlug as keyof typeof categoryConfig]
  if (!config) return []

  // Static product data for each category
  const staticProducts = [
    {
      id: `${categorySlug}-1`,
      model: `${categorySlug.toUpperCase().replace(/-/g, "-")}-001`,
      name: `Premium ${config.title.slice(0, -1)}`,
      description: `High-quality ${config.title.toLowerCase()} designed for professional and commercial use. Built with premium materials and advanced technology for reliable performance.`,
      image: `/images/${config.folder}/placeholder.jpg`,
      features: [
        "Premium quality construction",
        "Energy efficient operation",
        "Easy installation and maintenance",
        "Durable and long-lasting",
        "Professional grade performance",
        "Warranty included",
      ],
      inStock: true,
      isNew: true,
      isFeatured: true,
    },
    {
      id: `${categorySlug}-2`,
      model: `${categorySlug.toUpperCase().replace(/-/g, "-")}-002`,
      name: `Standard ${config.title.slice(0, -1)}`,
      description: `Reliable ${config.title.toLowerCase()} suitable for residential and light commercial applications. Excellent value for money with proven performance.`,
      image: `/images/${config.folder}/placeholder.jpg`,
      features: [
        "Quality construction",
        "Efficient operation",
        "Easy to install",
        "Reliable performance",
        "Good value for money",
        "1-year warranty",
      ],
      inStock: true,
      isNew: true,
      isFeatured: false,
    },
    {
      id: `${categorySlug}-3`,
      model: `${categorySlug.toUpperCase().replace(/-/g, "-")}-003`,
      name: `Economy ${config.title.slice(0, -1)}`,
      description: `Budget-friendly ${config.title.toLowerCase()} perfect for basic applications. Offers essential features at an affordable price point.`,
      image: `/images/${config.folder}/placeholder.jpg`,
      features: [
        "Basic construction",
        "Standard operation",
        "Simple installation",
        "Adequate performance",
        "Budget-friendly",
        "6-month warranty",
      ],
      inStock: true,
      isNew: false,
      isFeatured: false,
    },
  ]

  return staticProducts
}

interface PageProps {
  params: {
    category: string
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = params
  const config = categoryConfig[category as keyof typeof categoryConfig]

  if (!config) {
    notFound()
  }

  const products = getStaticProducts(category)

  return (
    <ProductLayout
      title={config.title}
      description={config.description}
      products={products}
      categoryIcon={config.icon}
    />
  )
}

// Generate static params for all categories
export async function generateStaticParams() {
  return Object.keys(categoryConfig).map((category) => ({
    category,
  }))
}
