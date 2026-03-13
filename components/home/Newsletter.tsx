import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export function Newsletter() {
    return (
        <section className="py-24 bg-teal-50">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-500 mb-6">
                        <Mail size={32} />
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-teal-900 mb-4">Join the Journey</h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        Receive postcards from my travels, exclusive storytelling tips, and a monthly digest of
                        academic wanderlust directly to your inbox. No spam, just stories.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-900 focus:border-transparent"
                            required
                        />
                        <Button size="lg" className="rounded-full px-8 py-6 bg-teal-900 hover:bg-teal-800 text-lg">
                            Subscribe
                        </Button>
                    </form>
                    <p className="text-xs text-gray-400 mt-4">
                        Join 5,000+ others. Unsubscribe at any time.
                    </p>
                </div>
            </div>
        </section>
    );
}
