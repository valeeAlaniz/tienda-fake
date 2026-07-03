"use client"

import { useContext } from 'react';
import Link from 'next/link'; // Agregamos la importación de Link
import { CartContext } from '../../context/CartContext';

export default function CarritoPage() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 border-b pb-2">Tu Carrito de Compras</h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-lg p-8 border border-zinc-200 text-center shadow-sm">
          <p className="text-zinc-500 text-lg">El carrito está vacío. ¡Andá al catálogo a sumar productos!</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-4 border border-zinc-200">
            {cart.map((item, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between py-4 border-b border-zinc-100 last:border-0"
              >
                {/* ACÁ ESTÁ EL CAMBIO: Envolvemos imagen y texto en un Link al ID del producto */}
                <Link href={`/productos/${item.id}`} className="flex items-center space-x-4 hover:opacity-75 transition-opacity">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-16 h-16 object-contain bg-white p-1 border rounded"
                  />
                  <div>
                    <h2 className="font-semibold text-base line-clamp-1 text-zinc-800">{item.title}</h2>
                    <p className="text-zinc-400 text-sm capitalize">{item.category}</p>
                  </div>
                </Link>
                
                <span className="font-bold text-lg text-zinc-900">${item.price}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-zinc-200 flex justify-between items-center">
            <div>
              <span className="text-zinc-500 text-sm block">Total estimado</span>
              <span className="text-3xl font-bold text-zinc-950">${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => alert('¡Simulación de compra exitosa!')}
              className="bg-zinc-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-zinc-700 transition-colors shadow-sm"
            >
              Iniciar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
}