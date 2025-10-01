"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, ArrowRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    id: 1,
    image: "/vuna-seed.png",
    tagline: "Quality Products with Reliability",
    title: "Vuna Coconut Coir Plant Pots",
    description:
      "Sustainable biodegradable seed starter pots made in Kenya from locally sourced coconut coir. Plant directly in soil - completely biodegradable with neutral pH and rich in iron, potassium, copper, and zinc nutrients.",
    buttonText: "Go Green",
    href: "/products/coconut-coir-pots",
  },
  {
    id: 2,
    image: "/hero-water-pumps.png",
    tagline: "Industrial Grade Solutions",
    title: "Professional Water Pumps",
    description:
      "Reliable water pumping solutions from Pedrollo for industrial, commercial, and residential applications.",
    buttonText: "View Pumps",
    href: "/products/water-pumps",
  },
  {
    id: 3,
    image: "/hero-kitchen.png",
    tagline: "Eco-Friendly Gardening",
    title: "Home and kitchen appliances",
    description:
      "Discover our premium collection of kitchen appliances designed for modern homes and commercial kitchens",
    buttonText: "Shop Kitchen",
    href: "/products/kitchen-appliances",
  },
  {
    id: 4,
    image: "/home-appliances.jpg",
    tagline: "Complete Home Solutions",
    title: "Entertainment & Home Appliances",
    description: "From kitchen appliances to entertainment systems, we have everything for your modern home.",
    buttonText: "Explore All",
    href: "/categories",
  },
]

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  return (
    <div className="relative h-[600px] overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            index === currentSlide ? "translate-x-0" : index < currentSlide ? "-translate-x-full" : "translate-x-full"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 flex items-center h-full">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl">
                <div className="transform transition-all duration-700 delay-300">
                  <p className="text-orange-400 font-medium text-lg mb-4 animate-fade-in-up">{slide.tagline}</p>
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up animation-delay-200">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-8 leading-relaxed animate-fade-in-up animation-delay-400">
                    {slide.description}
                  </p>
                  <Link href={slide.href}>
                    <Button
                      size="lg"
                      className="bg-gray-100 text-gray-700 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg font-semibold rounded-lg transform hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-600 group"
                    >
                      {slide.buttonText}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Pause/Resume Button */}
      <button
        onClick={togglePause}
        className="absolute right-20 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
        title={isPaused ? "Resume slideshow" : "Pause slideshow"}
      >
        {isPaused ? (
          <Play className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        ) : (
          <Pause className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-orange-500 scale-125" : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
