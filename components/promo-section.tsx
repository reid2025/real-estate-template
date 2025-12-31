import { Button } from "@/components/ui/button"

export function PromoSection() {
    return (
        <section className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white max-w-7xl mx-auto min-h-[500px] flex items-center">
                    {/* Background Image (Covering Left mostly) */}
                    <div className="absolute inset-0 w-full md:w-2/3 h-full">
                        <img
                            src="/modern-luxury-condominium-building-philippines-cit.jpg"
                            alt="Luxury Building"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Content Card (Floating Right) */}
                    <div className="relative z-10 w-full md:w-1/2 ml-auto p-4 md:p-12">
                        <div className="bg-white/95 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-lg">
                            <h2 className="font-sans text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                                Find where you right belong
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                We help you find more than just a house — we help you find a community, a lifestyle, and a place to call home. Our approach is personal, detailed, and completely transparent.
                            </p>
                            <Button className="bg-primary text-white hover:bg-primary/90 px-8 h-12 text-base font-medium">
                                Explore Communities
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
