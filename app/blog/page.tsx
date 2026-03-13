import prisma from "@/lib/prisma";
import { BlogCard } from "@/components/ui/BlogCard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export const metadata = {
    title: "Blog | PhD Musafir",
    description: "Editorial posts and reflections from the academic wanderer.",
};

export default async function BlogPage() {
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === "admin";

    const blogs = await prisma.blog.findMany({
        include: { author: { select: { name: true, image: true } } },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="container mx-auto px-4 py-16">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">
                        Editorial
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">Blog</h1>
                </div>
                {isAdmin && (
                    <Link
                        href="/blog/create"
                        className="mt-6 md:mt-0 inline-flex items-center gap-2 bg-teal-900 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-teal-800 transition-colors"
                    >
                        <PlusCircle size={18} />
                        New Post
                    </Link>
                )}
            </div>

            {blogs.length === 0 ? (
                <p className="text-center text-gray-500 py-20 text-lg">No blog posts yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog: (typeof blogs)[number]) => (
                        <BlogCard
                            key={blog.id}
                            id={blog.id}
                            title={blog.title}
                            content={blog.content}
                            coverImage={blog.coverImage}
                            tags={blog.tags}
                            author={blog.author}
                            createdAt={blog.createdAt}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
