'use client';

import { Waves, TreePine, BedDouble, CloudRain, Trophy, UtensilsCrossed } from 'lucide-react';

const items = [
  { icon: Waves, label: '2 Swimming Pools', desc: 'Adult & kids pool with loungers' },
  { icon: CloudRain, label: 'Rain Dance Zone', desc: 'Covered mist & music party area' },
  { icon: Trophy, label: 'Box Cricket Turf', desc: 'Floodlit covered turf court' },
  { icon: BedDouble, label: 'AC Villa & Rooms', desc: 'Modern marble suites & cottages' },
  { icon: TreePine, label: 'Lush Green Lawn', desc: 'Spacious garden for events' },
  { icon: UtensilsCrossed, label: 'Dining Pavilion', desc: 'Homestyle Veg & Non-Veg meals' },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-16 sm:py-20 bg-[var(--warm-bg)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-px bg-[var(--gold)]/40" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
              Our Amenities
            </span>
            <span className="w-8 h-px bg-[var(--gold)]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold text-[var(--charcoal)]">
            World-Class Amenities
          </h2>
        </div>

        {/* 6 icon cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center py-6 px-4 rounded-2xl border border-[var(--charcoal)]/8 bg-white hover:shadow-md hover:border-[var(--gold)]/30 transition-all duration-300 cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--cream)] flex items-center justify-center mb-3 group-hover:bg-[var(--gold)]/15 transition-colors">
                <item.icon size={24} strokeWidth={1.5} className="text-[var(--charcoal)] group-hover:text-[var(--forest)] transition-colors" />
              </div>
              <span className="text-xs font-semibold text-[var(--charcoal)] mb-1">
                {item.label}
              </span>
              <span className="text-[11px] text-[var(--text-light)] leading-snug">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
