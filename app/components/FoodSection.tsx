'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sunrise, Sun, Coffee, Moon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

type MealCategory = 'breakfast' | 'lunch' | 'high-tea' | 'dinner';

interface DishPhoto {
  src: string;
  caption: string;
}

interface MealData {
  id: MealCategory;
  label: string;
  timing: string;
  subtitle: string;
  photos: DishPhoto[];
  vegTitle?: string;
  vegItems: string[];
  nonVegTitle?: string;
  nonVegItems: string[];
}

const meals: MealData[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    timing: '8:30 AM – 10:30 AM',
    subtitle: 'Freshly prepared morning breakfast to start your farmhouse day.',
    photos: [
      { src: '/img/food/breakfast.jpg', caption: 'Misal Pav' },
      { src: '/img/food/poha.jpg', caption: 'Kanda Poha' },
      { src: '/img/food/egg-bhurji.jpg', caption: 'Egg Bhurji Pav' },
    ],
    vegTitle: 'Veg Options',
    vegItems: ['Misal Pav', 'Kanda Poha (Choice of either)'],
    nonVegTitle: 'Non-Veg Option',
    nonVegItems: ['Egg Bhurji Pav'],
  },
  {
    id: 'lunch',
    label: 'Lunch',
    timing: '1:00 PM – 3:00 PM',
    subtitle: 'Authentic Maharashtrian & coastal homestyle feast served hot.',
    photos: [
      { src: '/img/food/lunch.jpg', caption: 'Maharashtrian Veg Thali' },
      { src: '/img/food/fish-fry.jpg', caption: 'Surmai / Pomfret Fish Fry' },
      { src: '/img/food/prawn-curry.jpg', caption: 'Prawn Curry' },
      { src: '/img/sorted/food area .jpeg', caption: 'Covered Dining Pavilion' },
    ],
    vegTitle: 'Veg Menu',
    vegItems: [
      'Veg Kolhapuri',
      'Bhendi Fry',
      'Dal Fry',
      'Steamed Rice',
      'Chapati',
      'Fresh Salad',
      'Pickle',
    ],
    nonVegTitle: 'Non-Veg Menu',
    nonVegItems: [
      'Surmai / Pomfret Fish Fry',
      'Prawn Curry',
      'Chapati',
      'Fresh Salad',
    ],
  },
  {
    id: 'high-tea',
    label: 'Evening High Tea',
    timing: '5:00 PM – 6:30 PM',
    subtitle: 'Relax by the lawn or poolside with warm evening refreshments.',
    photos: [
      { src: '/img/food/high-tea.jpg', caption: 'Tea / Coffee & Biscuits' },
    ],
    vegTitle: 'Refreshments',
    vegItems: ['Tea / Coffee', 'Biscuits'],
    nonVegItems: [],
  },
  {
    id: 'dinner',
    label: 'Dinner',
    timing: '8:00 PM – 10:30 PM',
    subtitle: 'Hearty evening dinner under the stars with traditional flavours.',
    photos: [
      { src: '/img/food/dinner.jpg', caption: 'Paneer Masala & Dal Fry' },
      { src: '/img/food/chicken-sukka.jpg', caption: 'Chicken Sukka & Rassa' },
      { src: '/img/sorted/food area .jpeg', caption: 'Covered Dining Pavilion' },
    ],
    vegTitle: 'Veg Menu',
    vegItems: [
      'Paneer Masala',
      'Jeera Aloo',
      'Dal Fry',
      'Steamed Rice',
      'Bhakari',
      'Fresh Salad',
      'Pickle',
    ],
    nonVegTitle: 'Non-Veg Menu',
    nonVegItems: [
      'Chicken Sukka',
      'Chicken Rassa',
      'Bhakari',
      'Steamed Rice',
      'Fresh Salad',
    ],
  },
];

const categoryIcons: Record<MealCategory, typeof Sunrise> = {
  breakfast: Sunrise,
  lunch: Sun,
  'high-tea': Coffee,
  dinner: Moon,
};

