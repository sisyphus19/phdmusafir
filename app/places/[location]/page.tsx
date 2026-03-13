import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PlusCircle } from "lucide-react";

const DEFAULT_CATEGORIES = ["Picnic", "Weekend Trips", "Food", "Heritage", "Hidden Gems"];

interface Props { params: { location: string } }

export default async function LocationPage({ params }: Props) {
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === "admin";

    // Find location by slug (name lowercased with dashes)
    const locations = await prisma.location.findMany();
    const location = locations.find(
        (l: (typeof locations)[number]) => l.name.toLowerCase().replace(/\s+/g, "-") === params.location
    );
    if (!location) notFound();

    // Get unique categories for this location
    const places = await prisma.place.findMany({
        where: { locationId: location.id },
        select: { category: true },
        distinct: ["category"],
    });
    const categories: string[] = places.length > 0 ? Array.from(new Set(places.map((p: (typeof places)[number]) => p.category))) : DEFAULT_CATEGORIES;

    const cover = location.coverImage || "https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?w=1200&auto=format&fit=crop";

    return (
        <div>
            {/* Hero */}
            <div className="relative h-72 md:h-96 w-full">
                <Image src={cover} alt={location.name} fill className="object-cover" priority sizes="100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-8 left-8">
                    <h1 className="text-white font-serif font-bold text-4xl md:text-5xl mb-2">{location.name}</h1>
                    {location.description && (
                        <p className="text-white/80 max-w-xl">{location.description}</p>
                    )}
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-serif font-bold text-teal-900">Explore Categories</h2>
                    {isAdmin && (
                        <Link
                            href={`/places/${params.location}/add-place`}
                            className="inline-flex items-center gap-2 bg-teal-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-800 transition-colors"
                        >
                            <PlusCircle size={16} />
                            Add New Place
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat: string) => {
                        const catSlug = cat.toLowerCase().replace(/\s+/g, "-");
                        return (
                            <Link
                                key={cat}
                                href={`/places/${params.location}/${catSlug}`}
                                className="group block bg-white border border-gray-200 rounded-lg p-6 hover:border-teal-900 hover:shadow-md transition-all"
                            >
                                <h3 className="text-xl font-serif font-bold text-gray-900 group-hover:text-teal-900 transition-colors">
                                    {cat}
                                </h3>
                                <p className="text-gray-500 text-sm mt-2">Explore {cat} spots in {location.name}</p>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
