'use client';

import { Waves, TreePine, BedDouble, Gamepad2, Flame, UtensilsCrossed } from 'lucide-react';

const items = [
  { icon: Waves, label: 'Private Pool' },
  { icon: TreePine, label: 'Spacious Lawn' },
  { icon: BedDouble, label: 'Luxury Rooms' },
  { icon: Gamepad2, label: 'Indoor Games' },
  { icon: UtensilsCrossed, label: 'BBQ Area' },
  { icon: Flame, label: 'Bonfire Nights' },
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
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center py-6 px-3 rounded-2xl border border-[var(--charcoal)]/8 bg-white hover:shadow-md hover:border-[var(--gold)]/30 transition-all duration-300 cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--cream)] flex items-center justify-center mb-3 group-hover:bg-[var(--gold)]/10 transition-colors">
                <item.icon size={24} strokeWidth={1.5} className="text-[var(--charcoal)] group-hover:text-[var(--gold)] transition-colors" />
              </div>
              <span className="text-xs font-medium text-[var(--charcoal)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
