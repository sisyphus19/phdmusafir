import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Share2, MessageCircle, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock data for the story
const story = {
    title: "Sunrise Over the Himalayas: A Research Retreat",
    subtitle: "Finding clarity amidst the peaks. How high altitudes shifted my perspective on my thesis.",
    category: "India",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    location: "Himachal Pradesh, India",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop",
    author: {
        name: "Dr. Nishant Gupta",
        role: "Professor",
        image: "https://ui-avatars.com/api/?name=Nishant+Gupta&background=random&size=256"
    },
    content: `
    <p class="first-letter:text-7xl first-letter:font-serif first-letter:text-teal-900 first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
      The air at 3,000 meters is thin, crisp, and unforgiving. It demands a slower pace, a conscious breath, 
      and a deliberate step. It was here, amidst the towering peaks of the Himalayas, that I came to escape 
      the suffocating pressure of my final dissertation chapter.
    </p>
    <p>
      My research on "Narratives of Silence" had ironically left me with too much noise in my 
      own head. The city, with its relentless hum, offered no refuge. But here, in the shadow of giants, 
      silence was not an absence of sound, but a presence of peace.
    </p>
    <h3>The Journey Upwards</h3>
    <p>
      We began our trek at dawn. The path wound through rhododendron forests, their blooms a stark contrast 
      to the grey shale of the mountains. Every step was a negotiation with gravity, a reminder of our 
      smallness in the grand scheme of geological time.
    </p>
    <blockquote class="border-l-4 border-orange-500 pl-6 my-8 italic text-xl text-gray-700 font-serif">
      "In the mountains, you don't climb to conquer the peak; you climb to conquer yourself."
    </blockquote>
    <p>
      As we ascended, the vegetation thinned, giving way to barren rock and snow. The silence grew profound. 
      It was in this silence that the knots in my thesis began to unravel. The connections I had been forcing 
      suddenly seemed to flow naturally, like the glacial streams cutting through the valley below.
    </p>
    <h3>A Shift in Perspective</h3>
    <p>
      Sitting by the fire that evening, watching the stars emerge one by one, I realized that my work wasn't 
      just about academic rigor. It was about stories—human stories of resilience, quietude, and understanding. 
      The Himalayas didn't just offer a view; they offered a vision.
    </p>
    <p>
      I returned to the plains with a notebook full of ideas and a spirit renewed. The mountains had done their 
      work. Now, it was time to do mine.
    </p>
  `
};

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    return (
        <article className="bg-white min-h-screen pb-20">
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full">
                <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="container mx-auto max-w-4xl">
                        <span className="inline-block bg-orange-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded mb-4">
                            {story.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4 leading-tight">
                            {story.title}
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mb-6">
                            {story.subtitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm">
                            <span className="flex items-center"><Calendar size={16} className="mr-2" /> {story.date}</span>
                            <span className="flex items-center"><Clock size={16} className="mr-2" /> {story.readTime}</span>
                            <span className="flex items-center"><MapPin size={16} className="mr-2" /> {story.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-4xl -mt-10 relative z-10">
                <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
                    {/* Author & Share */}
                    <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-100 pb-8 mb-8 gap-6">
                        <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden">
                                <Image src={story.author.image} alt={story.author.name} fill className="object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">{story.author.name}</p>
                                <p className="text-sm text-gray-400">{story.author.role}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" className="text-gray-500 hover:text-teal-900 hover:bg-teal-50">
                                <Heart size={20} />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-gray-500 hover:text-teal-900 hover:bg-teal-50">
                                <MessageCircle size={20} />
                            </Button>
                            <Button variant="outline" size="sm" className="gap-2 text-gray-600 border-gray-300">
                                <Share2 size={16} /> Share
                            </Button>
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        className="prose prose-lg prose-teal max-w-none text-gray-700 font-serif leading-loose
                       prose-headings:font-bold prose-headings:text-teal-900 prose-a:text-orange-500 hover:prose-a:text-orange-600
                       prose-blockquote:not-italic prose-blockquote:font-serif prose-blockquote:text-gray-600"
                        dangerouslySetInnerHTML={{ __html: story.content }}
                    />

                    {/* Tags */}
                    <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap gap-2">
                        {["Mountaineering", "Research", "Nature", "Mindfulness"].map(tag => (
                            <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-teal-50 hover:text-teal-900 cursor-pointer transition-colors">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Read Next */}
            <div className="bg-off-white py-16 mt-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <h3 className="text-3xl font-serif font-bold text-teal-900 mb-8 text-center">Continue the Journey</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Link href="#" className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="flex h-full">
                                <div className="relative w-1/3 min-h-[150px]">
                                    <Image
                                        src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop"
                                        alt="Next Story"
                                        fill
                                        className="object-cover transition-transform group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 w-2/3 flex flex-col justify-center">
                                    <span className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">France</span>
                                    <h4 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-teal-900 transition-colors">
                                        Cafés of Paris: Writing My Dissertation
                                    </h4>
                                    <span className="flex items-center text-sm text-gray-500 gap-1 group-hover:translate-x-1 transition-transform">
                                        Read Story <ArrowRight size={14} />
                                    </span>
                                </div>
                            </div>
                        </Link>
                        <Link href="#" className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="flex h-full">
                                <div className="relative w-1/3 min-h-[150px]">
                                    <Image
                                        src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop"
                                        alt="Next Story"
                                        fill
                                        className="object-cover transition-transform group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 w-2/3 flex flex-col justify-center">
                                    <span className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Japan</span>
                                    <h4 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-teal-900 transition-colors">
                                        Kyoto in Autumn: Colors of history
                                    </h4>
                                    <span className="flex items-center text-sm text-gray-500 gap-1 group-hover:translate-x-1 transition-transform">
                                        Read Story <ArrowRight size={14} />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
