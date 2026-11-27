'use client';

import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'An amazing place to relax and spend time with family. The ambience is just perfect!',
    rating: 5,
    initial: 'P',
  },
  {
    name: 'Rahul Mehta',
    location: 'Pune',
    text: 'Beautiful farmhouse with top-notch amenities. The pool and garden are absolutely stunning.',
    rating: 5,
    initial: 'R',
  },
  {
    name: 'Ananya Singh',
    location: 'Delhi',
    text: 'We celebrated our anniversary here. Truly an unforgettable experience with great hospitality.',
    rating: 5,
    initial: 'A',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const review = reviews[current];

  return (
    <section className="py-16 sm:py-20 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        <div className="max-w-lg">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
            What Our Guests Say
          </span>
          <h2 className="font-serif text-2xl sm:text-[2rem] font-bold text-[var(--charcoal)] leading-tight mt-2 mb-6">
            Loved by Guests,<br/>Trusted by Families
          </h2>

          {/* Review card */}
          <div className="bg-white rounded-xl p-6 shadow-sm mb-5">
            <p className="text-[var(--text-light)] text-[15px] leading-relaxed italic mb-5">
              &ldquo;{review.text}&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--gold)] to-amber-600 flex items-center justify-center text-white text-sm font-bold">
                  {review.initial}
                </div>
                <div>
                  <span className="text-sm font-semibold text-[var(--charcoal)] block">{review.name}</span>
                  <span className="text-xs text-[var(--text-light)]">{review.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={13} className="text-[var(--gold)] fill-[var(--gold)]"/>
                ))}
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrent(current > 0 ? current - 1 : reviews.length - 1)}
              className="w-8 h-8 rounded-full bg-[var(--cream-dark)] flex items-center justify-center hover:bg-[var(--charcoal)] hover:text-white transition-all"
              aria-label="Previous review"
            >
              <ChevronLeft size={14}/>
            </button>
            <button
              onClick={() => setCurrent(current < reviews.length - 1 ? current + 1 : 0)}
              className="w-8 h-8 rounded-full bg-[var(--cream-dark)] flex items-center justify-center hover:bg-[var(--charcoal)] hover:text-white transition-all"
              aria-label="Next review"
            >
              <ChevronRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
