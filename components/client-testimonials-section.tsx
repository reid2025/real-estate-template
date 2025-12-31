import { Button } from "@/components/ui/button"
import { Star, Quote } from "lucide-react"

export function ClientTestimonialsSection() {
    return (
        <section className="py-24 bg-[#FAFAFB]">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-20">
                    <h2 className="text-sm md:text-base font-bold tracking-[0.2em] text-[#B4A468] uppercase mb-4">
                        TESTIMONIALS & CLIENT REVIEWS
                    </h2>

                    <h3 className="text-3xl md:text-5xl font-serif text-[#2C2E3B] mb-6 font-medium leading-tight">
                        Trusted by Cupertino's most <span className="text-primary italic">discerning clients</span>
                    </h3>

                    <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto font-sans leading-relaxed">
                        Our reputation is built on transparency, dedication, and exceptional results. Discover what our clients have to say about working with Michael Teymouri.
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                    {[
                        {
                            text: "Michael made buying our dream home in Cupertino seamless. His local knowledge and negotiation skills are truly unmatched in the Bay Area.",
                            author: "Sarah & James T.",
                            type: "Bought in Cupertino"
                        },
                        {
                            text: "We sold our home for well over asking price thanks to their strategic marketing. I highly recommend them to any seller looking for top value.",
                            author: "Michael R.",
                            type: "Sold in Saratoga"
                        },
                        {
                            text: "Professional, honest, and always available. They guided us through every step of the complex process with absolute ease and clarity.",
                            author: "Jennifer L.",
                            type: "Bought in Sunnyvale"
                        }
                    ].map((review, i) => (
                        <div key={i} className="group relative bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                            {/* Quote Icon Background */}
                            <div className="absolute top-8 right-10 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                                <Quote className="w-20 h-20 text-[#2C2E3B] fill-current" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex gap-1 mb-6 text-primary">
                                    {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                                </div>
                                <p className="text-[#2C2E3B] text-xl font-sans italic mb-10 leading-[1.8] tracking-tight">"{review.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="h-1 w-10 bg-[#B4A468]"></div>
                                    <div>
                                        <p className="font-bold text-[#2C2E3B] text-lg">{review.author}</p>
                                        <p className="text-xs text-[#B4A468] font-bold uppercase tracking-widest">{review.type}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {[
                            "Strategic Negotiation",
                            "Hyper-Local Market Data",
                            "White-Glove Service"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 bg-[#2C2E3B]/5 px-6 py-2.5 rounded-full border border-[#2C2E3B]/10">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                                <span className="font-bold text-[#2C2E3B] text-xs uppercase tracking-widest">{item}</span>
                            </div>
                        ))}
                    </div>

                    <Button size="lg" className="font-bold shadow-2xl shadow-primary/10">
                        Read All Client Reviews
                    </Button>
                </div>
            </div>
        </section>
    )
}

