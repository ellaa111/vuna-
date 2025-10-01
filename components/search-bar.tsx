"use client"
import { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchBar({ onSearch, placeholder = "Search products...", className = "" }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(query)
    }, 300) // Debounce search

    return () => clearTimeout(timeoutId)
  }, [query, onSearch])

  const handleClear = () => {
    setQuery("")
    setIsExpanded(false)
  }

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center">
        <div className={`relative transition-all duration-300 ${isExpanded ? "w-80" : "w-12"}`}>
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={`pr-10 transition-all duration-300 ${
              isExpanded
                ? "w-full opacity-100 border-orange-200 focus:border-orange-500"
                : "w-12 opacity-0 pointer-events-none"
            }`}
            onFocus={() => setIsExpanded(true)}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={`absolute right-0 top-0 h-full px-3 hover:bg-orange-50 ${
              !isExpanded ? "bg-orange-500 hover:bg-orange-600 text-white rounded-lg" : ""
            }`}
            onClick={() => !isExpanded && setIsExpanded(true)}
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
        {isExpanded && query && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ml-2 text-gray-500 hover:text-gray-700"
            onClick={handleClear}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
