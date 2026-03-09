'use client';

import { useState } from 'react';
import MenuSection from '@/src/components/MenuSection';
import { menuItems, categories } from '@/src/data/menu';
import { Category } from '@/src/types';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="bg-warm-brown text-warm-cream py-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-col-yellow" />
          <div className="flex-1 bg-col-blue" />
          <div className="flex-1 bg-col-red" />
        </div>
        <p className="text-col-yellow uppercase tracking-widest text-sm font-semibold mb-2">Lo que ofrecemos</p>
        <h1 className="text-4xl font-bold">Nuestro Menú</h1>
        <p className="text-warm-cream/70 mt-2">Auténtica cocina colombiana, hecha con amor</p>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-col-yellow" />
          <div className="flex-1 bg-col-blue" />
          <div className="flex-1 bg-col-red" />
        </div>
      </div>

      {/* Category tabs */}
      <div className="sticky top-[73px] z-30 bg-white border-b border-warm-brown/10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-warm-brown text-warm-cream'
                  : 'text-warm-brown hover:bg-warm-brown/10'
              }`}
            >
              Todo el Menú
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-warm-brown text-warm-cream'
                    : 'text-warm-brown hover:bg-warm-brown/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {activeCategory === 'all' ? (
          <>
            {categories.map(cat => (
              <MenuSection
                key={cat.id}
                title={cat.label}
                items={menuItems.filter(i => i.category === cat.id)}
              />
            ))}
          </>
        ) : (
          <MenuSection
            title={categories.find(c => c.id === activeCategory)?.label ?? ''}
            items={filteredItems}
          />
        )}
      </div>
    </div>
  );
}
