import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Droplets, Wrench, Waves, Heart, ChefHat, Lightbulb, Settings, Zap, Leaf } from "lucide-react"

const productCategories = [
  {
    title: "Water Pumps",
    description: "Industrial and commercial water pumping solutions for all applications",
    icon: Wrench,
    href: "/products/water-pumps",
    color: "bg-blue-500",
    itemCount: "12 items",
    subcategories: ["Centrifugal Pumps", "Submersible Pumps", "Booster Pumps"],
  },
  {
    title: "Water Treatment",
    description: "Advanced water purification and treatment systems",
    icon: Droplets,
    href: "/products/water-treatment",
    color: "bg-cyan-500",
    itemCount: "5 items",
    subcategories: ["Filtration Systems", "Purification Units", "Chemical Treatment"],
  },
  {
    title: "Swimming Pools",
    description: "Complete pool equipment and maintenance solutions",
    icon: Waves,
    href: "/products/swimming-pools",
    color: "bg-blue-600",
    itemCount: "2 items",
    subcategories: ["Pool Equipment", "Maintenance Tools"],
  },
  {
    title: "Power Extensions",
    description: "Electrical power extension and distribution solutions",
    icon: Zap,
    href: "/products/power-extensions",
    color: "bg-yellow-500",
    itemCount: "2 items",
    subcategories: ["Extension Cords", "Power Distribution"],
  },
  {
    title: "Appliances",
    description: "Home and commercial appliances for everyday use",
    icon: Settings,
    href: "/products/appliances",
    color: "bg-gray-500",
    itemCount: "4 items",
    subcategories: ["Home Appliances", "Commercial Equipment"],
  },
  {
    title: "Personal Care",
    description: "Health and wellness products for personal use",
    icon: Heart,
    href: "/products/personal-care",
    color: "bg-pink-500",
    itemCount: "4 items",
    subcategories: ["Health Products", "Beauty Items", "Wellness Tools"],
  },
  {
    title: "Kitchen Appliances",
    description: "Modern kitchen equipment and appliances",
    icon: ChefHat,
    href: "/products/kitchen-appliances",
    color: "bg-orange-500",
    itemCount: "9 items",
    subcategories: ["Cooking Equipment", "Food Preparation", "Storage Solutions"],
  },
  {
    title: "Solar LED Flood Light",
    description: "Energy-efficient outdoor lighting solutions",
    icon: Lightbulb,
    href: "/products/solar-flood-light",
    color: "bg-amber-500",
    itemCount: "1 item",
    subcategories: ["Outdoor Lighting"],
  },
  {
    title: "Controllers",
    description: "Smart control systems and automation equipment",
    icon: Settings,
    href: "/products/controllers",
    color: "bg-purple-500",
    itemCount: "5 items",
    subcategories: ["Automation Controllers", "Smart Systems", "Control Panels"],
  },
  {
    title: "Lighting Devices",
    description: "Professional lighting equipment and fixtures",
    icon: Lightbulb,
    href: "/products/lighting-devices",
    color: "bg-indigo-500",
    itemCount: "4 items",
    subcategories: ["Indoor Lighting", "Outdoor Fixtures", "LED Solutions"],
  },
  {
    title: "Coconut Coir Seed Starter Pots",
    description: "Eco-friendly biodegradable seed starting solutions",
    icon: Leaf,
    href: "/products/coconut-coir-pots",
    color: "bg-green-500",
    itemCount: "Available",
    subcategories: ["Seed Starters", "Eco-friendly Pots"],
  },
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-3xl font-bold text-foreground hover:text-primary transition-colors">
                Flashlantern Plus
              </Link>
              <p className="text-muted-foreground mt-2">Browse all our product categories</p>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/categories" className="text-foreground hover:text-primary transition-colors">
                Categories
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
            <Button variant="outline">Contact Us</Button>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Browse Our Categories</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our comprehensive range of products across multiple categories. From industrial machinery to
            personal care products, we have solutions for every need.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {productCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg overflow-hidden"
                >
                  <div className="relative">
                    <div
                      className={`h-2 ${category.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
                    />
                  </div>
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 rounded-xl ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                      {category.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">{category.description}</CardDescription>
                    <div className="text-sm text-orange-500 font-semibold mt-2">{category.itemCount}</div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {category.subcategories && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Subcategories:</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {category.subcategories.map((sub, subIndex) => (
                            <li key={subIndex} className="flex items-center">
                              <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="mt-auto">
                      <Link href={category.href}>
                        <Button className="w-full bg-gray-100 text-gray-700 hover:bg-orange-500 hover:text-white transition-all duration-300 group-hover:shadow-lg">
                          View Products
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Need Help Finding the Right Product?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team of experts is here to help you find the perfect solution for your needs. Contact us for
            personalized recommendations and support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Contact Our Experts
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Request Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Flashlantern Plus</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Your trusted partner for quality products that simplify life and elevate experiences.
              </p>
              <p className="text-xs text-muted-foreground">
                P.O. Box 7095 - 00623
                <br />
                Nairobi, Kenya
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Popular Categories</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <Link href="/products/water-pumps" className="hover:text-foreground transition-colors">
                    Water Pumps (12 items)
                  </Link>
                </li>
                <li>
                  <Link href="/products/kitchen-appliances" className="hover:text-foreground transition-colors">
                    Kitchen Appliances (9 items)
                  </Link>
                </li>
                <li>
                  <Link href="/products/chemicals" className="hover:text-foreground transition-colors">
                    Chemicals (9 items)
                  </Link>
                </li>
                <li>
                  <Link href="/products/controllers" className="hover:text-foreground transition-colors">
                    Controllers (5 items)
                  </Link>
                </li>
                <li>
                  <Link href="/products/coconut-coir-pots" className="hover:text-foreground transition-colors">
                    Coconut Coir Seed Starter Pots (Available)
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Connect</h3>
              <p className="text-muted-foreground text-sm mb-4">Stay updated with our latest products and offers</p>
              <Button className="w-full">Get In Touch</Button>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; Flashlanternpluslimited 2014. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
