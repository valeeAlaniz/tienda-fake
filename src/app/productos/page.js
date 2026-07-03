import ProductCard from '../../components/ProductCard';

export default async function ProductosPage() {

  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 border-b pb-2">Catálogo de Productos</h1>
      
      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}