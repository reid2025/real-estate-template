"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function SearchWidget() {
    const [activeTab, setActiveTab] = useState("buy")

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-2">
            {/* Tabs - Modern Minimalist */}
            <div className="flex gap-1 pl-4 mb-2">
                {["buy", "rent"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-t-2xl text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${activeTab === tab
                            ? "bg-white/10 text-white backdrop-blur-md border-t border-x border-white/20"
                            : "text-white/60 hover:text-white"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Omnibar Search - Glassmorphism Aesthetic */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-white/10 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-white/10 backdrop-blur-2xl rounded-[2.5rem] p-3 flex items-center w-full border border-white/20 shadow-2xl transition-all duration-300 focus-within:bg-white/15">
                    {/* Search Icon */}
                    <div className="pl-6 pr-4">
                        <Search className="h-6 w-6 text-white/50 group-hover:text-primary transition-colors" />
                    </div>

                    {/* Main Input */}
                    <div className="flex-1">
                        <Input
                            placeholder="Enter City, Neighborhood, or Address"
                            className="h-14 w-full border-none bg-transparent shadow-none focus-visible:ring-0 text-lg placeholder:text-white/40 text-white font-medium"
                        />
                    </div>

                    {/* Search Button */}
                    <div className="pl-2">
                        <Button size="premium">
                            Search
                        </Button>
                    </div>
                </div>
            </div>

            {/* Suggested Tags (Optional Polish) */}
            <div className="flex justify-center gap-6 mt-6 opacity-60">
                <p className="text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full"></span> Cupertino
                </p>
                <p className="text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full"></span> Saratoga
                </p>
                <p className="text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full"></span> Los Altos
                </p>
            </div>
        </div>
    )
}

