import Link from "next/link";
import { Instagram, Youtube, Facebook, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-teal-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-serif font-bold mb-4 text-white">PhD Musafir</h3>
                        <p className="text-teal-100 max-w-xs mx-auto md:mx-0">
                            Exploring the world one thesis at a time. Stories of wanderlust,
                            culture, and academic adventures.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center">
                        <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-teal-100 hover:text-gold-400 transition-colors">About Me</Link></li>
                            <li><Link href="/stories" className="text-teal-100 hover:text-gold-400 transition-colors">Travel Stories</Link></li>
                            <li><Link href="/destinations" className="text-teal-100 hover:text-gold-400 transition-colors">Destinations</Link></li>
                            <li><Link href="/contact" className="text-teal-100 hover:text-gold-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="text-center md:text-right">
                        <h4 className="text-lg font-bold mb-4 text-white">Follow the Journey</h4>
                        <div className="flex justify-center md:justify-end space-x-4">
                            <a href="#" className="text-teal-100 hover:text-gold-400 transition-colors">
                                <Instagram size={24} />
                            </a>
                            <a href="#" className="text-teal-100 hover:text-gold-400 transition-colors">
                                <Facebook size={24} />
                            </a>
                            <a href="#" className="text-teal-100 hover:text-gold-400 transition-colors">
                                <Youtube size={24} />
                            </a>
                            <a href="mailto:hello@phdmusafir.com" className="text-teal-100 hover:text-gold-400 transition-colors">
                                <Mail size={24} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-teal-800 pt-8 text-center text-teal-200 text-sm">
                    <p>&copy; {new Date().getFullYear()} PhD Musafir. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
