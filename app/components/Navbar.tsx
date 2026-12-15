'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Food', href: '#food' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = links.map((l) => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[var(--charcoal)]/95 backdrop-blur-md shadow-lg py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={(e) => { e.preventDefault(); go('#home'); }} className="flex items-center gap-2.5">
          <svg width="38" height="34" viewBox="0 0 40 36" fill="none">
            <path d="M6 30 L6 18 L20 8 L34 18 L34 30" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="17" y="22" width="6" height="8" rx="0.5" fill="var(--gold)" fillOpacity="0.85"/>
            <path d="M3 30 L1 24 L5 24 L2 19 L7 19 L4 14 L9 14" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M37 30 L39 24 L35 24 L38 19 L33 19 L36 14 L31 14" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="leading-tight">
            <span className="font-serif text-[17px] font-semibold text-white block">Aryaavishkar</span>
            <span className="text-[8.5px] uppercase tracking-[0.22em] text-[var(--gold)]/80 flex items-center gap-1">
              <span className="w-2 h-px bg-[var(--gold)]/50"/>Farmhouse<span className="w-2 h-px bg-[var(--gold)]/50"/>
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className={`text-[13px] font-medium transition-colors ${
                active === l.href.slice(1)
                  ? 'text-white underline underline-offset-4 decoration-1 decoration-[var(--gold)]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Book Now */}
        <button
          onClick={() => go('#booking')}
          className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-[var(--gold)]/60 text-[var(--gold)] text-[13px] font-medium hover:bg-[var(--gold)] hover:text-[var(--charcoal)] transition-all duration-300"
        >
          Book Now <ArrowRight size={14}/>
        </button>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-1.5" aria-label="Menu">
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-[var(--charcoal)] border-t border-white/10 px-6 py-5 space-y-3 animate-slide-down">
          {links.map((l) => (
            <button key={l.href} onClick={() => go(l.href)} className="block w-full text-left text-white/90 text-sm py-2 hover:text-white">
              {l.label}
            </button>
          ))}
          <button onClick={() => go('#booking')} className="mt-2 w-full flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--gold)] text-[var(--charcoal)] text-sm font-semibold">
            Book Now <ArrowRight size={14}/>
          </button>
        </div>
      )}
    </nav>
  );
}