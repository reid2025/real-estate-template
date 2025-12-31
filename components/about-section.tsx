import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] lg:h-[600px] order-2 lg:order-1 rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-primary/10 hover:bg-transparent transition-all duration-500 z-10" />
            <img
              src="/professional-filipino-real-estate-agent-office.jpg"
              alt="Professional real estate consultation"
              className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <Badge className="bg-secondary/20 text-primary hover:bg-secondary/30 w-fit px-4 py-1.5 text-sm uppercase tracking-widest font-bold shadow-none border-none">
              Your Partner in Real Estate
            </Badge>

            <h2 className="font-sans text-3xl md:text-5xl font-bold text-primary leading-tight">
              Your Trusted Real Estate Partner in the Philippines
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              We are a licensed and experienced real estate professional helping Filipinos, OFWs, and investors buy,
              sell, and invest in property with confidence.
            </p>

            <div className="bg-secondary/5 border-l-4 border-secondary p-8 rounded-r-xl">
              <p className="font-sans text-xl font-bold mb-3 text-primary">Our Mission is Simple:</p>
              <p className="text-muted-foreground italic">
                "To guide you through every step of the real estate process—clearly, transparently, and professionally."
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="font-semibold text-lg uppercase tracking-wide text-primary">We specialize in:</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  <span>Residential and commercial properties</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  <span>Pre-selling, ready-for-occupancy, and resale units</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  <span>Property investment and rental income opportunities</span>
                </li>
              </ul>
            </div>

            <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 gap-2 h-14 px-8 text-base font-bold shadow-lg mt-4">
              Talk to a Real Estate Expert Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
