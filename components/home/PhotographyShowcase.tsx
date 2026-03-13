import Image from "next/image";
import { Camera } from "lucide-react";

const photos = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop",
        location: "Yosemite, USA",
        size: "tall"
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1476900543704-4312b78632f8?q=80&w=1887&auto=format&fit=crop",
        location: "Alps, Switzerland",
        size: "small"
    },
    {
        id: 3,
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
        location: "Road to Nowhere",
        size: "small"
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop",
        location: "Lake Louise, Canada",
        size: "wide"
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop",
        location: "Maldives",
        size: "tall"
    },
    {
        id: 6,
        url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
        location: "The unknown",
        size: "small"
    }
];

export function PhotographyShowcase() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Visual Diary</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">Captured Moments</h2>
                    </div>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {photos.map((photo) => (
                        <div key={photo.id} className="relative group overflow-hidden rounded-lg break-inside-avoid">
                            <Image
                                src={photo.url}
                                alt={photo.location}
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-6">
                                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 transform">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Camera size={16} />
                                        <span className="text-sm font-medium tracking-wide">Sony A7III</span>
                                    </div>
                                    <h4 className="text-lg font-serif font-bold">{photo.location}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
