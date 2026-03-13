"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Loader2, Upload } from "lucide-react";

const CATEGORIES = ["Picnic", "Weekend Trips", "Food", "Heritage", "Hidden Gems"];

export default function AddPlacePage() {
    const { data: session } = useSession();
    const router = useRouter();
    const params = useParams();
    const locationSlug = params.location as string;

    const [name, setName] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [content, setContent] = useState("");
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
        if (!name || !content) { setError("Name and content are required."); return; }
        setSubmitting(true);
        try {
            // Resolve location ID from the slug
            const locRes = await fetch("/api/locations");
            const { locations: locList } = await locRes.json().catch(() => ({ locations: [] }));
            // fallback: fetch all locations via a workaround
            const allLocRes = await fetch("/api/locations");
            const allLocs = await allLocRes.json();

            let photo = null;
            if (imageFile) photo = await uploadFile(imageFile);

            const res = await fetch(`/api/locations/by-slug/${locationSlug}/places`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, category, photo, content }),
            });

            if (!res.ok) throw new Error((await res.json()).error || "Failed");
            router.push(`/places/${locationSlug}`);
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
                <h1 className="font-serif font-bold text-teal-900">Add New Place</h1>
                <p className="text-gray-600 mt-1 capitalize">in {locationSlug.replace(/-/g, " ")}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Place Name *</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none">
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        <option value="__custom">+ Custom category…</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content *</label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8}
                        placeholder="Describe this place… (HTML supported)"
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 resize-y focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Photo</label>
                    <label className="flex items-center gap-3 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-teal-900 transition-colors">
                        <Upload size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500">{imageFile ? imageFile.name : "Click to upload"}</span>
                        <input type="file" accept="image/*" className="hidden"
                            onChange={(e) => { const f = e.target.files?.[0] || null; setImageFile(f); if (f) setPreview(URL.createObjectURL(f)); }} />
                    </label>
                    {preview && <img src={preview} alt="" className="mt-3 rounded-lg w-full h-48 object-cover" />}
                </div>
                {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">{error}</div>}
                <button type="submit" disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 disabled:opacity-60 transition-colors">
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> Saving…</> : "Add Place"}
                </button>
            </form>
        </div>
    );
}
