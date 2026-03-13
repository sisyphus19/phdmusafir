import { notFound } from "next/navigation";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { Calendar, User, Tag } from "lucide-react";

interface Props { params: { blogId: string } }

export default async function BlogPostPage({ params }: Props) {
    const blog = await prisma.blog.findUnique({
        where: { id: params.blogId },
        include: { author: { select: { name: true, image: true } } },
    });

    if (!blog) notFound();

    const dateStr = new Date(blog.createdAt).toLocaleDateString("en-IN", {
        day: "numeric", month: "long", year: "numeric",
    });

    return (
        <article className="max-w-4xl mx-auto px-4 py-16">
            {/* Tags */}
            {blog.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {blog.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-orange-500">
                            <Tag size={10} /> {tag}
                        </span>
                    ))}
                </div>
            )}

            {/* Title */}
            <h1 className="font-serif font-bold text-teal-900 mb-4">{blog.title}</h1>

            {/* Meta */}
            <div className="flex items-center gap-6 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
                <span className="flex items-center gap-1.5">
                    <User size={14} />
                    <span className="font-medium text-teal-900">{blog.author?.name || "Admin"}</span>
                </span>
                <span className="flex items-center gap-1.5">
                    <Calendar size={14} /> {dateStr}
                </span>
            </div>

            {/* Hero Image */}
            {blog.coverImage && (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg mb-10">
                    <Image
                        src={blog.coverImage}
                        alt={blog.title}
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
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />
        </article>
    );
}
