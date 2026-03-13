import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, Trash2, BookOpen, Map, Users, FileText } from "lucide-react";

export const metadata = { title: "Admin Dashboard | PhD Musafir" };

export default async function AdminPage() {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") redirect("/");

    const [pendingStories, allBlogs, allLocations, allUsers] = await Promise.all([
        prisma.story.findMany({
            where: { status: "pending" },
            include: { author: { select: { name: true, email: true } } },
            orderBy: { createdAt: "desc" },
        }),
        prisma.blog.findMany({
            include: { author: { select: { name: true } } },
            orderBy: { createdAt: "desc" },
        }),
        prisma.location.findMany({ include: { places: true } }),
        prisma.user.findMany({ orderBy: { role: "asc" } }),
    ]);

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="mb-10">
                <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Control Panel</span>
                <h1 className="font-serif font-bold text-teal-900">Admin Dashboard</h1>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                    { label: "Pending Stories", value: pendingStories.length, icon: FileText, color: "text-orange-500" },
                    { label: "Blog Posts", value: allBlogs.length, icon: BookOpen, color: "text-teal-900" },
                    { label: "Locations", value: allLocations.length, icon: Map, color: "text-teal-900" },
                    { label: "Users", value: allUsers.length, icon: Users, color: "text-gray-600" },
                ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <Icon className={`w-7 h-7 mb-2 ${color}`} />
                        <div className="text-3xl font-bold text-gray-900">{value}</div>
                        <div className="text-sm text-gray-500">{label}</div>
                    </div>
                ))}
            </div>

            {/* Pending Story Approvals */}
            <section className="mb-12">
                <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-orange-500" />
                    Pending Story Approvals
                </h2>
                {pendingStories.length === 0 ? (
                    <p className="text-gray-500">No stories awaiting review. ✓</p>
                ) : (
                    <div className="space-y-4">
                        {pendingStories.map((story: (typeof pendingStories)[number]) => (
                            <div key={story.id} className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">{story.title}</h3>
                                    <p className="text-sm text-gray-500">{story.tagline}</p>
                                    <p className="text-xs text-gray-400 mt-1">By {story.author?.name || story.author?.email} · {new Date(story.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <Link href={`/stories/${story.id}`} className="text-xs text-teal-900 underline">Preview</Link>
                                    <form action={`/api/stories/${story.id}`} method="PATCH" className="contents">
                                        <AdminActionButton storyId={story.id} action="approved" />
                                        <AdminActionButton storyId={story.id} action="rejected" />
                                    </form>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Blog Posts */}
            <section className="mb-12">
                <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-teal-900" />
                    Blog Posts
                </h2>
                {allBlogs.length === 0 ? (
                    <p className="text-gray-500">No blog posts yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-200 text-left">
                                    <th className="pb-3 font-semibold text-gray-600">Title</th>
                                    <th className="pb-3 font-semibold text-gray-600 hidden md:table-cell">Author</th>
                                    <th className="pb-3 font-semibold text-gray-600 hidden md:table-cell">Date</th>
                                    <th className="pb-3 font-semibold text-gray-600">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allBlogs.map((blog: (typeof allBlogs)[number]) => (
                                    <tr key={blog.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 font-medium text-gray-900">
                                            <Link href={`/blog/${blog.id}`} className="hover:text-teal-900">{blog.title}</Link>
                                        </td>
                                        <td className="py-3 text-gray-500 hidden md:table-cell">{blog.author.name}</td>
                                        <td className="py-3 text-gray-400 hidden md:table-cell">{new Date(blog.createdAt).toLocaleDateString()}</td>
                                        <td className="py-3">
                                            <span className="text-xs text-red-500 opacity-60 cursor-not-allowed flex items-center gap-1">
                                                <Trash2 size={14} /> Delete
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* Locations */}
            <section className="mb-12">
                <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6 flex items-center gap-2">
                    <Map className="w-6 h-6 text-teal-900" />
                    Locations
                </h2>
                {allLocations.length === 0 ? (
                    <div className="text-gray-500">
                        No locations yet.{" "}
                        <Link href="/places/add-location" className="text-teal-900 underline">Add one</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {allLocations.map((loc: (typeof allLocations)[number]) => {
                            const slug = loc.name.toLowerCase().replace(/\s+/g, "-");
                            return (
                                <Link key={loc.id} href={`/places/${slug}`}
                                    className="bg-white border border-gray-200 rounded-xl p-4 hover:border-teal-900 transition-colors shadow-sm">
                                    <h3 className="font-semibold text-gray-900">{loc.name}</h3>
                                    <p className="text-sm text-gray-400 mt-1">{loc.places.length} places</p>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Users */}
            <section>
                <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6 flex items-center gap-2">
                    <Users className="w-6 h-6 text-gray-600" />
                    Users
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 text-left">
                                <th className="pb-3 font-semibold text-gray-600">Name</th>
                                <th className="pb-3 font-semibold text-gray-600">Email</th>
                                <th className="pb-3 font-semibold text-gray-600">Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {allUsers.map((user: (typeof allUsers)[number]) => (
                                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-3 font-medium text-gray-900">{user.name || "—"}</td>
                                    <td className="py-3 text-gray-500">{user.email}</td>
                                    <td className="py-3">
                                        <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${user.role === "admin" ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-600"}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

// Inline server-action trigger buttons (using client-side fetch via ApproveButtons)
function AdminActionButton({ storyId, action }: { storyId: string; action: "approved" | "rejected" }) {
    return (
        <a
            href={`/api/stories/${storyId}?action=${action}`}
            className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${action === "approved"
                ? "bg-green-50 text-green-700 hover:bg-green-100"
                : "bg-red-50 text-red-700 hover:bg-red-100"
                }`}
        >
            {action === "approved" ? <CheckCircle size={14} /> : <XCircle size={14} />}
            {action === "approved" ? "Approve" : "Reject"}
        </a>
    );
}
