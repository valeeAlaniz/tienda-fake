import Link from 'next/link';

export default async function ProductoDetalle({ params }) {
  // En Next.js 15+ hay que hacer 'await' a params
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  // Ahora sí, el fetch viaja con el ID correcto
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-zinc-200 mt-10">
      <Link href="/productos" className="text-zinc-500 hover:text-zinc-900 mb-8 inline-block font-medium">
        ← Volver al catálogo
      </Link>
      
      <div className="flex flex-col md:flex-row gap-10 items-center">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-72 h-72 object-contain bg-white p-4 rounded-lg" 
        />
        <div>
          <h1 className="text-2xl font-bold mb-2 text-zinc-900">{product.title}</h1>
          <p className="text-zinc-500 capitalize mb-4 bg-zinc-100 inline-block px-3 py-1 rounded-full text-sm">
            {product.category}
          </p>
          <p className="text-4xl font-bold text-zinc-900 mb-6">${product.price}</p>
          <p className="text-zinc-600 leading-relaxed">{product.description}</p>
        </div>
      </div>
    </div>
  );
}