export default function FoodSection() {
  const [activeTab, setActiveTab] = useState<MealCategory>('lunch');
  const [photoIndex, setPhotoIndex] = useState<Record<MealCategory, number>>({
    breakfast: 0,
    lunch: 0,
    'high-tea': 0,
    dinner: 0,
  });

  const currentMeal = meals.find((m) => m.id === activeTab) || meals[0];
  const currentIdx = photoIndex[activeTab] || 0;
  const activePhoto = currentMeal.photos[currentIdx] || currentMeal.photos[0];

  const handlePrev = () => {
    setPhotoIndex((prev) => ({
      ...prev,
      [activeTab]: (currentIdx - 1 + currentMeal.photos.length) % currentMeal.photos.length,
    }));
  };

  const handleNext = () => {
    setPhotoIndex((prev) => ({
      ...prev,
      [activeTab]: (currentIdx + 1) % currentMeal.photos.length,
    }));
  };

  return (
    <section id="food" className="py-16 sm:py-24 bg-[var(--warm-bg)]">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-px bg-[var(--gold)]/40" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--text-light)] font-semibold">
              Food Package Menu
            </span>
            <span className="w-8 h-px bg-[var(--gold)]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[2.6rem] font-bold text-[var(--charcoal)] leading-tight mb-3">
            Delicious Homestyle Food
          </h2>
          <p className="text-[var(--text-light)] text-sm sm:text-[15px] max-w-xl mx-auto">
            Enjoy complete Veg &amp; Non-Veg farmhouse food packages — from morning breakfast and coastal lunch to evening high tea and traditional dinner.
          </p>
        </div>

        {/* Category Tabs: Breakfast, Lunch, Evening High Tea, Dinner */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-[var(--cream)] border border-[var(--charcoal)]/10 shadow-xs">
            {meals.map((meal) => {
              const Icon = categoryIcons[meal.id];
              const isActive = activeTab === meal.id;
              return (
                <button
                  key={meal.id}
                  onClick={() => setActiveTab(meal.id)}
                  className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--forest)] text-white shadow-md'
                      : 'text-[var(--charcoal)]/75 hover:text-[var(--charcoal)] hover:bg-white/70'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-[var(--gold)]' : 'text-[var(--forest)]'} />
                  <span>{meal.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Meal Showcase */}
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-[var(--charcoal)]/8">
          {/* Left: Food Photo Showcase + Thumbnails */}
          <div className="space-y-3">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 shadow-md">
              <Image
                src={activePhoto.src}
                alt={activePhoto.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              {/* Timing Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                <Clock size={13} className="text-[var(--forest)]" />
                <span className="text-xs font-semibold text-[var(--charcoal)]">{currentMeal.timing}</span>
              </div>

              {/* Dish Caption */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="bg-black/65 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-xs font-medium">
                  {activePhoto.caption}
                </span>
                {currentMeal.photos.length > 1 && (
                  <span className="bg-black/65 backdrop-blur-sm text-white/90 px-2.5 py-1 rounded-full text-[11px]">
                    {currentIdx + 1} / {currentMeal.photos.length}
                  </span>
                )}
              </div>

              {/* Prev/Next Arrows when multiple photos */}
              {currentMeal.photos.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[var(--charcoal)] flex items-center justify-center shadow-md cursor-pointer transition-colors"
                    aria-label="Previous dish photo"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[var(--charcoal)] flex items-center justify-center shadow-md cursor-pointer transition-colors"
                    aria-label="Next dish photo"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {currentMeal.photos.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {currentMeal.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    onClick={() => setPhotoIndex((prev) => ({ ...prev, [activeTab]: idx }))}
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === currentIdx
                        ? 'border-[var(--forest)] ring-2 ring-[var(--forest)]/20'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Veg & Non-Veg Package Menus */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--forest)] font-semibold">
                {currentMeal.label} Package
              </span>
              <span className="text-xs text-[var(--text-light)] font-medium">
                Freshly Prepared On-Site
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--charcoal)] mb-2">
              {currentMeal.label} Menu
            </h3>
            <p className="text-sm text-[var(--text-light)] mb-6">
              {currentMeal.subtitle}
            </p>

            {/* Menu Cards */}
            <div className={`grid gap-4 ${currentMeal.nonVegItems.length > 0 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {/* Veg Menu Card */}
              <div className="p-5 rounded-2xl bg-[#F6FAF6] border border-emerald-200/80">
                <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-emerald-200/70">
                  <span className="w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                  <h4 className="font-serif font-bold text-base text-[var(--charcoal)]">
                    {currentMeal.vegTitle || 'Veg Menu'}
                  </h4>
                </div>
                <ul className="space-y-2">
                  {currentMeal.vegItems.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--charcoal)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Non-Veg Menu Card */}
              {currentMeal.nonVegItems.length > 0 && (
                <div className="p-5 rounded-2xl bg-[#FDF7F5] border border-rose-200/80">
                  <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-rose-200/70">
                    <span className="w-3 h-3 rounded-full bg-rose-600 ring-4 ring-rose-100" />
                    <h4 className="font-serif font-bold text-base text-[var(--charcoal)]">
                      {currentMeal.nonVegTitle || 'Non-Veg Menu'}
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {currentMeal.nonVegItems.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--charcoal)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
