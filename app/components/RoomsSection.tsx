'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Users, Eye, X, Check } from 'lucide-react';

interface RoomData {
  id: string;
  name: string;
  category: string;
  guests: number;
  price: string;
  description: string;
  features: string[];
  images: string[];
}

const allRooms: RoomData[] = [
  {
    id: 'premium-villa',
    name: 'Premium Luxury Villa',
    category: 'Villa',
    guests: 6,
    price: '9,999',
    description: 'A grand multi-bedroom luxury villa overlooking the private swimming pool and lit garden pavilion.',
    features: ['Private Pool View', '3 King Beds', 'Air Conditioned', 'Spacious Patio', 'Private Lawn Access'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85',
    ],
  },
  {
    id: 'deluxe-suite',
    name: 'Deluxe Suite',
    category: 'Suite',
    guests: 2,
    price: '4,999',
    description: 'Elegantly appointed bedroom suite with warm ambient lighting, plush mattress, and garden sit-out.',
    features: ['1 King Bed', 'En-suite Luxury Bath', 'Smart TV & Wi-Fi', 'Balcony Sit-out'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900&q=85',
    ],
  },
  {
    id: 'garden-suite',
    name: 'Garden Cottage Suite',
    category: 'Cottage',
    guests: 4,
    price: '7,999',
    description: 'Charming cottage nestled right beside coconut palms and fruit orchards with open dining pavilion access.',
    features: ['2 Queen Beds', 'Verandah Facing Lawn', 'Tea/Coffee Bar', 'Direct Bonfire Access'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=85',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=85',
    ],
  },
  {
    id: 'royal-family-suite',
    name: 'Royal Heritage Suite',
    category: 'Suite',
    guests: 8,
    price: '12,999',
    description: 'Expansive family suite ideal for large group reunions, wedding parties, and celebratory gatherings.',
    features: ['4 King Beds', 'Massive Living Lounge', 'Panoramic Hill View', 'Dedicated Service'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=85',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900&q=85',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&q=85',
    ],
  },
];

const categories = ['All', 'Villa', 'Suite', 'Cottage'];

export default function RoomsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const [lightboxRoom, setLightboxRoom] = useState<RoomData | null>(null);

  const filteredRooms = selectedCategory === 'All'
    ? allRooms
    : allRooms.filter((r) => r.category === selectedCategory);

  const handleNextImage = (roomId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndices((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) + 1) % total,
    }));
  };

  const handlePrevImage = (roomId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndices((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) - 1 + total) % total,
    }));
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rooms" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-px bg-[var(--gold)]/40" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold italic">
                Our Accommodations
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-[2.6rem] font-bold text-[var(--charcoal)] leading-tight">
              Stay in Style & Comfort
            </h2>
            <p className="text-[var(--text-light)] text-sm sm:text-[15px] mt-2 max-w-lg">
              Explore dynamic photos of each room. Every suite is thoughtfully crafted with luxury amenities for your peaceful stay.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[var(--charcoal)] text-white shadow-md'
                    : 'bg-white text-[var(--charcoal)]/80 hover:bg-[var(--cream-dark)] border border-[var(--charcoal)]/10'
                }`}
              >
                {cat === 'All' ? 'All Accommodations' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => {
            const currentImgIdx = imageIndices[room.id] || 0;
            const currentImg = room.images[currentImgIdx];

            return (
              <div
                key={room.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[var(--charcoal)]/6 flex flex-col"
              >
                {/* Dynamic Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                  <Image
                    src={currentImg}
                    alt={`${room.name} image ${currentImgIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Gradient bottom overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider text-[var(--charcoal)] shadow">
                    {room.category}
                  </div>

                  {/* Photo counter and preview trigger */}
                  <button
                    onClick={() => setLightboxRoom(room)}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Eye size={12} />
                    <span>{currentImgIdx + 1}/{room.images.length} Photos</span>
                  </button>

                  {/* In-Card Next/Prev Carousel Controls */}
                  <button
                    onClick={(e) => handlePrevImage(room.id, room.images.length, e)}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={(e) => handleNextImage(room.id, room.images.length, e)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} />
                  </button>

                  {/* Dots indicator inside image */}
                  <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5 z-10">
                    {room.images.map((_, dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          dotIdx === currentImgIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif font-bold text-lg text-[var(--charcoal)] group-hover:text-[var(--forest)] transition-colors">
                        {room.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="text-xs text-[var(--text-light)] block">Starting at</span>
                        <span className="font-bold text-base text-[var(--charcoal)]">₹{room.price}</span>
                        <span className="text-[10px] text-[var(--text-light)]"> / night</span>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-light)] leading-relaxed mb-4">
                      {room.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-1.5 mb-5 border-t border-[var(--charcoal)]/8 pt-3">
                      {room.features.slice(0, 3).map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-[var(--charcoal)]/80">
                          <Check size={12} className="text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[var(--charcoal)]/8">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-light)]">
                      <Users size={14} className="text-[var(--charcoal)]"/> Up to {room.guests} Guests
                    </span>
                    <button
                      onClick={scrollToBooking}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--charcoal)] text-xs font-bold transition-all shadow-sm group-hover:shadow"
                    >
                      Book Inquiries <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal to View All Photos of a Room */}
      {lightboxRoom && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxRoom(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[var(--charcoal)] rounded-2xl overflow-hidden p-4 sm:p-6 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-xl font-bold">{lightboxRoom.name}</h3>
                <span className="text-xs text-white/60">Photo Gallery ({lightboxRoom.images.length} images)</span>
              </div>
              <button
                onClick={() => setLightboxRoom(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto pr-1">
              {lightboxRoom.images.map((imgSrc, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-800">
                  <Image
                    src={imgSrc}
                    alt={`${lightboxRoom.name} gallery image ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-white/70">
                Capacity: <strong>{lightboxRoom.guests} Guests</strong> · Rates from <strong>₹{lightboxRoom.price}/night</strong>
              </span>
              <button
                onClick={() => {
                  setLightboxRoom(null);
                  scrollToBooking();
                }}
                className="px-5 py-2 rounded-full bg-[var(--gold)] text-[var(--charcoal)] font-bold text-xs hover:bg-[var(--gold-light)] transition-colors"
              >
                Inquire For This Room
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
