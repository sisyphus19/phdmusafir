import Link from "next/link";
import Image from "next/image";
import { Calendar, Hash } from "lucide-react";

interface StoryCardProps {
    id: string;
    title: string;
    tagline: string;
    photos: string[];
    hashtags: string[];
    author: { name: string | null; image: string | null };
    createdAt: string | Date;
}

export function StoryCard({ id, title, tagline, photos, hashtags, author, createdAt }: StoryCardProps) {
    const coverPhoto = photos?.[0] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop";
    const dateStr = new Date(createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    return (
        <Link href={`/stories/${id}`} className="group block">
            <article className="bg-white h-full flex flex-col">
                {/* Cover Photo */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-5 shadow-md">
                    <Image
                        src={coverPhoto}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                {/* Meta */}
                <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
                    <span className="flex items-center gap-1">
                        <Calendar size={14} /> {dateStr}
                    </span>
                    {author?.name && (
                        <span className="font-medium text-teal-900">{author.name}</span>
                    )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {title}
                </h3>

                {/* Tagline */}
                <p className="text-gray-600 leading-relaxed line-clamp-2 mb-4 text-sm flex-grow">
                    {tagline}
                </p>

                {/* Hashtags */}
                {hashtags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-auto">
                        {hashtags.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="inline-flex items-center gap-0.5 text-xs font-medium text-teal-900 bg-teal-50 px-2 py-0.5 rounded-full"
                            >
                                <Hash size={10} />
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </article>
        </Link>
    );
}
