import Link from "next/link";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { StoryCard } from "@/components/ui/StoryCard";
import { PlusCircle } from "lucide-react";

export const metadata = {
    title: "Stories | PhD Musafir",
    description: "Travel stories from the academic wanderer.",
};

export default async function StoriesPage() {
    const session = await getServerSession(authOptions);

    const stories = await prisma.story.findMany({
        where: { status: "approved" },
        include: { author: { select: { name: true, image: true } } },
        orderBy: { createdAt: "desc" },
        take: 18,
    });

    return (
        <div className="container mx-auto px-4 py-16">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">
                        Community Journal
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">
                        Travel Stories
                    </h1>
                </div>
                {session && (
                    <Link
                        href="/stories/create"
                        className="mt-6 md:mt-0 inline-flex items-center gap-2 bg-teal-900 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-teal-800 transition-colors"
                    >
                        <PlusCircle size={18} />
                        Insert Story
                    </Link>
                )}
            </div>

            {/* Grid */}
            {stories.length === 0 ? (
                <p className="text-center text-gray-500 py-20 text-lg">
                    No stories yet. Be the first to share yours!
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {stories.map((story) => (
                        <StoryCard
                            key={story.id}
                            id={story.id}
                            title={story.title}
                            tagline={story.tagline}
                            photos={story.photos}
                            hashtags={story.hashtags}
                            author={story.author}
                            createdAt={story.createdAt}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
