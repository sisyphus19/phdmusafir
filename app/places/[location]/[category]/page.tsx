import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { PlaceCard } from "@/components/ui/PlaceCard";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Props { params: { location: string; category: string } }

export default async function CategoryPage({ params }: Props) {
    const locations = await prisma.location.findMany();
    const location = locations.find(
        (l: (typeof locations)[number]) => l.name.toLowerCase().replace(/\s+/g, "-") === params.location
    );
    if (!location) notFound();

    // Normalize category: "weekend-trips" -> "Weekend Trips"
    const categoryName = params.category
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    const places = await prisma.place.findMany({
        where: { locationId: location.id, category: categoryName },
        orderBy: { orderIndex: "asc" },
    });

    return (
        <div className="container mx-auto px-4 py-16">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
                <Link href="/places" className="hover:text-teal-900">Places</Link>
                <ChevronRight size={14} />
                <Link href={`/places/${params.location}`} className="hover:text-teal-900 capitalize">{location.name}</Link>
                <ChevronRight size={14} />
                <span className="text-gray-900">{categoryName}</span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-serif font-bold text-teal-900 mb-2">{categoryName}</h1>
            <p className="text-gray-500 mb-10">in {location.name}</p>

            {places.length === 0 ? (
                <p className="text-center text-gray-500 py-20">No places in this category yet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {places.map((place: (typeof places)[number]) => (
                        <PlaceCard
                            key={place.id}
                            id={place.id}
                            name={place.name}
                            photo={place.photo}
                            content={place.content}
                            locationSlug={params.location}
                            category={params.category}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
