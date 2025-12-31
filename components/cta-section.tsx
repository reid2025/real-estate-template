import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MessageSquare } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-center overflow-hidden">
            <CardContent className="p-10 md:p-20">
              <div className="space-y-8">
                <span className="text-secondary font-bold tracking-widest uppercase text-sm block">Get In Touch</span>
                <h2 className="font-sans text-3xl md:text-5xl lg:text-6xl font-bold text-white text-balance leading-tight">
                  Ready to Buy, Sell, or Invest in <span className="text-secondary">Philippine Real Estate?</span>
                </h2>

                <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto font-light">
                  Whether you're a first-time buyer, an OFW, or an experienced investor, we're here to help you make the
                  right move with confidence and ease.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                  <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 gap-3 h-14 px-8 text-lg font-bold shadow-xl hover:scale-105 transition-all">
                    <MessageSquare className="h-5 w-5" />
                    Book Free Consultation
                  </Button>
                  <Button size="lg" variant="outline" className="gap-3 bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white h-14 px-8 text-lg hover:scale-105 transition-all">
                    <Phone className="h-5 w-5" />
                    Call or Message Us
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-8 justify-center pt-8 text-sm text-white/60 border-t border-white/10 mt-8 w-fit mx-auto px-10">
                  <div className="flex items-center gap-3 justify-center">
                    <Phone className="h-4 w-4 text-secondary" />
                    <span>+63 917 123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 justify-center">
                    <Mail className="h-4 w-4 text-secondary" />
                    <span>info@premierproperties.ph</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
