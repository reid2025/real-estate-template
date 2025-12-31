import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export function BuyerServicesSection() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-5xl text-center">
                <h2 className="text-sm md:text-base font-bold tracking-widest text-[#B4A468] uppercase mb-4">
                    BUYER SERVICES — BUY A HOME IN CUPERTINO, CA
                </h2>

                <h3 className="text-3xl md:text-4xl font-serif text-[#2C2E3B] mb-8 font-medium">
                    Helping Buyers Win in a Competitive Market
                </h3>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
                    Buying a home in Cupertino requires expert strategy and local insight. Our buyer services include:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-left max-w-3xl mx-auto mb-8 bg-gray-50 p-8 rounded-2xl">
                    {[
                        "Access to the latest Cupertino MLS listings",
                        "Competitive offer and negotiation strategies",
                        "Neighborhood and school district guidance",
                        "Step-by-step support from search to closing"
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                            <span className="text-gray-700 font-medium">{item}</span>
                        </div>
                    ))}
                </div>

                <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
                    We help buyers find the right home at the right price, even in fast-moving Silicon Valley conditions.
                </p>

                <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-8 text-lg rounded-full shadow-lg transition-transform hover:scale-105">
                    👉 Start Your Home Search in Cupertino
                </Button>
            </div>
        </section>
    )
}
