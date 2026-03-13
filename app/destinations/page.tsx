import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const allDestinations = [
    {
        id: 1,
        name: "Kyoto, Japan",
        region: "Asia",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
        count: 5
    },
    {
        id: 2,
        name: "Paris, France",
        region: "Europe",
        image: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop",
        count: 8
    },
    {
        id: 3,
        name: "Himachal, India",
        region: "India",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop",
        count: 3
    },
    {
        id: 4,
        name: "Santorini, Greece",
        region: "Europe",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2029&auto=format&fit=crop",
        count: 6
    },
    {
        id: 5,
        name: "Petra, Jordan",
        region: "Middle East",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1776&auto=format&fit=crop",
        count: 2
    },
    {
        id: 6,
        name: "Yosemite, USA",
        region: "Americas",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop",
        count: 4
    }
];

export default function DestinationsPage() {
    return (
        <div className="bg-off-white min-h-screen pb-20">
            <div className="bg-teal-900 py-20 text-center text-white">
                <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Destinations</h1>
                <p className="text-xl text-teal-100 max-w-2xl mx-auto font-light">
                    A collection of places that have shaped my understanding of the world.
                </p>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto flex flex-wrap gap-4 justify-center">
                    {["All", "Europe", "Asia", "India", "Middle East", "Americas"].map((filter, idx) => (
                        <Button
                            key={filter}
                            variant={idx === 0 ? "default" : "ghost"}
                            className={idx === 0 ? "bg-orange-500 hover:bg-orange-600 rounded-full" : "rounded-full hover:bg-teal-50 hover:text-teal-900"}
                        >
                            {filter}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allDestinations.map((dest) => (
                        <Link href={`#`} key={dest.id} className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={dest.image}
                                    alt={dest.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-900 rounded-sm">
                                    {dest.region}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-serif font-bold text-teal-900 mb-2 group-hover:text-orange-500 transition-colors">
                                    {dest.name}
                                </h3>
                                <div className="flex justify-between items-center text-gray-500 text-sm">
                                    <span className="flex items-center"><MapPin size={14} className="mr-1" /> View Guide</span>
                                    <span>{dest.count} Stories</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
