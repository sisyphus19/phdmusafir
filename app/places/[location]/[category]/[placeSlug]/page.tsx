import { notFound } from "next/navigation";
import Image from "next/image";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";

interface Props { params: { location: string; category: string; placeSlug: string } }

export default async function PlacePage({ params }: Props) {
    const locations = await prisma.location.findMany();
    const location = locations.find(
        (l: (typeof locations)[number]) => l.name.toLowerCase().replace(/\s+/g, "-") === params.location
    );
    if (!location) notFound();

    const place = await prisma.place.findFirst({
        where: { id: params.placeSlug, locationId: location.id },
    });
    if (!place) notFound();

    const categoryLabel = params.category
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    return (
        <article className="max-w-4xl mx-auto px-4 py-16">
            {/* Breadcrumb */}
            <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-8">
                <Link href="/places" className="hover:text-teal-900">Places</Link>
                <ChevronRight size={14} />
                <Link href={`/places/${params.location}`} className="hover:text-teal-900">{location.name}</Link>
                <ChevronRight size={14} />
                <Link href={`/places/${params.location}/${params.category}`} className="hover:text-teal-900">{categoryLabel}</Link>
                <ChevronRight size={14} />
                <span className="text-gray-900">{place.name}</span>
            </nav>

            {/* Title */}
            <h1 className="font-serif font-bold text-teal-900 flex items-center gap-2 mb-2">
                <MapPin className="text-orange-500 w-7 h-7 flex-shrink-0" />
                {place.name}
            </h1>
            <p className="text-gray-500 mb-8 capitalize">{location.name} · {categoryLabel}</p>

            {/* Photo */}
            {place.photo && (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg mb-10">
                    <Image
                        src={place.photo}
                        alt={place.name}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 1024px) 100vw, 900px"
                    />
                </div>
            )}

            {/* Content */}
            <div
                className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-teal-900 prose-a:text-orange-500"
                dangerouslySetInnerHTML={{ __html: place.content }}
            />
        </article>
    );
}
