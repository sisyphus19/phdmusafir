"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Instagram, Youtube, Facebook, LogIn, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Stories", href: "/stories" },
    { name: "Blog", href: "/blog" },
    { name: "Places", href: "/places" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { data: session } = useSession();
    const isAdmin = session?.user?.role === "admin";

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/80 backdrop-blur-md shadow-sm py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold text-teal-900">
                    PhD Musafir
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm uppercase tracking-wide font-medium transition-colors hover:text-orange-500",
                                pathname === item.href ? "text-orange-500" : "text-gray-700"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                        <a href="#" className="hover:text-teal-900 transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="hover:text-teal-900 transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="hover:text-teal-900 transition-colors">
                            <Youtube size={20} />
                        </a>
                    </div>
                    <div className="w-px h-6 bg-gray-300 mx-2" />
                    <button className="text-gray-600 hover:text-teal-900">
                        <Search size={20} />
                    </button>
                    <div className="w-px h-6 bg-gray-300 mx-2" />
                    {/* Auth */}
                    {session ? (
                        <>
                            {isAdmin && (
                                <Link href="/admin" className="text-gray-600 hover:text-teal-900">
                                    <LayoutDashboard size={20} />
                                </Link>
                            )}
                            <button onClick={() => signOut()} className="text-gray-600 hover:text-teal-900">
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <Link href="/login" className="text-gray-600 hover:text-teal-900">
                            <LogIn size={20} />
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-800"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b"
                    >
                        <nav className="flex flex-col p-4 space-y-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "text-lg font-medium py-2 border-b border-gray-100",
                                        pathname === item.href ? "text-orange-500" : "text-gray-800"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="flex items-center space-x-4 pt-4">
                                <a href="#" className="text-gray-600 hover:text-teal-900">
                                    <Instagram size={24} />
                                </a>
                                <a href="#" className="text-gray-600 hover:text-teal-900">
                                    <Facebook size={24} />
                                </a>
                                <a href="#" className="text-gray-600 hover:text-teal-900">
                                    <Youtube size={24} />
                                </a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
