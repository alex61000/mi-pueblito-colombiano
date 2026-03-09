import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/menu/hero.jpg"
        alt="Mi Pueblito Colombiano — Authentic Colombian Cuisine"
        fill
        priority
        className="object-cover object-center"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Colombian flag accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-2 flex">
        <div className="flex-1 bg-col-yellow" />
        <div className="flex-1 bg-col-blue" />
        <div className="flex-1 bg-col-red" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-col-yellow uppercase tracking-widest text-sm font-semibold mb-3">
          Auténtica Cocina Colombiana
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
          Mi Pueblito<br />
          <span className="text-col-yellow">Colombiano</span>
        </h1>
        <p className="text-warm-cream/90 text-lg sm:text-xl mb-8 max-w-xl mx-auto">
          El sabor de Colombia en cada plato. Recetas de familia, sabor de hogar.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu"
            className="bg-col-yellow text-warm-brown font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition-colors text-lg shadow-lg"
          >
            Ver Menú
          </Link>
          <a
            href="#contact"
            className="border-2 border-warm-cream text-warm-cream font-bold px-8 py-3 rounded-full hover:bg-warm-cream hover:text-warm-brown transition-colors text-lg"
          >
            Contáctanos
          </a>
        </div>
      </div>

      {/* Bottom flag stripe */}
      <div className="absolute bottom-0 left-0 right-0 h-2 flex">
        <div className="flex-1 bg-col-yellow" />
        <div className="flex-1 bg-col-blue" />
        <div className="flex-1 bg-col-red" />
      </div>
    </section>
  );
}
