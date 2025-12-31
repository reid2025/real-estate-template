import { Card } from "@/components/ui/card"
import { Shield, Heart, Users, FileCheck, HeadphonesIcon } from "lucide-react"

export function WhyChooseSection() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Our Values</span>
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-6 text-balance text-white">
            Why Choose Us as Your Real Estate Agent?
          </h2>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Your trust matters to us—and we work hard to earn it through transparency, expertise, and personalized service.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {[
            { icon: Shield, title: "PRC-Licensed & Accredited", desc: "Fully licensed professional" },
            { icon: Heart, title: "Honest & Transparent", desc: "Client-focused approach" },
            { icon: Users, title: "Strong Network", desc: "Trusted developers & sellers" },
            { icon: FileCheck, title: "Financing Assistance", desc: "Bank loan support" },
            { icon: HeadphonesIcon, title: "OFW Support", desc: "Remote buying assistance" }
          ].map((item, i) => (
            <Card key={i} className="p-8 bg-white/5 border-white/10 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 cursor-default group backdrop-blur-sm">
              <div className="flex justify-center mb-6">
                <div className="flex h-16 w-16 items-center justify-center bg-secondary text-primary rounded-2xl shadow-lg ring-4 ring-white/5 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-8 w-8" />
                </div>
              </div>
              <h3 className="font-sans font-semibold text-lg mb-3 text-white group-hover:text-secondary transition-colors">{item.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
