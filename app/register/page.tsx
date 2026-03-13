"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Registration failed");
            }
            router.push("/login?registered=1");
        } catch (err: unknown) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="font-serif font-bold text-teal-900 text-4xl mb-2">Join the Journey</h1>
                    <p className="text-gray-500">Create your PhD Musafir account</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8}
                            className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-teal-900 focus:outline-none" required />
                        <p className="text-xs text-gray-400 mt-1">Minimum 8 characters</p>
                    </div>
                    {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">{error}</div>}
                    <button type="submit" disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 disabled:opacity-60 transition-colors">
                        {loading ? <><Loader2 size={18} className="animate-spin" /> Creating account…</> : "Create Account"}
                    </button>
                    <p className="text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link href="/login" className="text-teal-900 font-medium hover:text-orange-500">Sign in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
