import { CheckCircle2, Award, Heart, Users, Phone, Mail, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutAgentSection() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Artistic Background Element */}
            <div className="absolute top-20 right-[-5%] opacity-[0.03] select-none pointer-events-none hidden lg:block">
                <Quote className="w-[500px] h-[500px] text-[#2C2E3B] rotate-12" />
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Image Column - Centered with Floating Depth */}
                    <div className="w-full lg:w-5/12 relative group flex justify-center">
                        <div className="relative max-w-sm w-full">
                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[3/4] w-full bg-[#2C2E3B]/5 transition-transform duration-700 hover:scale-[1.02]">
                                <img
                                    src="/Michael Teymouri.jpeg"
                                    alt="Michael Teymouri - Professional Realtor"
                                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8">
                                    <p className="text-primary font-bold text-sm uppercase tracking-widest mb-1">Expert Representation</p>
                                    <p className="text-white text-lg font-medium">Fluent in 5 Languages</p>
                                </div>
                            </div>
                            {/* Elegant Decorative Frame - Relative to centered image */}
                            <div className="absolute -z-10 top-10 -left-10 w-full h-full border border-primary/20 rounded-[2.5rem] hidden lg:block"></div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="w-full lg:w-7/12">
                        <div className="max-w-2xl">
                            <h2 className="text-[#B4A468] font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 opacity-90">
                                MEET YOUR REALTOR
                            </h2>
                            <h3 className="text-3xl md:text-6xl font-serif text-[#2C2E3B] mb-8 font-medium leading-[1.1]">
                                About Michael <span className="text-primary italic">Teymouri</span>
                            </h3>

                            <div className="space-y-6 text-base md:text-lg text-gray-600 mb-12 leading-relaxed font-sans">
                                <p>
                                    With over <strong>20 years of experience</strong> and an impressive <strong>85% referral rate</strong>, Michael Teymouri has earned a reputation for professionalism, integrity, and exceeding client expectations.
                                </p>
                                <p>
                                    A Cal State University alum and <strong>Sres® (Seniors Real Estate Specialist)</strong>, Michael brings a unique blend of local market expertise and financial insight. Whether working with first-time homebuyers or tech investors, his philosophy is simple: the client always comes first.
                                </p>
                            </div>

                            {/* Core Values - Glass aesthetic */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                {[
                                    { icon: Award, label: "Proven Expertise", desc: "20+ Years, SRES® Certified" },
                                    { icon: Heart, label: "Community Focused", desc: "Proud donor to MVEF" },
                                    { icon: Users, label: "Client Centric", desc: "Win-Win Philosophy" },
                                    { icon: CheckCircle2, label: "Integrity First", desc: "Honesty in every deal" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50/50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-transparent transition-all duration-300">
                                        <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors">
                                            <item.icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#2C2E3B] text-sm uppercase tracking-wider">{item.label}</h4>
                                            <p className="text-xs text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-10 items-start sm:items-center">
                                <div className="flex items-center gap-4">
                                    <div className="h-1 w-12 bg-primary"></div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Contact Direct</p>
                                        <p className="font-bold text-[#2C2E3B] text-xl tracking-tight">(650) 678-5430</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="h-1 w-12 bg-primary"></div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Send Inquiry</p>
                                        <p className="font-bold text-[#2C2E3B] text-xl tracking-tight">Mteymouri@kw.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

