import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The process was smooth and stress-free. We were guided from inquiry to turnover.",
      author: "Maria Santos",
      role: "First-Time Home Buyer",
      location: "Quezon City",
    },
    {
      quote: "Even while working abroad, I was able to invest in property confidently.",
      author: "James Reyes",
      role: "OFW Investor",
      location: "Dubai, UAE",
    },
    {
      quote: "Professional, honest, and very responsive. Best decision for selling our property.",
      author: "Sarah Lim",
      role: "Property Seller",
      location: "Makati",
    },
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/5 relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-6 text-balance text-primary">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Real stories from satisfied clients who found their dream properties with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-primary/5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="mb-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <Quote className="h-10 w-10 text-primary/10 mb-6 group-hover:text-primary/20 transition-colors" />
                <p className="text-lg leading-relaxed mb-6 italic text-foreground/80 flex-grow">"{testimonial.quote}"</p>
                <div className="border-t border-border/50 pt-6 mt-auto">
                  <p className="font-sans font-bold text-lg text-primary">{testimonial.author}</p>
                  <p className="text-sm font-bold text-primary/70">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground mt-1">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
