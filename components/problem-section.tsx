import { Card } from "@/components/ui/card"
import { AlertCircle, DollarSign, FileX, Globe, CheckCircle2 } from "lucide-react"

export function ProblemSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">The Challenge</span>
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-6 text-balance text-primary leading-tight">
            Finding the Right Property in the Philippines Doesn't Have to Be Complicated
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Buying or selling real estate in the Philippines can feel overwhelming—especially with so many listings,
            unclear pricing, and unlicensed agents in the market.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
          {[
            { icon: AlertCircle, title: "Confusing Options", desc: "Overwhelming choices and unclear locations make it hard to decide" },
            { icon: DollarSign, title: "Hidden Fees", desc: "Unexpected expenses that catch buyers off guard" },
            { icon: FileX, title: "Complex Paperwork", desc: "Legal requirements causing delays and headaches" },
            { icon: Globe, title: "Remote Buying", desc: "OFWs struggle with remote property transactions" },
          ].map((item, i) => (
            <Card key={i} className="p-8 bg-slate-50 border-none shadow-none hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center gap-6">
                <div className="flex h-16 w-16 items-center justify-center bg-white rounded-2xl shadow-sm mb-2">
                  <item.icon className="h-8 w-8 text-red-500/80" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xl mb-3 text-primary">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-primary text-white p-8 md:p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
          <div className="absolute top-0 left-0 w-full h-full bg-secondary/10 -skew-x-12 transform scale-150 opacity-20 group-hover:opacity-30 transition-opacity" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="bg-secondary rounded-full p-3 shadow-lg animate-pulse">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-xl md:text-2xl font-sans font-bold leading-tight">
                That's why working with a <span className="text-secondary">trusted real estate agent</span> makes all the difference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
