import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredStories = [
    {
        id: 1,
        title: "Sunrise Over the Himalayas: A Research Retreat",
        excerpt: "Finding clarity amidst the peaks. How high altitudes shifted my perspective on my thesis.",
        category: "India",
        date: "Oct 12, 2023",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop",
        slug: "himalayas-retreat"
    },
    {
        id: 2,
        title: "Cafés of Paris: Writing My Dissertation",
        excerpt: "The best spots in the Latin Quarter to sip espresso and write about existentialism.",
        category: "France",
        date: "Sep 28, 2023",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop",
        slug: "paris-cafes"
    },
    {
        id: 3,
        title: "Kyoto in Autumn: Colors of history",
        excerpt: "Exploring the ancient temples of Kyoto as the leaves turn gold and crimson.",
        category: "Japan",
        date: "Nov 15, 2023",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
        slug: "kyoto-autumn"
    }
];

export function FeaturedStories() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Latest Journal Entries</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">Featured Stories</h2>
                    </div>
                    <Button variant="link" asChild className="text-teal-900 hover:text-orange-500 hidden md:inline-flex group">
                        <Link href="/stories" className="text-lg flex items-center">
                            View All Stories <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {featuredStories.map((story) => (
                        <Link href={`/stories/${story.slug}`} key={story.id} className="group block">
                            <article className="bg-white h-full flex flex-col">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-6 shadow-md">
                                    <Image
                                        src={story.image}
                                        alt={story.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-900 rounded-sm">
                                        {story.category}
                                    </div>
                                </div>

                                <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
                                    <span className="flex items-center"><Calendar size={14} className="mr-1" /> {story.date}</span>
                                    <span className="flex items-center"><Clock size={14} className="mr-1" /> {story.readTime}</span>
                                </div>

                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                                    {story.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed line-clamp-3 mb-4">
                                    {story.excerpt}
                                </p>

                                <span className="text-teal-900 font-medium inline-flex items-center group-hover:underline decoration-orange-500 underline-offset-4 mt-auto">
                                    Read Full Story
                                </span>
                            </article>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Button variant="outline" asChild className="border-teal-900 text-teal-900">
                        <Link href="/stories">View All Stories</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
