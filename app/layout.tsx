import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/src/context/CartContext';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';

export const metadata: Metadata = {
  title: 'Mi Pueblito Colombiano — Auténtica Cocina Colombiana',
  description: 'El sabor de Colombia en cada plato. Recetas de familia, sabor de hogar. Bandeja Paisa, Mojarra Frita, Ajiaco y mucho más.',
  keywords: 'colombian restaurant, comida colombiana, bandeja paisa, mi pueblito colombiano',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-warm-cream min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
