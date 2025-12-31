import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Mail } from "lucide-react"

export function AgentsSection() {
    const agents = [
        { name: "Edward S.", role: "Senior Agent", image: "/placeholder-agent-1.jpg" }, // Ideally need real placeholder images
        { name: "Sarah M.", role: "Luxury Specialist", image: "/placeholder-agent-2.jpg" },
        { name: "James D.", role: "Property Consultant", image: "/placeholder-agent-3.jpg" },
        { name: "Michael R.", role: "Buying Agent", image: "/placeholder-agent-4.jpg" },
    ]

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="font-sans text-3xl md:text-5xl font-bold mb-4 text-primary">
                        Start Your Journey With Our
                        <br />
                        Amazing Agents
                    </h2>
                </div>

                <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
                    {agents.map((agent, i) => (
                        <Card key={i} className="border-none shadow-none group">
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-gray-200">
                                {/* Placeholder generic avatar since we might not have specific files yet */}
                                <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-gray-500">
                                    Portrait
                                </div>
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <Button size="icon" variant="secondary" className="rounded-full bg-white text-primary hover:bg-gray-100">
                                        <Linkedin className="h-4 w-4" />
                                    </Button>
                                    <Button size="icon" variant="secondary" className="rounded-full bg-white text-primary hover:bg-gray-100">
                                        <Mail className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="text-left">
                                <h3 className="font-bold text-lg text-primary">{agent.name}</h3>
                                <p className="text-sm text-muted-foreground">{agent.role}</p>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8">
                        Join Our Team
                    </Button>
                </div>
            </div>
        </section>
    )
}
