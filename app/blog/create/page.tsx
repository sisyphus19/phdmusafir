"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Loader2, Upload } from "lucide-react";

export default function CreateBlogPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tagsStr, setTagsStr] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    if (session?.user?.role !== "admin") { router.push("/"); return null; }

    const uploadFile = async (file: File): Promise<string> => {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        return (await res.json()).url;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!title || !content) { setError("Title and content are required."); return; }
        setSubmitting(true);
        try {
            let coverImage = null;
            if (imageFile) coverImage = await uploadFile(imageFile);

            const res = await fetch("/api/blogs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title, content,
                    coverImage,
                    tags: tagsStr.split(",").map((t) => t.trim()).filter(Boolean),
                }),
            });
            if (!res.ok) throw new Error((await res.json()).error || "Failed");
            router.push("/blog");
        } catch (err: unknown) {
            setError((err as Error).message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-16">
            <div className="mb-10">
                <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Admin</span>
                <h1 className="font-serif font-bold text-teal-900">New Blog Post</h1>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tags <span className="font-normal text-gray-500">(comma-separated)</span></label>
                    <input type="text" value={tagsStr} onChange={(e) => setTagsStr(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none"
                        placeholder="travel, india, culture" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content * <span className="font-normal text-gray-500">(HTML supported)</span></label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={14}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 resize-y focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Cover Image</label>
                    <label className="flex items-center gap-3 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-teal-900 transition-colors">
                        <Upload size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500">{imageFile ? imageFile.name : "Click to upload"}</span>
                        <input type="file" accept="image/*" className="hidden"
                            onChange={(e) => { const f = e.target.files?.[0] || null; setImageFile(f); if (f) setPreview(URL.createObjectURL(f)); }} />
                    </label>
                    {preview && <img src={preview} alt="Preview" className="mt-3 rounded-lg w-full h-48 object-cover" />}
                </div>
                {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">{error}</div>}
                <button type="submit" disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 disabled:opacity-60 transition-colors">
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> Publishing…</> : "Publish Post"}
                </button>
            </form>
        </div>
    );
}
