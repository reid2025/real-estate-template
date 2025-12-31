import { Button } from "@/components/ui/button"
import { Bed, Bath, Move, ArrowRight, MapPin } from "lucide-react"

// Mock Data for "Live" look
const properties = [
    {
        image: "/modern-house-and-lot-philippines.jpg",
        price: "$2,850,000",
        address: "1024 Infinite Loop, Cupertino, CA",
        beds: 4,
        baths: 3,
        sqft: "2,400",
        type: "Single Family",
        badge: "New Listing"
    },
    {
        image: "/luxury-condo-development-philippines.jpg",
        price: "$1,450,000",
        address: "2088 Stevens Creek Blvd, Cupertino, CA",
        beds: 2,
        baths: 2,
        sqft: "1,150",
        type: "Luxury Condo",
        badge: "Open House"
    },
    {
        image: "/modern-luxury-condominium-building-philippines-cit.jpg",
        price: "$3,200,000",
        address: "1999 De Anza Blvd, Cupertino, CA",
        beds: 5,
        baths: 4.5,
        sqft: "3,800",
        type: "Luxury Estate",
        badge: "Featured"
    },
    {
        image: "/luxury-penthouse-philippines.jpg",
        price: "$4,150,000",
        address: "88 Apple Way, Cupertino, CA",
        beds: 3,
        baths: 3.5,
        sqft: "2,900",
        type: "Penthouse",
        badge: "Exclusive"
    },
    {
        image: "/investment-property-philippines.jpg",
        price: "$1,895,000",
        address: "10500 Homestead Rd, Cupertino, CA",
        beds: 3,
        baths: 2.5,
        sqft: "1,800",
        type: "Modern Townhome",
        badge: "Just Sold"
    },
    {
        image: "/modern-condo-metro-manila-philippines.jpg",
        price: "$2,100,000",
        address: "42 Galaxy Dr, Cupertino, CA",
        beds: 4,
        baths: 3,
        sqft: "2,200",
        type: "Modern Condo",
        badge: "Reduced"
    }
]

export function MarketSnapshotSection() {
    return (
        <section className="py-32 bg-[#FAFAFB]">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-24">
                    <h2 className="text-[#B4A468] font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-6 opacity-90">
                        Featured Portfolio
                    </h2>
                    <h3 className="text-3xl md:text-6xl font-serif text-[#2C2E3B] mb-8 font-medium leading-tight">
                        Explore Homes for Sale in <span className="text-primary italic">Cupertino, CA</span>
                    </h3>
                    <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-sans leading-relaxed">
                        Discover the latest Cupertino real estate listings
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
                    {properties.map((property, index) => (
                        <div key={index} className="group flex flex-col h-full bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-2">
                            {/* Image Container - Clipped by Card Radius */}
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <img
                                    src={property.image}
                                    alt={property.address}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                {/* Glass Badge */}
                                <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[9px] font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                                    {property.badge}
                                </div>
                                {/* Price Overlay */}
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10">
                                    <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">{property.type}</p>
                                    <p className="text-white font-bold text-3xl tracking-tight leading-none">{property.price}</p>
                                </div>
                            </div>

                            {/* Content Area */}
                            <div className="py-8 px-8 flex flex-col flex-1">
                                <h4 className="text-[#2C2E3B] font-bold text-xl leading-tight mb-6 group-hover:text-primary transition-colors line-clamp-1">{property.address}</h4>

                                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-6">
                                    <div className="flex gap-6">
                                        <div className="flex items-center gap-2">
                                            <Bed className="w-4 h-4 text-gray-400" />
                                            <span className="font-bold text-[#2C2E3B] text-sm">{property.beds}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Bath className="w-4 h-4 text-gray-400" />
                                            <span className="font-bold text-[#2C2E3B] text-sm">{property.baths}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Move className="w-4 h-4 text-gray-400" />
                                            <span className="font-bold text-[#2C2E3B] text-sm">{property.sqft}</span>
                                        </div>
                                    </div>
                                    <Button variant="ghost" className="p-0 h-auto hover:bg-transparent text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                                        Details
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Button size="premium" className="font-bold shadow-2xl shadow-primary/20">
                        Browse Full Inventory
                    </Button>
                </div>
            </div>
        </section>
    )
}

