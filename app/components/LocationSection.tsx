'use client';

import { MapPin, ExternalLink, Navigation } from 'lucide-react';

const MAPS_URL = "https://maps.app.goo.gl/aLZCyMhn2jqnLvtG8";

export default function LocationSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-px bg-[var(--gold)]/40" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold italic">
                Our Location
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-[2.6rem] font-bold text-[var(--charcoal)] leading-tight mb-4">
              Easy to Find,<br/>Hard to Forget
            </h2>
            <p className="text-[var(--text-light)] text-[15px] leading-relaxed mb-6 max-w-md">
              Nestled in the lush valleys of Karjat, Maharashtra. A serene getaway conveniently reachable from Mumbai and Pune.
            </p>

            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-white shadow-sm border border-[var(--charcoal)]/5 mb-6 max-w-md">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-red-600" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[var(--charcoal)] block">Aryaavishkar Farmhouse</span>
                <span className="text-xs text-[var(--text-light)]">Karjat, Maharashtra — 410201</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--charcoal)] text-white text-sm font-semibold hover:bg-[var(--forest)] transition-all duration-300 shadow-md group"
              >
                <Navigation size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                Get Directions
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--charcoal)]/30 text-[var(--charcoal)] text-sm font-semibold hover:bg-white transition-all duration-300"
              >
                Open in Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Right map */}
          <div className="relative group">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg bg-white border border-[var(--charcoal)]/8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60393.47768295959!2d73.26!3d18.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e7a0f3bd4b05%3A0x48b2497d7e5c5c88!2sKarjat%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aryaavishkar Farmhouse Location"
              />
              {/* Floating label */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-md flex items-center gap-2 pointer-events-none">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-xs font-semibold text-[var(--charcoal)]">Aryaavishkar Farmhouse</span>
              </div>
            </div>
            {/* View on Maps CTA badge */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--gold)] text-[var(--charcoal)] text-xs font-bold hover:bg-[var(--gold-light)] transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <MapPin size={14} />
              View on Google Maps <ExternalLink size={12}/>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
