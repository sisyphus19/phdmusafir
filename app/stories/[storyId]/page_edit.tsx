import { notFound } from "next/navigation";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { Calendar, User } from "lucide-react";

interface Props { params: { storyId: string } }

export default async function StoryPage({ params }: Props) {
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === "admin";

    const story = await prisma.story.findUnique({
        where: { id: params.storyId },
        include: { author: { select: { name: true, image: true } } },
    });

    if (!story || (story.status !== "approved" && !isAdmin)) notFound();

    const dateStr = new Date(story.createdAt).toLocaleDateString("en-IN", {
        day: "numeric", month: "long", year: "numeric",
    });

    return (
        <article className="max-w-4xl mx-auto px-4 py-16">
            {/* Status badge (admin only) */}
            {isAdmin && story.status !== "approved" && (
                <div className="mb-6 inline-block bg-yellow-100 text-yellow-800 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Status: {story.status}
                </div>
            )}

            {/* Title */}
            <h1 className="font-serif font-bold text-teal-900 mb-3">{story.title}</h1>

            {/* Tagline */}
            <p className="text-xl text-gray-600 italic mb-6">{story.tagline}</p>

            {/* Meta */}
            <div className="flex items-center gap-6 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
                <span className="flex items-center gap-1.5">
                    <User size={14} />
                    <span className="font-medium text-teal-900">{story.author?.name || "Anonymous"}</span>
                </span>
                <span className="flex items-center gap-1.5">
                    <Calendar size={14} /> {dateStr}
                </span>
            </div>

            {/* Hero Image */}
            {story.photos?.[0] && (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg mb-10">
                    <Image
                        src={story.photos[0]}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 1024px) 100vw, 900px"
                    />
                </div>
            )}

            {/* Content (rich text HTML) */}
            <div
                className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-teal-900 prose-a:text-orange-500 mb-12"
                dangerouslySetInnerHTML={{ __html: story.content }}
            />

            {/* Photo Gallery */}
            {story.photos?.length > 1 && (
                <section className="mb-12">
                    <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6">Photo Gallery</h2>
                    <ImageGallery photos={story.photos.slice(1)} alt={story.title} />
                </section>
            )}

            {/* Hashtags */}
            {story.hashtags?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200">
                    {story.hashtags.map((tag) => (
                        <span key={tag} className="bg-teal-50 text-teal-900 px-3 py-1 rounded-full text-sm font-medium">
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
        </article>
    );
}
