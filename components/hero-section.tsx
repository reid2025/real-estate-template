"use client"

import { useState, useEffect } from "react"
import { SearchWidget } from "@/components/search-widget"

const HERO_IMAGES = [
  "/hero-background-1.jpg",
  "/hero-background-2.jpg",
  "/hero-background-3.jpg",
  "/hero-background-4.jpg",
  "/hero-background.jpg",
]

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-[85vh] md:h-[95vh] flex flex-col overflow-hidden bg-[#2C2E3B]">
      {/* Background Image Carousel with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
          >
            <img
              src={src}
              alt={`Real Estate Background ${index + 1}`}
              className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-linear ${index === currentImageIndex ? "scale-110" : "scale-100"
                }`}
            />
            {/* Advanced Radial & Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#2C2E3B]/80" />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 flex-grow flex flex-col items-center justify-center text-center">
        <div className="max-w-5xl">
          <p className="text-white font-bold text-sm md:text-base tracking-[0.4em] uppercase mb-6 drop-shadow-lg opacity-90">
            MT Real Estate Group
          </p>
          <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl font-medium text-white leading-[1.05] mb-12 drop-shadow-2xl">
            Homes For Sale in <br />
            <span className="text-primary italic">Cupertino CA</span>
          </h1>

          {/* Search Widget Positioned Below H1 */}
          <div className="w-full max-w-4xl mx-auto transform translate-y-4">
            <SearchWidget />
          </div>
        </div>
      </div>

      {/* Bottom Fade to Content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20" />
    </section>
  )
}

