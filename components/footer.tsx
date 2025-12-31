import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <img
                src="/mt-real-estate-group.png"
                alt="M Real Estate Group"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-sans">
              Expertly navigating the Cupertino CA real estate market for over three decades with integrity, local insight, and exceptional client care.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <Button key={i} size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary transition-all duration-300">
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>

          {/* Navigation Section */}
          <div>
            <h4 className="text-xs font-bold text-[#2C2E3B] tracking-[0.3em] uppercase mb-8">Navigation</h4>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#buy" className="hover:text-primary transition-colors">Buy</a></li>
              <li><a href="#sell" className="hover:text-primary transition-colors">Sell</a></li>
              <li><a href="#about-us" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-[#2C2E3B] tracking-[0.3em] uppercase mb-8">Contact Direct</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="bg-primary/5 p-2 rounded-lg group-hover:bg-primary/10 transition-colors">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-bold text-[#2C2E3B]">(650) 678-5430</p>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="bg-primary/5 p-2 rounded-lg group-hover:bg-primary/10 transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-bold text-[#2C2E3B]">Mteymouri@kw.com</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-primary/5 p-2 rounded-lg">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Cupertino CA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-50 gap-6">
          <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">
            © 2024 Michael Teymouri | Cupertino CA Real Estate
          </div>

          <div className="text-xs text-gray-400 flex gap-4 font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <span className="opacity-20">|</span>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
