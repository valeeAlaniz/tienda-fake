"use client"

import { useContext } from 'react';
import Link from 'next/link';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <article className="border border-zinc-200 rounded-lg p-4 bg-white shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
      <Link href={`/productos/${product.id}`} className="block hover:opacity-80 transition-opacity">
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-48 w-full object-contain mb-4"
        />
        <h2 className="font-semibold text-lg line-clamp-2 mb-2 text-zinc-900">{product.title}</h2>
        <p className="text-zinc-500 text-sm mb-4 capitalize">{product.category}</p>
      </Link>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100">
        <span className="font-bold text-xl">${product.price}</span>
        <button 
          onClick={() => {
            addToCart(product);
            alert('¡Producto agregado al carrito!');
          }}
          className="bg-zinc-900 text-white px-4 py-2 rounded hover:bg-zinc-700 transition-colors"
        >
          Agregar
        </button>
      </div>
    </article>
  );
}