"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Heart, Star, Droplets, CheckCircle, Info, Search } from "lucide-react"

interface Product {
  id: string
  model: string
  name: string
  description: string
  price: string
  image: string
  features: string[]
  inStock: boolean
  isFeatured?: boolean
  isNew?: boolean
  detailedSpecs?: {
    capacity?: string
    stages?: string
    flow?: string
    power?: string
    dimensions?: string
    weight?: string
    warranty?: string
    applications?: string[]
  }
}

interface WaterTreatmentLayoutProps {
  title: string
  description: string
  products: Product[]
}

export function WaterTreatmentLayout({ title, description, products }: WaterTreatmentLayoutProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId)
    } else {
      newFavorites.add(productId)
    }
    setFavorites(newFavorites)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Droplets className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">{title}</h1>
              <p className="text-orange-100 text-lg mt-2">{description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search water treatment systems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border-gray-300 focus:border-orange-500 focus:ring-orange-500"
            />
          </div>
          {searchQuery && (
            <p className="text-center text-gray-600 mt-2">
              Found {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} matching "{searchQuery}"
            </p>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="space-y-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row min-h-[300px]">
                  {/* Left Side - Product Image */}
                  <div className="lg:w-1/4 relative bg-white border-r">
                    <div className="aspect-square relative p-6">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.isFeatured && (
                          <Badge className="bg-orange-600 hover:bg-orange-700 text-xs">
                            <Star className="w-2 h-2 mr-1" />
                            Featured
                          </Badge>
                        )}
                        {product.isNew && <Badge className="bg-green-600 hover:bg-green-700 text-xs">New</Badge>}
                        {product.inStock && (
                          <Badge variant="outline" className="bg-white text-xs">
                            <CheckCircle className="w-2 h-2 mr-1 text-green-600" />
                            In Stock
                          </Badge>
                        )}
                      </div>
                      {/* Favorite button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-white/80 hover:bg-white w-8 h-8"
                        onClick={() => toggleFavorite(product.id)}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            favorites.has(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"
                          }`}
                        />
                      </Button>
                    </div>
                  </div>

                  {/* Right Side - All Product Details */}
                  <div className="lg:w-3/4 p-8 flex flex-col justify-between">
                    <div>
                      {/* Product Title and Model */}
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                        <p className="text-orange-600 font-semibold mb-3">Model: {product.model}</p>
                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                      </div>

                      {/* Pricing - Prominent Display */}
                      <div className="mb-6 p-4 bg-orange-50 rounded-lg border-l-4 border-orange-600">
                        <div className="text-3xl font-bold text-orange-600 mb-1">{product.price}</div>
                        <p className="text-sm text-gray-600">Inclusive of VAT • Free Delivery Available</p>
                      </div>

                      {/* Key Features */}
                      <div className="mb-6">
                        <h4 className="font-bold text-gray-900 mb-3 text-lg">Key Features</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {product.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="flex-1 py-3 text-base border-orange-200 hover:bg-orange-50 bg-transparent"
                          >
                            <Info className="w-5 h-5 mr-2" />
                            More Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-xl">{product.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6">
                            <div className="aspect-video relative bg-white rounded-lg p-4">
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                fill
                                className="object-contain"
                              />
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Product Description</h4>
                              <p className="text-gray-600">{product.description}</p>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Technical Specifications</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Model:</span>
                                    <span className="font-medium">{product.model}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Capacity:</span>
                                    <span className="font-medium">
                                      {product.name.includes("200 HR SERVICE")
                                        ? "200L/day"
                                        : product.name.includes("Dispenser")
                                          ? "Hot & Cold"
                                          : product.name.includes("Triple UV")
                                            ? "10L/min"
                                            : product.name.includes("6-Stage")
                                              ? "50 GPD"
                                              : product.name.includes("TF3")
                                                ? "3L/min"
                                                : "Variable"}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Filtration:</span>
                                    <span className="font-medium">
                                      {product.name.includes("200 HR SERVICE")
                                        ? "4-Stage"
                                        : product.name.includes("Triple UV")
                                          ? "3-Stage + UV"
                                          : product.name.includes("6-Stage")
                                            ? "6-Stage RO"
                                            : product.name.includes("TF3")
                                              ? "3-Stage"
                                              : "Multi-Stage"}
                                    </span>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Power:</span>
                                    <span className="font-medium">
                                      {product.name.includes("Dispenser")
                                        ? "500W"
                                        : product.name.includes("UV")
                                          ? "25W UV Lamp"
                                          : product.name.includes("RO")
                                            ? "24V Pump"
                                            : "N/A"}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Installation:</span>
                                    <span className="font-medium">
                                      {product.name.includes("TF3") ? "Countertop" : "Under-sink/Wall Mount"}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Warranty:</span>
                                    <span className="font-medium">12 Months</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="border-t pt-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="text-2xl font-bold text-orange-600">{product.price}</div>
                                  <p className="text-sm text-gray-500">Inclusive of VAT</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results Message */}
        {filteredProducts.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching "{searchQuery}"</p>
            <Button variant="outline" onClick={() => setSearchQuery("")} className="mt-4">
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
