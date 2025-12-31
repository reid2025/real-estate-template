"use client"

import { Button } from "@/components/ui/button"
import { Phone, Mail, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <img
              src="/mt-real-estate-group.png"
              alt="M Real Estate Group"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "Buy", "Rent", "Sell", "Services", "About Us"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium text-muted-foreground transition-all hover:text-primary hover:scale-105"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button className="font-bold px-8 shadow-xl shadow-primary/10">
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu - Immersive Full Screen */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-gray-50">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full h-full border-none bg-white p-0 flex flex-col">
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <img
                    src="/mt-real-estate-group.png"
                    alt="M Real Estate Group"
                    className="h-10 w-auto object-contain"
                  />
                </div>

                {/* Navigation Links */}
                <div className="flex-grow flex flex-col justify-center px-10">
                  <nav className="flex flex-col gap-6">
                    {["Home", "Buy", "Rent", "Sell", "Services", "About Us"].map((item, index) => (
                      <a
                        key={item}
                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                        className="text-4xl font-serif font-medium text-[#2C2E3B] hover:text-primary transition-all hover:translate-x-2"
                        onClick={(e) => {
                          // Note: Sheet closing is usually handled via Trigger or manual state
                        }}
                      >
                        {item}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Menu Footer */}
                <div className="p-10 bg-gray-50 border-t border-gray-100">
                  <div className="mb-10">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-4">Get in Touch</p>
                    <p className="font-bold text-[#2C2E3B] text-xl mb-1">(650) 678-5430</p>
                    <p className="text-gray-500">Mteymouri@kw.com</p>
                  </div>
                  <Button size="premium" className="w-full font-bold h-14 shadow-2xl shadow-primary/20">
                    Contact Us
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
