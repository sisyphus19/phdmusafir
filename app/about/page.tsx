import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Globe, BookOpen } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Hero */}
            <div className="relative h-[50vh] w-full flex items-center justify-center">
                <Image
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
                    alt="About Hero"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">The Scholar & The Traveler</h1>
                    <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
                        Bridging the gap between academic rigor and raw exploration.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    {/* Main Content */}
                    <div className="w-full md:w-2/3 space-y-8">
                        <div>
                            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm block mb-2">My Story</span>
                            <h2 className="text-4xl font-serif font-bold text-teal-900 mb-6">Hi, I'm Dr. Nishant Gupta.</h2>
                            <div className="prose prose-lg prose-teal text-gray-700 leading-relaxed font-serif">
                                <p>
                                    I’ve always believed that the best way to understand the world is to walk through it.
                                    My journey began not in a classroom, but on a dusty road in Rajasthan, where I realized
                                    that textbooks could only teach me so much about human resilience.
                                </p>
                                <p>
                                    As a Professor, I spend my days researching the narratives that bind societies
                                    together. As a traveler, I chase the sunsets that remind me of our shared planet.
                                    <strong>PhD Musafir</strong> is where these two identities converge.
                                </p>
                                <h3>Philosophy of Travel</h3>
                                <p>
                                    I don't travel to escape life, but for life not to escape me. I believe in slow travel—staying
                                    long enough to learn the local grocer's name, to understand the rhythm of a city, and to
                                    let the place change me, rather than just passing through.
                                </p>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="pt-12 border-t border-gray-100">
                            <h3 className="text-2xl font-serif font-bold text-teal-900 mb-8">My Journey So Far</h3>
                            <div className="space-y-8 border-l-2 border-teal-100 pl-8 relative">
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-6 h-6 bg-orange-500 rounded-full border-4 border-white shadow-sm" />
                                    <span className="text-sm text-gray-400 block mb-1">2018</span>
                                    <h4 className="text-xl font-bold text-gray-900">Began Doctoral Fieldwork</h4>
                                    <p className="text-gray-600">Began my fieldwork in the Himalayas, studying oral traditions.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-6 h-6 bg-teal-900 rounded-full border-4 border-white shadow-sm" />
                                    <span className="text-sm text-gray-400 block mb-1">2020</span>
                                    <h4 className="text-xl font-bold text-gray-900">The Looking Glass</h4>
                                    <p className="text-gray-600">Published my first major paper on cross-cultural stillness.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-6 h-6 bg-teal-900 rounded-full border-4 border-white shadow-sm" />
                                    <span className="text-sm text-gray-400 block mb-1">2023</span>
                                    <h4 className="text-xl font-bold text-gray-900">Launched PhD Musafir</h4>
                                    <p className="text-gray-600">Decided to share my personal archives with the world.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-full md:w-1/3 space-y-8 sticky top-24">
                        <div className="bg-off-white p-8 rounded-lg">
                            <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-6 shadow-md">
                                <Image
                                    src="https://ui-avatars.com/api/?name=Nishant+Gupta&background=random&size=256"
                                    alt="Dr. Nishant Gupta"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <ul className="space-y-4 text-gray-700">
                                <li className="flex items-center gap-3">
                                    <MapPin className="text-orange-500" /> Based in London, UK
                                </li>
                                <li className="flex items-center gap-3">
                                    <Globe className="text-orange-500" /> 30+ Countries Visited
                                </li>
                                <li className="flex items-center gap-3">
                                    <BookOpen className="text-orange-500" /> 12 Research Papers
                                </li>
                            </ul>
                            <div className="mt-8">
                                <Button className="w-full bg-teal-900 hover:bg-teal-800 text-white py-6">
                                    Contact Me
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
