import { Search, MessageCircle, Home, CheckCircle } from "lucide-react"

export function ProcessSection() {
  const steps = [
    { number: 1, icon: Search, title: "Search Property", description: "Find your dream home from our listings" },
    { number: 2, icon: MessageCircle, title: "Consult Agents", description: "Get expert advice from our trusted agents" },
    { number: 3, icon: Home, title: "Site Viewing", description: "Visit the property and inspect details" },
    { number: 4, icon: CheckCircle, title: "Close the Deal", description: "Seamless paperwork and handover" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-4 text-primary">
            Peace of mind at every step
          </h2>
          <h3 className="text-xl text-primary/80 font-medium">
            of your journey home
          </h3>
        </div>

        {/* Horizontal Steps Layout */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line (Hidden on Mobile) */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gray-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-gray-200 group-hover:border-primary flex items-center justify-center mb-6 transition-all duration-300 shadow-sm">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                {/* Step Number Badge */}
                <div className="mt-[-40px] mb-6 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                  Step {step.number}
                </div>

                <h3 className="font-bold text-lg text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground px-4">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
