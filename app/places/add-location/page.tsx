"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Loader2, Upload } from "lucide-react";

export default function AddLocationPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    if (session?.user?.role !== "admin") {
        router.push("/");
        return null;
    }

    const handleImage = (file: File | null) => {
        if (!file) return;
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const uploadFile = async (file: File): Promise<string> => {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        return data.url;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!name) { setError("Location name is required."); return; }
        setSubmitting(true);
        try {
            let coverImage = null;
            if (imageFile) coverImage = await uploadFile(imageFile);

            const res = await fetch("/api/locations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, coverImage, description }),
            });
            if (!res.ok) {
                const d = await res.json();
                throw new Error(d.error || "Failed to create location");
            }
            router.push("/places");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-16">
            <div className="mb-10">
                <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">Admin</span>
                <h1 className="font-serif font-bold text-teal-900">Add New Location</h1>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location Name *</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 resize-y focus:ring-2 focus:ring-teal-900 focus:outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Cover Image</label>
                    <label className="flex items-center gap-3 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-teal-900 transition-colors">
                        <Upload size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500">{imageFile ? imageFile.name : "Click to upload"}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImage(e.target.files?.[0] || null)} />
                    </label>
                    {preview && <img src={preview} alt="Preview" className="mt-3 rounded-lg w-full h-48 object-cover" />}
                </div>
                {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">{error}</div>}
                <button type="submit" disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 disabled:opacity-60 transition-colors">
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> Saving…</> : "Create Location"}
                </button>
            </form>
        </div>
    );
}
