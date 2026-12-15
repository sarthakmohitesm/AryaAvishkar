'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

interface GalleryPhoto {
  src: string;
  alt: string;
  category: 'Pools & Rain Dance' | 'Villa & Rooms' | 'Garden & Dining' | 'Sports Turf';
}

const photos: GalleryPhoto[] = [
  { src: '/img/sorted/main villa .jpeg', alt: 'Main Farmhouse Villa & Lawn', category: 'Garden & Dining' },
  { src: '/img/sorted/Pool 1.jpeg', alt: 'Swimming Pool & Upper Deck', category: 'Pools & Rain Dance' },
  { src: '/img/sorted/Pool 2 .jpeg', alt: 'Poolside Loungers & Villa', category: 'Pools & Rain Dance' },
  { src: '/img/sorted/Rain dance .jpeg', alt: 'Covered Rain Dance Zone', category: 'Pools & Rain Dance' },
  { src: '/img/sorted/villa room  (3).jpeg', alt: 'Luxury AC Villa Room Interior', category: 'Villa & Rooms' },
  { src: '/img/sorted/villa room  (4).jpeg', alt: 'Spacious Marble Villa Suite', category: 'Villa & Rooms' },
  { src: '/img/sorted/normal rooms .jpeg', alt: 'Standard Farmhouse Room', category: 'Villa & Rooms' },
  { src: '/img/sorted/villas interance .jpeg', alt: 'Villa Entrance & Lawn Pathway', category: 'Villa & Rooms' },
  { src: '/img/sorted/garden .jpeg', alt: 'Vast Green Lawn & Garden', category: 'Garden & Dining' },
  { src: '/img/sorted/food area .jpeg', alt: 'Covered Dining Pavilion', category: 'Garden & Dining' },
  { src: '/img/sorted/turf.jpeg', alt: 'Covered Box Cricket Turf', category: 'Sports Turf' },
  { src: '/img/sorted/pool with guest .jpeg', alt: 'Sunset Pool Overlooking Karjat Hills', category: 'Pools & Rain Dance' },
];

const filters = ['All', 'Pools & Rain Dance', 'Villa & Rooms', 'Garden & Dining', 'Sports Turf'] as const;

export default function GallerySection() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof filters)[number]>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visiblePhotos =
    selectedFilter === 'All'
      ? photos
      : photos.filter((p) => p.category === selectedFilter);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-px bg-[var(--gold)]/40" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
              Our Gallery
            </span>
            <span className="w-8 h-px bg-[var(--gold)]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold text-[var(--charcoal)] mb-3">
            A Glimpse of Our Paradise
          </h2>
          <p className="text-[var(--text-light)] text-sm sm:text-[15px] max-w-xl mx-auto">
            Explore real photos of our 2 swimming pools, rain dance zone, AC villa rooms, dining hall, lush lawn, and cricket turf.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setSelectedFilter(filter);
                setLightbox(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-[var(--charcoal)] text-white shadow-md'
                  : 'bg-white text-[var(--charcoal)]/80 hover:bg-[var(--cream-dark)] border border-[var(--charcoal)]/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3.5">
                <div className="self-end w-8 h-8 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn size={15} className="text-white" />
                </div>
                <span className="text-left text-xs font-medium text-white drop-shadow">
                  {p.alt}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && visiblePhotos[lightbox] && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 transition-colors" aria-label="Close">
            <X size={20} />
          </button>
          <div className="relative w-full max-w-4xl aspect-[16/10]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={visiblePhotos[lightbox].src}
              alt={visiblePhotos[lightbox].alt}
              fill
              sizes="90vw"
              className="rounded-xl object-contain"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-1.5 rounded-full text-xs font-medium">
              {visiblePhotos[lightbox].alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
