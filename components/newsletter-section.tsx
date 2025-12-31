import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center justify-center text-center">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/interior-living-room-modern-house-cit.jpg"
                            alt="Newsletter Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50" />
                    </div>

                    <div className="relative z-10 max-w-2xl px-4 py-12">
                        <h2 className="font-sans text-3xl md:text-5xl font-medium text-white mb-4">
                            Subscribe to Our Real Estate Newsletter
                        </h2>
                        <p className="text-white/80 text-lg mb-8">
                            Get the latest market updates, new listings, and expert advice delivered straight to your inbox.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <Input
                                placeholder="Enter your email address"
                                className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                            />
                            <Button className="h-12 px-8 bg-white text-primary hover:bg-gray-100 font-bold">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
