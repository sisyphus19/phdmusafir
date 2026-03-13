"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageGalleryProps {
    photos: string[];
    alt?: string;
}

export function ImageGallery({ photos, alt = "Gallery image" }: ImageGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    if (!photos || photos.length === 0) return null;

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);
    const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null));
    const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % photos.length : null));

    return (
        <>
            {/* Grid */}
            <div className={`grid gap-3 ${photos.length === 1 ? "grid-cols-1" : "grid-cols-2 md:grid-cols-3"}`}>
                {photos.map((src, i) => (
                    <button
                        key={i}
                        onClick={() => openLightbox(i)}
                        className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-zoom-in"
                    >
                        <Image
                            src={src}
                            alt={`${alt} ${i + 1}`}
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 33vw"
                        />
                    </button>
                ))}
            </div>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                    onClick={closeLightbox}
                >
                    {/* Close */}
                    <button
                        className="absolute top-4 right-4 text-white/70 hover:text-white"
                        onClick={closeLightbox}
                    >
                        <X size={28} />
                    </button>

                    {/* Prev */}
                    {photos.length > 1 && (
                        <button
                            className="absolute left-4 text-white/70 hover:text-white"
                            onClick={(e) => { e.stopPropagation(); prev(); }}
                        >
                            <ChevronLeft size={40} />
                        </button>
                    )}

                    {/* Image */}
                    <div
                        className="relative w-full max-w-4xl max-h-[80vh] aspect-video"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={photos[lightboxIndex]}
                            alt={`${alt} ${lightboxIndex + 1}`}
                            fill
                            className="object-contain"
                            sizes="100vw"
                        />
                    </div>

                    {/* Counter */}
                    <p className="absolute bottom-4 text-white/60 text-sm">
                        {lightboxIndex + 1} / {photos.length}
                    </p>

                    {/* Next */}
                    {photos.length > 1 && (
                        <button
                            className="absolute right-4 text-white/70 hover:text-white"
                            onClick={(e) => { e.stopPropagation(); next(); }}
                        >
                            <ChevronRight size={40} />
                        </button>
                    )}
                </div>
            )}
        </>
    );
}
