'use client';

import Image from 'next/image';
import { MenuItem } from '@/src/types';
import { useCart } from '@/src/context/CartContext';

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-warm-brown/10 hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-48 w-full">
        <Image
          src={item.image_path}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-warm-brown text-base leading-tight">{item.name}</h3>
          <span className="text-col-red font-bold text-base whitespace-nowrap">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-warm-brown/70 text-sm leading-relaxed flex-1 mb-4">
          {item.description}
        </p>
        <button
          onClick={() => addToCart(item)}
          className="w-full bg-col-yellow hover:bg-yellow-400 text-warm-brown font-semibold py-2 rounded-full transition-colors text-sm"
        >
          + Agregar al pedido
        </button>
      </div>
    </div>
  );
}
