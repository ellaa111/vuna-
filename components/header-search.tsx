"use client"

import { SearchBar } from "@/components/search-bar"

export function HeaderSearch() {
  const handleSearch = (query: string) => {
    // Global search functionality - could redirect to search results page
    if (query) {
      console.log("[v0] Global search query:", query)
      // For now, just log the search - could implement global search later
    }
  }

  return <SearchBar onSearch={handleSearch} placeholder="Search all products..." />
}
