'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  CalendarDays,
  Users,
  Mail,
  User,
  Star,
  FileText,
  ShieldCheck,
  Leaf,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const OWNER_WHATSAPP = '919209498788'; // +91 92094 98788
const OWNER_EMAIL = 'aryaavishkarfarmhouse@gmail.com';

function WhatsAppIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export default function BookingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 - 4 Guests');
  const [roomType, setRoomType] = useState('Premium Villa (6–8 Guests)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const getInquiryText = () => {
    return `*New Booking Inquiry - Aryaavishkar Farmhouse*
👤 *Name:* ${name || 'Guest'}
📱 *Phone:* ${phone || 'Not provided'}
📅 *Check-In:* ${checkIn || 'To be decided'}
📅 *Check-Out:* ${checkOut || 'To be decided'}
👥 *Guests:* ${guests}
🏡 *Preferred Option:* ${roomType}
💬 *Notes/Questions:* ${message || 'Looking forward to rates & availability.'}`;
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(getInquiryText());
    const url = `https://wa.me/${OWNER_WHATSAPP}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Booking Inquiry - ${name || 'Guest'} - ${roomType}`);
    const body = encodeURIComponent(getInquiryText().replace(/\*/g, ''));
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${OWNER_EMAIL}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="booking" className="relative py-20 sm:py-24 overflow-hidden bg-[#F4F0E8]">
      {/* Soft scenic farmhouse background with misty cream overlay */}
      <Image
        src="/img/AGP00697.JPG"
        alt="Aryaavishkar Farmhouse Scenic Background"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-25 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F0E8] via-[#F4F0E8]/75 to-[#F4F0E8] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#F4F0E8]/90 via-[#F4F0E8]/60 to-transparent pointer-events-none" />

      {/* Subtle botanical leaf accents */}
      <svg
        className="absolute top-0 left-0 w-36 sm:w-48 h-auto text-[#355233]/25 pointer-events-none select-none"
        viewBox="0 0 160 140"
        fill="currentColor"
      >
        <path d="M0 0 C30 10, 65 25, 90 55 C60 45, 30 35, 0 20 Z" />
        <path d="M10 35 C45 38, 75 55, 95 85 C65 75, 35 60, 10 45 Z" opacity="0.7" />
        <path d="M35 0 C55 25, 70 50, 75 80 C55 60, 42 35, 30 0 Z" opacity="0.55" />
      </svg>
      <svg
        className="absolute bottom-0 right-0 w-36 sm:w-48 h-auto text-[#355233]/25 pointer-events-none select-none rotate-180"
        viewBox="0 0 160 140"
        fill="currentColor"
      >
        <path d="M0 0 C30 10, 65 25, 90 55 C60 45, 30 35, 0 20 Z" />
        <path d="M10 35 C45 38, 75 55, 95 85 C65 75, 35 60, 10 45 Z" opacity="0.7" />
        <path d="M35 0 C55 25, 70 50, 75 80 C55 60, 42 35, 30 0 Z" opacity="0.55" />
      </svg>

      <div className="relative z-10 max-w-[960px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          {/* Pill Badge with flanking lines */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="hidden sm:block w-16 h-px bg-[#C9BFA8]" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE9DA] border border-[#DFD7C4] text-[#4A463B] text-[11px] font-semibold tracking-[0.18em] uppercase shadow-xs">
              <CalendarDays size={13} className="text-[#3C5A3E]" />
              Instant Booking
            </div>
            <span className="hidden sm:block w-16 h-px bg-[#C9BFA8]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-[2.75rem] font-semibold text-[#1A1E1B] leading-tight mb-3">
            Book an Appointment{' '}
            <span className="italic font-normal text-[#3C6E3B]">&amp;</span>{' '}
            Inquiries
          </h2>

          <p className="text-[#4F4D47] text-sm sm:text-[15px] max-w-xl mx-auto leading-relaxed">
            Plan your visit or private event. Submitting sends your inquiry directly
            to the owner via WhatsApp or Email for instant confirmation.
          </p>

          {/* Divider with leaf */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="w-20 h-px bg-[#D2C9B5]" />
            <Leaf size={16} className="text-[#3C6E3B] fill-[#3C6E3B]/20" />
            <span className="w-20 h-px bg-[#D2C9B5]" />
          </div>
        </div>

        {/* Light Cream Form Card */}
        <div className="bg-[#FAF7F2]/95 backdrop-blur-md border border-[#E6DFD1] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(26,30,27,0.08)]">
          <form onSubmit={handleWhatsApp} className="space-y-5">
            {/* Row 1: Full Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <User size={14} className="text-[#3C6E3B]" />
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] placeholder:text-[#9A968E] outline-none transition-colors shadow-2xs"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <WhatsAppIcon size={14} className="text-[#3C6E3B]" />
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] placeholder:text-[#9A968E] outline-none transition-colors shadow-2xs"
                />
              </div>
            </div>

            {/* Row 2: Check In, Check Out, Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <CalendarDays size={14} className="text-[#3C6E3B]" />
                  Check In
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] outline-none transition-colors shadow-2xs"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <CalendarDays size={14} className="text-[#3C6E3B]" />
                  Check Out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] outline-none transition-colors shadow-2xs"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <Users size={14} className="text-[#3C6E3B]" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] outline-none transition-colors cursor-pointer shadow-2xs"
                >
                  <option value="1 - 2 Guests">1 - 2 Guests</option>
                  <option value="2 - 4 Guests">2 - 4 Guests</option>
                  <option value="5 - 8 Guests">5 - 8 Guests</option>
                  <option value="8 - 15 Guests">8 - 15 Guests</option>
                  <option value="15+ Guests (Full Farmhouse Event)">
                    15+ Guests (Full Farmhouse Event)
                  </option>
                </select>
              </div>
            </div>

            {/* Row 3: Stay Preference & Special Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <Star size={14} className="text-[#3C6E3B] fill-[#3C6E3B]/20" />
                  Stay / Occasion Preference
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] outline-none transition-colors cursor-pointer shadow-2xs"
                >
                  <option value="Premium Villa (6–8 Guests)">Premium Villa (6–8 Guests)</option>
                  <option value="Deluxe Suite (2–3 Guests)">Deluxe Suite (2–3 Guests)</option>
                  <option value="Garden Cottage Suite (4 Guests)">Garden Cottage Suite (4 Guests)</option>
                  <option value="Royal Heritage Suite (8 Guests)">Royal Heritage Suite (8 Guests)</option>
                  <option value="Full Farmhouse Exclusive Booking">Full Farmhouse Exclusive Booking</option>
                  <option value="Day Visit / Pool Party / Birthday">Day Visit / Pool Party / Birthday</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#2C2C2C] mb-2">
                  <FileText size={14} className="text-[#3C6E3B]" />
                  Special Notes / Queries (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Need BBQ setup, bonfire, extra beds..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#E3DDD0] focus:border-[#3C6E3B] rounded-xl px-4 py-3 text-sm text-[#1A1E1B] placeholder:text-[#9A968E] outline-none transition-colors shadow-2xs"
                />
              </div>
            </div>

            {/* Row 4: Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="submit"
                className="sm:flex-[2] flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-[#243E26] hover:bg-[#1B3A1F] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <WhatsAppIcon size={18} />
                <span>Send Inquiry via WhatsApp</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={handleEmail}
                className="sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#F7F4EE] hover:bg-white border border-[#BDB7A9] text-[#1A1E1B] font-medium text-sm transition-all cursor-pointer"
              >
                <Mail size={16} className="text-[#2C2C2C]" />
                <span>Send via Email</span>
              </button>
            </div>

            {submitted && (
              <div className="flex items-center justify-center gap-2 text-[#245A28] bg-[#E8F3E8] border border-[#C3DEC3] rounded-xl py-2.5 px-4 text-xs font-medium">
                <CheckCircle size={15} />
                Thank you! Your inquiry window has opened. The farmhouse owner will respond promptly.
              </div>
            )}

            {/* Trust Footer */}
            <div className="pt-3 flex items-center justify-center gap-3">
              <span className="w-16 sm:w-28 h-px bg-[#DFD7C8]" />
              <span className="flex items-center gap-1.5 text-[11px] text-[#66625A] font-medium">
                <ShieldCheck size={14} className="text-[#3C6E3B]" />
                Your information is safe with us
              </span>
              <span className="w-16 sm:w-28 h-px bg-[#DFD7C8]" />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
