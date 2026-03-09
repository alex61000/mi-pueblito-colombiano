'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/src/context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-warm-brown shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/menu/logo.png"
            alt="Mi Pueblito Colombiano"
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <span className="text-col-yellow font-bold text-lg leading-tight hidden sm:block">
            Mi Pueblito<br />
            <span className="text-warm-cream font-normal text-sm">Colombiano</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-warm-cream hover:text-col-yellow transition-colors font-medium">
            Inicio
          </Link>
          <Link href="/menu" className="text-warm-cream hover:text-col-yellow transition-colors font-medium">
            Menú
          </Link>
          <a href="#contact" className="text-warm-cream hover:text-col-yellow transition-colors font-medium">
            Contacto
          </a>
        </div>

        <div className="flex items-center gap-4">
          {/* Cart icon — wired up, shown when Square is configured */}
          <button
            aria-label={`Cart with ${totalItems} items`}
            className="relative text-warm-cream hover:text-col-yellow transition-colors"
            disabled
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-col-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-warm-cream hover:text-col-yellow"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-brown border-t border-col-yellow/20 px-4 py-4 flex flex-col gap-4">
          <Link href="/" className="text-warm-cream hover:text-col-yellow transition-colors font-medium" onClick={() => setMenuOpen(false)}>
            Inicio
          </Link>
          <Link href="/menu" className="text-warm-cream hover:text-col-yellow transition-colors font-medium" onClick={() => setMenuOpen(false)}>
            Menú
          </Link>
          <a href="#contact" className="text-warm-cream hover:text-col-yellow transition-colors font-medium" onClick={() => setMenuOpen(false)}>
            Contacto
          </a>
        </div>
      )}
    </nav>
  );
}
