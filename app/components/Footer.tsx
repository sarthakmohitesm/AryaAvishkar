'use client';

import { Phone, Mail, ArrowRight, MapPin } from 'lucide-react';

const MAPS_URL = "https://maps.app.goo.gl/aLZCyMhn2jqnLvtG8";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
      <path d="m10 15 5-3-5-3z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

const quickLinks = ['Home', 'About', 'Rooms', 'Amenities'];
const moreLinks = ['Gallery', 'Packages', 'Contact', 'FAQ'];

export default function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] pt-14 pb-6">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Logo & tagline */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <svg width="34" height="30" viewBox="0 0 40 36" fill="none">
                <path d="M6 30 L6 18 L20 8 L34 18 L34 30" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="17" y="22" width="6" height="8" rx="0.5" fill="var(--gold)" fillOpacity="0.85"/>
                <path d="M3 30 L1 24 L5 24 L2 19 L7 19 L4 14 L9 14" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M37 30 L39 24 L35 24 L38 19 L33 19 L36 14 L31 14" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="leading-tight">
                <span className="font-serif text-[15px] font-semibold text-white block">Aryaavishkar</span>
                <span className="text-[8px] uppercase tracking-[0.22em] text-[var(--gold)]/75 flex items-center gap-1">
                  <span className="w-2 h-px bg-[var(--gold)]/40"/>Farmhouse<span className="w-2 h-px bg-[var(--gold)]/40"/>
                </span>
              </div>
            </a>
            <p className="text-white/50 text-xs leading-relaxed italic">
              Relax · Reconnect · Rejuvenate
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-sans">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 text-sm hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-sans">More Links</h4>
            <ul className="space-y-2.5">
              {moreLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 text-sm hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-sans">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone size={14}/>
                <a href="tel:+919209498788" className="hover:text-white transition-colors">+91 92094 98788</a>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail size={14}/>
                <a href="mailto:aryaavishkarfarmhouse@gmail.com" className="hover:text-white transition-colors">aryaavishkarfarmhouse@gmail.com</a>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={14}/>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Karjat, Maharashtra — View on Maps
                </a>
              </li>
              <li className="flex items-center gap-3 mt-3">
                <a href="https://wa.me/919209498788" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1.006.55 1.777.846 2.806.846 3.181 0 5.767-2.586 5.768-5.766.001-3.18-2.585-5.767-5.768-5.767zm7.394 5.767c-.002 4.075-3.318 7.39-7.394 7.39-1.206 0-2.392-.294-3.447-.852l-3.834 1.006 1.026-3.738c-.611-1.077-.936-2.308-.936-3.806 0-4.076 3.317-7.391 7.394-7.391 4.076.001 7.391 3.316 7.391 7.391z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="text-white/50 hover:text-white transition-colors"><InstagramIcon/></a>
                <a href="#" aria-label="YouTube" className="text-white/50 hover:text-white transition-colors"><YoutubeIcon/></a>
                <a href="#" aria-label="X/Twitter" className="text-white/50 hover:text-white transition-colors"><XIcon/></a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-sans">Subscribe to our Newsletter</h4>
            <p className="text-white/50 text-xs mb-3">Get the latest updates & seasonal discounts.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 bg-white/10 text-white text-sm px-4 py-2.5 rounded-l-lg outline-none placeholder:text-white/40"
              />
              <button className="px-3 py-2.5 bg-[var(--gold)] rounded-r-lg hover:bg-[var(--gold-light)] transition-colors">
                <ArrowRight size={16} className="text-[var(--charcoal)]"/>
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-white/40 text-xs">
            &copy; 2026 Aryaavishkar Farmhouse. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/40 text-xs hover:text-white/70 transition-colors">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="#" className="text-white/40 text-xs hover:text-white/70 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
