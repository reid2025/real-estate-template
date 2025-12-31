import { CheckCircle2 } from "lucide-react"

export function WhyChooseUsSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image Column */}
                    <div className="relative h-full min-h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src="/professional-filipino-real-estate-agent-office.jpg"
                            alt="MT Real Estate Group Office"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/10"></div>
                    </div>

                    {/* Content Column */}
                    <div>
                        {/* H2 Heading */}
                        <h2 className="text-sm md:text-base font-bold tracking-widest text-[#B4A468] uppercase mb-4">
                            WHY CHOOSE MT REAL ESTATE GROUP
                        </h2>

                        {/* Subheading */}
                        <h3 className="text-4xl md:text-5xl font-serif text-[#2C2E3B] mb-8 font-medium leading-tight">
                            Local Expertise. Proven Results. Personalized Service.
                        </h3>

                        {/* Body Paragraph */}
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                            MT Real Estate Group is a Cupertino-based real estate team dedicated to helping clients succeed in one of Silicon Valley’s most competitive markets. We combine deep local knowledge, modern technology, and proven Keller Williams systems to deliver outstanding results.
                        </p>

                        {/* List Section */}
                        <div className="space-y-6 mb-12">
                            <h4 className="text-xl font-bold text-[#2C2E3B] mb-6">Why clients choose us:</h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                                <div className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[#B4A468] flex-shrink-0 mt-1" />
                                    <span className="text-gray-700 font-medium">Local specialists in Cupertino & Silicon Valley</span>
                                </div>

                                <div className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[#B4A468] flex-shrink-0 mt-1" />
                                    <span className="text-gray-700 font-medium">Strategic pricing and negotiation expertise</span>
                                </div>

                                <div className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[#B4A468] flex-shrink-0 mt-1" />
                                    <span className="text-gray-700 font-medium">Personalized buying and selling strategies</span>
                                </div>

                                <div className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-[#B4A468] flex-shrink-0 mt-1" />
                                    <span className="text-gray-700 font-medium">Trusted Keller Williams network and tools</span>
                                </div>
                            </div>
                        </div>

                        {/* Closing Text */}
                        <div className="border-l-4 border-[#B4A468] pl-6">
                            <p className="text-xl text-[#2C2E3B] font-medium italic">
                                "Whether you’re a first-time buyer or a seasoned homeowner, we’re here to guide you every step of the way."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
