import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PlusCircle, MapPin } from "lucide-react";

export const metadata = { title: "Places | PhD Musafir" };

export default async function PlacesPage() {
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === "admin";

    const locations = await prisma.location.findMany({ orderBy: { name: "asc" } });

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">
                        Explore
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">Places</h1>
                </div>
                {isAdmin && (
                    <Link
                        href="/places/add-location"
                        className="mt-6 md:mt-0 inline-flex items-center gap-2 bg-teal-900 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-teal-800 transition-colors"
                    >
                        <PlusCircle size={18} />
                        Add New Location
                    </Link>
                )}
            </div>

            {locations.length === 0 ? (
                <p className="text-center text-gray-500 py-20 text-lg">No locations added yet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {locations.map((loc: (typeof locations)[number]) => {
                        const slug = loc.name.toLowerCase().replace(/\s+/g, "-");
                        const cover = loc.coverImage || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop";
                        return (
                            <Link key={loc.id} href={`/places/${slug}`} className="group block">
                                <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
                                    <div className="relative aspect-[16/10] overflow-hidden">
                                        <Image
                                            src={cover}
                                            alt={loc.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <h2 className="absolute bottom-4 left-4 text-white font-serif font-bold text-2xl flex items-center gap-2">
                                            <MapPin size={18} className="text-orange-400" />
                                            {loc.name}
                                        </h2>
                                    </div>
                                    {loc.description && (
                                        <p className="p-4 text-gray-600 text-sm line-clamp-2">{loc.description}</p>
                                    )}
                                </article>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
