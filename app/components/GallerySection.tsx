'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

const photos = [
  { src: '/img/AGP00695.JPG', alt: 'Poolside Villa at Dusk' },
  { src: '/img/AGP00675.JPG', alt: 'Fairy-Lit Garden Pavilion' },
  { src: '/img/AGP00681.JPG', alt: 'Luxury Cottage Row' },
  { src: '/img/AGP00698.JPG', alt: 'Box Cricket & Turf Arena' },
  { src: '/img/AGP00694.JPG', alt: 'Garden Swing & Lawn' },
  { src: '/img/AGP00691.JPG', alt: 'Night Pool & Deck' },
  { src: '/img/AGP00686.JPG', alt: 'Lush Green Walkway' },
  { src: '/img/AGP00676.JPG', alt: 'Poolside Party Deck' },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-px bg-[var(--gold)]/40" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
              Our Gallery
            </span>
            <span className="w-8 h-px bg-[var(--gold)]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[2.3rem] font-bold text-[var(--charcoal)]">
            A Glimpse of Our Paradise
          </h2>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((p, i) => (
            <button
              key={p.alt}
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn size={16} className="text-white" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 transition-colors" aria-label="Close">
            <X size={20} />
          </button>
          <div className="relative w-full max-w-4xl aspect-[16/10]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              fill
              sizes="90vw"
              className="rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
