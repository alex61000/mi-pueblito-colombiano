'use client';

import { useCart } from '@/src/context/CartContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-warm-brown/10">
          <h2 className="text-lg font-bold text-warm-brown">Tu Pedido</h2>
          <button onClick={onClose} className="text-warm-brown/60 hover:text-warm-brown">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-warm-brown/60 text-center mt-12">Tu pedido está vacío.</p>
          ) : (
            <ul className="space-y-4">
              {items.map(ci => (
                <li key={ci.item.id} className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-medium text-warm-brown text-sm">{ci.item.name}</p>
                    <p className="text-warm-brown/60 text-xs">${ci.item.price.toFixed(2)} c/u</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-warm-brown/10 text-warm-brown font-bold flex items-center justify-center hover:bg-warm-brown/20"
                    >
                      −
                    </button>
                    <span className="w-4 text-center text-sm font-medium text-warm-brown">{ci.quantity}</span>
                    <button
                      onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-warm-brown/10 text-warm-brown font-bold flex items-center justify-center hover:bg-warm-brown/20"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-warm-brown font-semibold text-sm w-14 text-right">
                    ${(ci.item.price * ci.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(ci.item.id)}
                    className="text-warm-brown/40 hover:text-col-red"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-warm-brown/10">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-warm-brown">Total</span>
              <span className="font-bold text-col-red text-lg">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              disabled
              className="w-full bg-col-yellow/50 text-warm-brown/50 font-bold py-3 rounded-full cursor-not-allowed text-sm"
            >
              Pagar en línea (próximamente)
            </button>
            <button
              onClick={clearCart}
              className="w-full mt-2 text-warm-brown/50 text-sm hover:text-warm-brown transition-colors"
            >
              Vaciar pedido
            </button>
          </div>
        )}
      </div>
    </>
  );
}
