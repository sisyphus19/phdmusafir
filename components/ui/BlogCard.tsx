import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";

interface BlogCardProps {
    id: string;
    title: string;
    content: string; // raw content — we'll show a snippet
    coverImage?: string | null;
    tags: string[];
    author: { name: string | null; image: string | null };
    createdAt: string | Date;
}

export function BlogCard({ id, title, content, coverImage, tags, author, createdAt }: BlogCardProps) {
    const cover = coverImage || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop";
    const dateStr = new Date(createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    // Plain-text snippet from HTML content
    const snippet = content.replace(/<[^>]+>/g, "").slice(0, 120) + "…";

    return (
        <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <Link href={`/blog/${id}`} className="block">
                {/* Cover Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                        src={cover}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                <div className="p-6">
                    {/* Tags */}
                    {tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.slice(0, 2).map((tag) => (
                                <span key={tag} className="text-xs font-bold uppercase tracking-widest text-orange-500">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-teal-900 transition-colors line-clamp-2">
                        {title}
                    </h3>

                    {/* Snippet */}
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                        {snippet}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-gray-500">
                            <Calendar size={14} /> {dateStr}
                        </span>
                        <span className="text-teal-900 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            Read more <ArrowRight size={14} />
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
}
