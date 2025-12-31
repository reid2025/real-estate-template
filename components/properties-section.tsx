"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Bed, Bath, Square, ArrowRight } from "lucide-react"

export function PropertiesSection() {
  const [activeTab, setActiveTab] = useState("all")

  const properties = [
    {
      id: 1,
      type: "house",
      title: "Modern Family Home",
      price: "₱12,500,000",
      location: "Quezon City, Metro Manila",
      beds: 3,
      baths: 2,
      sqm: 150,
      image: "/modern-house-and-lot-philippines.jpg",
    },
    {
      id: 2,
      type: "condo",
      title: "Luxury Condo Unit",
      price: "₱8,200,000",
      location: "Makati City, Metro Manila",
      beds: 1,
      baths: 1,
      sqm: 45,
      image: "/modern-condo-metro-manila-philippines.jpg",
    },
    {
      id: 3,
      type: "villa",
      title: "Private Villa Estate",
      price: "₱45,000,000",
      location: "Tagaytay, Cavite",
      beds: 5,
      baths: 4,
      sqm: 450,
      image: "/luxury-penthouse-philippines.jpg",
    },
    {
      id: 4,
      type: "house",
      title: "Suburban Retreat",
      price: "₱9,800,000",
      location: "Laguna",
      beds: 3,
      baths: 2,
      sqm: 120,
      image: "/affordable-house-philippines.jpg",
    },
    {
      id: 5,
      type: "condo",
      title: "City View Loft",
      price: "₱15,000,000",
      location: "BGC, Taguig",
      beds: 2,
      baths: 2,
      sqm: 80,
      image: "/luxury-condo-development-philippines.jpg",
    },
    {
      id: 6,
      type: "investment",
      title: "Commercial Lot",
      price: "₱22,000,000",
      location: "Parañaque City",
      beds: 0,
      baths: 0,
      sqm: 300,
      image: "/investment-property-philippines.jpg",
    },
  ]

  const filteredProperties = activeTab === "all"
    ? properties
    : properties.filter(p => p.type === activeTab || (activeTab === "apartment" && p.type === "condo"))

  return (
    <section id="properties" className="py-20 bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-sans text-3xl md:text-5xl font-bold text-primary mb-4">
              Explore Our Properties
            </h2>
            <p className="text-muted-foreground">Find the perfect place to live your life.</p>
          </div>

          <div className="flex space-x-2 bg-white p-1 rounded-lg border">
            {["All", "House", "Villa", "Apartment"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.toLowerCase()
                  ? "bg-primary text-white shadow-md"
                  : "text-muted-foreground hover:bg-gray-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="group overflow-hidden bg-white border-0 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-primary">
                  For Sale
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">{property.title}</h3>
                    <p className="text-sm text-muted-foreground">{property.location}</p>
                  </div>
                  <div className="text-lg font-bold text-primary">
                    {property.price}
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground border-t pt-4">
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-4 w-4" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Square className="h-4 w-4" />
                    <span>{property.sqm} m²</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 h-12 text-base font-medium">
            Load More Properties
          </Button>
        </div>
      </div>
    </section>
  )
}
