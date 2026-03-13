import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";

interface PlaceCardProps {
    id: string;
    name: string;
    photo?: string | null;
    content: string;
    locationSlug: string;
    category: string;
    placeSlug?: string;
}

export function PlaceCard({ id, name, photo, content, locationSlug, category, placeSlug }: PlaceCardProps) {
    const cover = photo || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop";
    const slug = placeSlug || id;
    const snippet = content.replace(/<[^>]+>/g, "").slice(0, 100) + "…";

    return (
        <Link href={`/places/${locationSlug}/${category}/${slug}`} className="group block">
            <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                {/* Photo */}
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={cover}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors flex items-center gap-1">
                        <MapPin size={14} className="text-orange-500 flex-shrink-0" />
                        {name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 flex-grow">
                        {snippet}
                    </p>
                </div>
            </article>
        </Link>
    );
}
