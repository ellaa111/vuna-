import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Eye, Heart, Award, Leaf, CheckCircle, ArrowRight } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Innovation",
    description:
      "We continuously seek innovative solutions that blend functionality with style, staying ahead of market trends.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "Our customers are at the heart of everything we do. We strive to exceed expectations in every interaction.",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description:
      "We maintain the highest standards of quality in all our products, ensuring reliability and durability.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    description: "We promote eco-friendly solutions like our Vuna seed starter pots to protect future generations.",
  },
]

const achievements = [
  {
    number: "10+",
    label: "Years of Experience",
    description: "Serving customers since 2014",
  },
  {
    number: "22+",
    label: "Trusted Partners",
    description: "Working with leading organizations",
  },
  {
    number: "12",
    label: "Product Categories",
    description: "Comprehensive product range",
  },
  {
    number: "100%",
    label: "Customer Focus",
    description: "Dedicated to your success",
  },
]

const productHighlights = [
  "Energy-efficient appliances that save time and resources",
  "Durable machinery designed for superior performance",
  "Eco-friendly garden tools and biodegradable solutions",
  "Smart control systems and automation equipment",
  "Professional lighting and solar solutions",
  "Quality kitchen appliances and personal care products",
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-3xl font-bold text-foreground hover:text-primary transition-colors">
              Flashlantern Plus
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">
                Categories
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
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

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6 text-balance">About Flashlantern Plus</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Your trusted partner for quality products that simplify life and elevate experiences since 2014
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
              <p className="text-lg mb-6">
                Welcome to <strong className="text-foreground">Flashlanternplus</strong>, your trusted partner for
                quality products that simplify life and elevate experiences. We specialize in a diverse range of
                categories, including general machinery, water pumps, water treatment solutions, swimming pool
                essentials, coconut coir seed starter pots, power extensions, home appliances, lighting devices,
                personal care, and kitchen appliances.
              </p>

              <p className="text-lg mb-6">
                Driven by innovation and customer satisfaction, we bring you reliable solutions that blend functionality
                with style. From energy-efficient appliances to durable machinery and eco-friendly garden tools, our
                products are designed to deliver superior performance while saving time, energy, and resources.
              </p>

              <p className="text-lg">
                Since our establishment in 2014, we have built strong partnerships with leading organizations across
                Kenya and beyond, establishing ourselves as a reliable source for quality products that meet diverse
                needs across multiple industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-lg leading-relaxed">
                  To provide innovative, reliable, and sustainable solutions that simplify life and elevate experiences
                  for our customers, while maintaining the highest standards of quality and customer satisfaction.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-lg leading-relaxed">
                  To be the leading provider of quality products across multiple categories, recognized for our
                  innovation, reliability, and commitment to environmental sustainability and customer success.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-relaxed">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Achievements</h2>
            <p className="text-lg text-muted-foreground">
              Milestones that reflect our commitment to excellence and growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{achievement.number}</div>
                <div className="text-lg font-semibold text-foreground mb-1">{achievement.label}</div>
                <div className="text-sm text-muted-foreground">{achievement.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Excellence */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Product Excellence</h2>
              <p className="text-lg text-muted-foreground">What sets our products apart in the market</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {productHighlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Commitment */}
      <section className="py-16 bg-green-50 dark:bg-green-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Environmental Commitment</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We believe in protecting our environment for future generations. Our Vuna coconut coir seed starter pots
              are just one example of our commitment to sustainable, eco-friendly solutions that benefit both our
              customers and the planet.
            </p>
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Learn About Vuna Pots
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Work With Us?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our growing family of satisfied customers and trusted partners. Let us help you find the perfect
            solutions for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Browse Our Products
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Contact Us Today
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
                  <Link href="/categories" className="hover:text-foreground transition-colors">
                    Categories
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Products</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <Link href="/products/water-pumps" className="hover:text-foreground transition-colors">
                    Water Pumps
                  </Link>
                </li>
                <li>
                  <Link href="/products/kitchen-appliances" className="hover:text-foreground transition-colors">
                    Kitchen Appliances
                  </Link>
                </li>
                <li>
                  <Link href="/products/coconut-coir-pots" className="hover:text-foreground transition-colors">
                    Vuna Seed Pots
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
