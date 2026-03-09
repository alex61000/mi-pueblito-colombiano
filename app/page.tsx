import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/src/components/Hero';
import MenuCard from '@/src/components/MenuCard';
import { menuItems } from '@/src/data/menu';

const featuredIds = ['bandeja-paisa', 'picada', 'mojarra-frita', 'limonada-de-coco'];
const featured = featuredIds.map(id => menuItems.find(i => i.id === id)!).filter(Boolean);

export default function HomePage() {
  const appetizersPreview = menuItems.filter(i => i.category === 'appetizers').slice(0, 4);
  const mainsPreview = menuItems.filter(i => i.category === 'mains').slice(0, 4);

  return (
    <>
      <Hero />

      {/* Featured Dishes */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-col-red uppercase tracking-widest text-sm font-semibold mb-2">Lo más pedido</p>
          <h2 className="text-3xl md:text-4xl font-bold text-warm-brown">Platos Estrella</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Colombian flag divider */}
      <div className="h-2 flex">
        <div className="flex-1 bg-col-yellow" />
        <div className="flex-1 bg-col-blue" />
        <div className="flex-1 bg-col-red" />
      </div>

      {/* Menu Preview */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-col-red uppercase tracking-widest text-sm font-semibold mb-2">Una muestra</p>
            <h2 className="text-3xl md:text-4xl font-bold text-warm-brown">Nuestro Menú</h2>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-warm-brown mb-4 flex items-center gap-3">
              Entradas &amp; Snacks
              <span className="flex-1 h-px bg-col-yellow/40" />
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {appetizersPreview.map(item => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-warm-brown mb-4 flex items-center gap-3">
              Platos Principales
              <span className="flex-1 h-px bg-col-yellow/40" />
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mainsPreview.map(item => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/menu"
              className="inline-block bg-warm-brown text-warm-cream font-bold px-10 py-3 rounded-full hover:bg-warm-brown/80 transition-colors text-lg"
            >
              Ver Menú Completo →
            </Link>
          </div>
        </div>
      </section>

      {/* Colombian flag divider */}
      <div className="h-2 flex">
        <div className="flex-1 bg-col-yellow" />
        <div className="flex-1 bg-col-blue" />
        <div className="flex-1 bg-col-red" />
      </div>

      {/* About / Story */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/menu/portada.jpg"
              alt="Mi Pueblito Colombiano"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-col-red uppercase tracking-widest text-sm font-semibold mb-3">Nuestra historia</p>
            <h2 className="text-3xl font-bold text-warm-brown mb-4">Un pedacito de Colombia en tu mesa</h2>
            <p className="text-warm-brown/80 leading-relaxed mb-4">
              Mi Pueblito Colombiano nació del amor por las recetas que pasaron de generación en generación.
              Cada plato que preparamos lleva el sabor auténtico de las cocinas colombianas de antaño.
            </p>
            <p className="text-warm-brown/80 leading-relaxed mb-6">
              Desde la Bandeja Paisa hasta el Ajiaco, usamos ingredientes frescos y técnicas tradicionales
              para traerte esa experiencia única de Colombia — sin importar dónde estés.
            </p>
            <a
              href="#contact"
              className="inline-block bg-col-yellow text-warm-brown font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition-colors"
            >
              Visítanos
            </a>
          </div>
        </div>
      </section>

      {/* Contact & Hours */}
      <section id="contact" className="py-16 px-4 bg-warm-brown text-warm-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-col-yellow mb-6">Encuéntranos</h2>
            <ul className="space-y-4 text-warm-cream/90">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-col-yellow mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Dallas, TX — Dirección completa próximamente</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-col-yellow flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+14695636311" className="hover:text-col-yellow transition-colors">+1 (469) 563-6311</a>
              </li>
            </ul>

            <h3 className="text-col-yellow font-bold mt-8 mb-3">Horario</h3>
            <ul className="space-y-1 text-warm-cream/80 text-sm">
              <li className="flex justify-between gap-8">
                <span>Lunes – Viernes</span>
                <span>11:00 AM – 9:00 PM</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Sábado – Domingo</span>
                <span>10:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>

          <div className="bg-warm-cream/10 rounded-2xl h-64 flex items-center justify-center text-warm-cream/40 text-sm">
            <div className="text-center">
              <svg className="w-10 h-10 mx-auto mb-2 text-warm-cream/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6 3m0 7l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4" />
              </svg>
              Mapa próximamente
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
