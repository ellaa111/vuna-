"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { SearchBar } from "@/components/search-bar"

interface Product {
  id: string
  model: string
  name: string
  description: string
  image: string
  features: string[]
  inStock: boolean
  isNew?: boolean
  isFeatured?: boolean
}

interface ProductLayoutProps {
  title: string
  description: string
  products: Product[]
  categoryIcon?: React.ReactNode
}

export function ProductLayout({ title, description, products, categoryIcon }: ProductLayoutProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products

    const query = searchQuery.toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.model.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features.some((feature) => feature.toLowerCase().includes(query)),
    )
  }, [products, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              ← Back to Categories
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">
                Categories
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
            <Button variant="outline">Contact Sales</Button>
          </div>
        </div>
      </header>

      {/* Category Hero */}
      <section className="py-12 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            {categoryIcon && (
              <div className="w-16 h-16 rounded-lg bg-orange-500 flex items-center justify-center">{categoryIcon}</div>
            )}
            <div>
              <h1 className="text-4xl font-bold text-foreground text-balance">{title}</h1>
              <p className="text-xl text-muted-foreground mt-2 text-pretty">{description}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <SearchBar
                onSearch={setSearchQuery}
                placeholder={`Search ${title.toLowerCase()}...`}
                className="flex-1 sm:flex-initial"
              />
              {searchQuery && (
                <div className="text-sm text-gray-600">
                  {filteredProducts.length} of {products.length} products
                </div>
              )}
            </div>
            <div className="text-sm text-gray-600">Total: {products.length} products available</div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredProducts.length === 0 && searchQuery ? (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">
                No products match your search for "{searchQuery}". Try different keywords or browse all products.
              </p>
              <Button onClick={() => setSearchQuery("")} className="bg-orange-500 hover:bg-orange-600">
                Clear Search
              </Button>
            </div>
          ) : (
            <div className="space-y-16">
              {filteredProducts.map((product, index) => (
                <div key={product.id} className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  {/* Product Image - Left Side */}
                  <div className="w-full lg:w-1/4">
                    <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden max-w-sm mx-auto lg:mx-0">
                      <Image
                        src={product.image || "/placeholder.svg?height=300&width=300"}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Product Details - Right Side */}
                  <div className="w-full lg:w-3/4 space-y-6">
                    {/* Model Number */}
                    <div className="text-orange-600 font-medium text-lg">MODEL: {product.model}</div>

                    {/* Product Title */}
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">{product.name}</h2>

                    {/* Description */}
                    <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>

                    {/* Key Features */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {product.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-orange-600 rounded-full flex-shrink-0"></div>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        size="lg"
                        className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-base font-medium"
                      >
                        Get Quote
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-base font-medium bg-transparent"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
