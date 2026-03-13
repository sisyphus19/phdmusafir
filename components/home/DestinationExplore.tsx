import Link from "next/link";
import Image from "next/image";

const regions = [
    {
        name: "Europe",
        image: "https://images.unsplash.com/photo-1473951574080-01fe2a681c9f?q=80&w=2071&auto=format&fit=crop",
        slug: "europe",
        count: "12 Stories"
    },
    {
        name: "Asia",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1994&auto=format&fit=crop",
        slug: "asia",
        count: "8 Stories"
    },
    {
        name: "India",
        image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop",
        slug: "india",
        count: "15 Stories"
    },
    {
        name: "Middle East",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1776&auto=format&fit=crop",
        slug: "middle-east",
        count: "5 Stories"
    },
    {
        name: "Americas",
        image: "https://images.unsplash.com/photo-1518182170546-0766dac6fbb0?q=80&w=1926&auto=format&fit=crop",
        slug: "americas",
        count: "7 Stories"
    }
];

export function DestinationExplore() {
    return (
        <section className="py-20 bg-off-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Wanderlust Awaits</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">Explore by Destination</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
                    {regions.map((region, index) => (
                        <Link
                            href={`/destinations/${region.slug}`}
                            key={region.slug}
                            className={`relative group overflow-hidden rounded-lg cursor-pointer ${index === 0 ? "lg:col-span-2 lg:row-span-2 lg:h-full" : ""
                                }`}
                        >
                            <Image
                                src={region.image}
                                alt={region.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                                <h3 className="text-3xl font-serif font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {region.name}
                                </h3>
                                <span className="text-sm font-medium tracking-wider opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                                    {region.count}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
