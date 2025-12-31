import { Button } from "@/components/ui/button"
import { MapPin, ShieldCheck, Zap } from "lucide-react"

export function FinalCtaSection() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Background Image with Premium Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-background-4.jpg"
                    alt="Silicon Valley Real Estate"
                    className="w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#2C2E3B]/95 via-[#2C2E3B]/80 to-[#2C2E3B]/95"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 max-w-5xl text-center text-white">
                <h3 className="text-3xl md:text-6xl font-serif font-medium mb-8 leading-[1.1] tracking-tight">
                    Work with a Top Real Estate Team in <br />
                    <span className="text-primary italic">Cupertino, CA</span>
                </h3>

                <p className="text-lg md:text-xl text-gray-300 mb-16 leading-relaxed max-w-2xl mx-auto font-sans">
                    Whether you’re buying, selling, or just exploring your options, MT Real Estate Group is here to help.
                </p>

                {/* Trust Signal Grid - Prestige Badges */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto px-4">
                    <div className="group flex items-center gap-6 p-6 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/15 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] text-left">
                        <div className="bg-primary/20 p-4 rounded-xl group-hover:bg-primary/30 transition-colors shrink-0">
                            <MapPin className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-bold text-lg mb-0.5 tracking-tight uppercase text-xs">Local Authority</p>
                            <p className="text-sm text-gray-400 font-medium leading-tight">Cupertino & Saratoga Experts</p>
                        </div>
                    </div>

                    <div className="group flex items-center gap-6 p-6 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/15 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] text-left">
                        <div className="bg-primary/20 p-4 rounded-xl group-hover:bg-primary/30 transition-colors shrink-0">
                            <ShieldCheck className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-bold text-lg mb-0.5 tracking-tight uppercase text-xs">Trusted Integrity</p>
                            <p className="text-sm text-gray-400 font-medium leading-tight">31+ Years of Local Excellence</p>
                        </div>
                    </div>

                    <div className="group flex items-center gap-6 p-6 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/15 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] text-left">
                        <div className="bg-primary/20 p-4 rounded-xl group-hover:bg-primary/30 transition-colors shrink-0">
                            <Zap className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-bold text-lg mb-0.5 tracking-tight uppercase text-xs">Proven Results</p>
                            <p className="text-sm text-gray-400 font-medium leading-tight">Strategic & Fast Conversions</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Button size="premium" className="font-bold shadow-2xl shadow-primary/30">
                        Schedule A Consultation
                    </Button>
                    <Button variant="outline" size="premium" className="bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-[#2C2E3B] hover:border-white font-bold shadow-2xl">
                        Contact Michael Teymouri
                    </Button>
                </div>
            </div>
        </section>
    )
}

