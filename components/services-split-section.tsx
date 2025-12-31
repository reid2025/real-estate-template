import { CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ServicesSplitSection() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-20">
                    <h2 className="text-sm md:text-base font-bold tracking-[0.2em] text-[#B4A468] uppercase mb-4">
                        OUR SERVICES
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-serif text-[#2C2E3B] font-medium leading-tight">
                        Expert Guidance for Every <span className="text-primary italic">Real Estate Journey</span>
                    </h3>
                </div>

                <div className="space-y-32">
                    {/* Buyer Service - Image Right */}
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                        <div className="w-full lg:w-1/2 order-2 lg:order-1">
                            <div className="max-w-xl">
                                <h4 className="text-primary font-bold text-sm tracking-widest uppercase mb-4">FOR HOME BUYERS</h4>
                                <h3 className="text-3xl md:text-4xl font-serif text-[#2C2E3B] mb-6 leading-tight">
                                    Find Your Perfect Home in Cupertino, CA
                                </h3>
                                <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed font-sans">
                                    Navigating the competitive Cupertino and Bay Area markets requires more than just a search tool. We provide exclusive access and strategic advice to ensure you win your dream home.
                                </p>

                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                    {[
                                        "Off-Market Opportunities",
                                        "Competitive Offer Strategy",
                                        "Hyper-Local Neighborhood Data",
                                        "Full Closing Support"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className="bg-primary/10 p-1 rounded-full">
                                                <CheckCircle2 className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-gray-700 font-medium text-sm">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button size="lg" className="font-bold shadow-xl shadow-primary/10">
                                    Browse Listings
                                </Button>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 order-1 lg:order-2">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-gray-50 rounded-[2.5rem] -z-10 transition-colors group-hover:bg-primary/5"></div>
                                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                                    <img
                                        src="/hero-background-1.jpg"
                                        alt="Modern Silicon Valley Home"
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                                    <p className="text-[#B4A468] font-bold text-xs uppercase tracking-widest mb-1">Local Focus</p>
                                    <p className="text-[#2C2E3B] font-bold text-lg leading-tight text-nowrap">Cupertino & Saratoga Experts</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Seller Service - Image Left */}
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                        <div className="w-full lg:w-1/2">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-gray-50 rounded-[2.5rem] -z-10 transition-colors group-hover:bg-primary/5"></div>
                                <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                                    <img
                                        src="/modern-house-and-lot-philippines.jpg"
                                        alt="Modern Luxury Property"
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                </div>
                                <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-gray-50">
                                    <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">Market Analysis</p>
                                    <p className="text-[#2C2E3B] font-bold text-lg leading-tight text-nowrap">Complimentary Valuations</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className="max-w-xl">
                                <h4 className="text-primary font-bold text-sm tracking-widest uppercase mb-4">FOR HOME SELLERS</h4>
                                <h3 className="text-3xl md:text-4xl font-serif text-[#2C2E3B] mb-6 leading-tight">
                                    Maximize Your Property's Value & Impact
                                </h3>
                                <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed font-sans">
                                    We combine high-end digital marketing with 31+ years of local networking to ensure your home sells for top dollar. Our results speak for themselves.
                                </p>

                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                    {[
                                        "Professional Staging & Photos",
                                        "Targeted Digital Advertising",
                                        "Network-Wide Exposure",
                                        "Luxury-Tier Presentation"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className="bg-primary/10 p-1 rounded-full">
                                                <CheckCircle2 className="w-4 h-4 text-primary" />
                                            </div>
                                            <span className="text-gray-700 font-medium text-sm">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button size="lg" className="font-bold shadow-xl shadow-primary/10">
                                    Sell Your Home
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

