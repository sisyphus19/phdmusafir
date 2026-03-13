"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Loader2, X, Upload } from "lucide-react";

const MAX_PHOTOS = 5;

export default function CreateStoryPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [tagline, setTagline] = useState("");
    const [hashtagsStr, setHashtagsStr] = useState("");
    const [content, setContent] = useState("");
    const [photos, setPhotos] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const fileRef = useRef<HTMLInputElement>(null);

    if (status === "unauthenticated") {
        router.push("/login");
        return null;
    }

    const handleFiles = (files: FileList | null) => {
        if (!files) return;
        const remaining = MAX_PHOTOS - photos.length;
        const newFiles = Array.from(files).slice(0, remaining);
        setPhotos((prev) => [...prev, ...newFiles]);
        const newPreviews = newFiles.map((f) => URL.createObjectURL(f));
        setPreviews((prev) => [...prev, ...newPreviews]);
    };

    const removePhoto = (index: number) => {
        setPhotos((prev) => prev.filter((_, i) => i !== index));
        setPreviews((prev) => prev.filter((_, i) => i !== index));
    };

    const uploadFile = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        if (!res.ok) throw new Error("Upload failed");
        const data = await res.json();
        return data.url;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!title || !tagline || !content) {
            setError("Please fill in all required fields.");
            return;
        }

        setSubmitting(true);
        try {
            // 1. Upload all photos to Cloudinary
            const photoUrls = await Promise.all(photos.map(uploadFile));

            // 2. Save story to database
            const res = await fetch("/api/stories", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    tagline,
                    hashtags: hashtagsStr.split(",").map((h) => h.trim().replace(/^#/, "")).filter(Boolean),
                    content,
                    photos: photoUrls,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Something went wrong");
            }

            router.push("/stories?submitted=1");
        } catch (err: any) {
            setError(err.message || "Something went wrong");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-16">
            <div className="mb-10">
                <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Share Your Journey</span>
                <h1 className="font-serif font-bold text-teal-900">Write Your Story</h1>
                <p className="text-gray-600 mt-2">Your story will be reviewed by our team before it goes live.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-900"
                        placeholder="A memorable journey title…"
                        required
                    />
                </div>

                {/* Tagline */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tagline *</label>
                    <input
                        type="text"
                        value={tagline}
                        onChange={(e) => setTagline(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-900"
                        placeholder="A one-line teaser for your story…"
                        required
                    />
                </div>

                {/* Hashtags */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Hashtags <span className="font-normal text-gray-500">(comma-separated)</span>
                    </label>
                    <input
                        type="text"
                        value={hashtagsStr}
                        onChange={(e) => setHashtagsStr(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-900"
                        placeholder="travel, india, mountains"
                    />
                </div>

                {/* Content */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Story Content *</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={14}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-900 resize-y font-sans"
                        placeholder="Tell your story here… (HTML is supported for formatting)"
                        required
                    />
                    <p className="text-xs text-gray-500 mt-1">You can use basic HTML tags for formatting (e.g., &lt;b&gt;, &lt;p&gt;, &lt;h2&gt;, &lt;em&gt;).</p>
                </div>

                {/* Photos */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Photos <span className="font-normal text-gray-500">(max {MAX_PHOTOS})</span>
                    </label>
                    <div
                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-teal-900 transition-colors"
                        onClick={() => fileRef.current?.click()}
                    >
                        <Upload size={24} className="mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500">Click to upload photos</p>
                        <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={(e) => handleFiles(e.target.files)}
                        />
                    </div>
                    {previews.length > 0 && (
                        <div className="grid grid-cols-3 gap-3 mt-4">
                            {previews.map((src, i) => (
                                <div key={i} className="relative aspect-[4/3] rounded-md overflow-hidden group">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={src} alt="" className="object-cover w-full h-full" />
                                    <button
                                        type="button"
                                        onClick={() => removePhoto(i)}
                                        className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">
                        {error}
                    </div>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                    {submitting ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            Uploading & Submitting…
                        </>
                    ) : "Submit Story for Review"}
                </button>
            </form>
        </div>
    );
}
