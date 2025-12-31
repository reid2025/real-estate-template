import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export function SellerServicesSection() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 max-w-5xl text-center">
                <h2 className="text-sm md:text-base font-bold tracking-widest text-[#B4A468] uppercase mb-4">
                    SELLER SERVICES — SELL YOUR CUPERTINO HOME WITH CONFIDENCE
                </h2>

                <h3 className="text-3xl md:text-4xl font-serif text-[#2C2E3B] mb-8 font-medium">
                    Maximize Your Home’s Value with Expert Local Marketing
                </h3>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
                    Thinking of selling your home in Cupertino? We help sellers:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-left max-w-3xl mx-auto mb-8 bg-white p-8 rounded-2xl shadow-sm">
                    {[
                        "Price homes accurately using local market data",
                        "Attract qualified buyers through targeted marketing",
                        "Sell faster with fewer days on market",
                        "Negotiate confidently for the best outcome"
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                            <span className="text-gray-700 font-medium">{item}</span>
                        </div>
                    ))}
                </div>

                <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
                    Our proven selling strategy is designed to help you get top dollar for your Cupertino property.
                </p>

                <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-6 px-8 text-lg rounded-full shadow-lg transition-transform hover:scale-105">
                    👉 Find Out What Your Cupertino Home Is Worth
                </Button>
            </div>
        </section>
    )
}
