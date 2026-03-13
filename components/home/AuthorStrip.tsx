import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AuthorStrip() {
    return (
        <section className="bg-off-white py-16 md:py-24 border-b border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
                    {/* Author Image */}
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-white">
                            <Image
                                src="https://ui-avatars.com/api/?name=Nishant+Gupta&background=random&size=256"
                                alt="Dr. Nishant Gupta"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Author Content */}
                    <div className="w-full md:w-2/3 text-center md:text-left space-y-6">
                        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">About the Traveler</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-teal-900">
                            Hi, I'm <span className="italic text-orange-500">Dr. Nishant Gupta.</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
                            A Professor by day, a globetrotter by heart. I explore the intersections of
                            culture, history, and the human experience. Join me as I document my journey
                            through the archives of the world, one passport stamp at a time.
                        </p>

                        <div className="pt-4 flex flex-col md:flex-row items-center gap-4">
                            <Button asChild className="bg-teal-900 hover:bg-teal-800 text-white rounded-full px-8 py-6 text-lg">
                                <Link href="/about">Read My Journey</Link>
                            </Button>
                            <span className="text-gray-500 italic font-serif">Professor</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
