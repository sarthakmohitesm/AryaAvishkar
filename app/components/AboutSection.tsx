'use client';

import Image from 'next/image';
import { ArrowRight, TreePine, Users, Star } from 'lucide-react';

const stats = [
  { icon: TreePine, value: '5+', label: 'Acres of Greenery' },
  { icon: Users, value: '1000+', label: 'Happy Visitors' },
  { icon: Star, value: '4.9/5', label: 'Guest Rating' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=85"
                alt="Aryaavishkar Farmhouse Pool & Gazebo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Copy */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
                About Aryaavishkar
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-[2.6rem] font-bold text-[var(--charcoal)] leading-tight mb-5">
              A Luxurious Retreat<br/>Amidst Nature
            </h2>
            <p className="text-[var(--text-light)] text-[15px] leading-relaxed mb-8 max-w-md">
              Escape the city and unwind at Aryaavishkar Farmhouse —
              a perfect blend of modern luxury and natural beauty.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-6 sm:gap-8 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-[var(--cream-dark)] flex items-center justify-center">
                    <s.icon size={18} strokeWidth={1.6} className="text-[var(--forest)]"/>
                  </div>
                  <div>
                    <span className="text-lg font-bold text-[var(--charcoal)] block leading-tight">{s.value}</span>
                    <span className="text-[10px] text-[var(--text-light)]">{s.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[var(--charcoal)] text-[var(--charcoal)] text-sm font-semibold hover:bg-[var(--charcoal)] hover:text-white transition-all duration-300"
            >
              Know More <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
