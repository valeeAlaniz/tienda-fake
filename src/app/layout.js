import Link from 'next/link';
import './globals.css';
import { CartProvider } from '../context/CartContext';

export const metadata = {
  title: 'NovaStore',
  description: 'Tu tienda de ropa online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-zinc-50 text-zinc-900 font-sans min-h-screen flex flex-col">
        <CartProvider>
          {/* Navbar */}
          <nav className="bg-zinc-900 text-white p-4 shadow-md">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold tracking-widest">
                NOVASTORE
              </Link>
              <div className="space-x-6">
                <Link href="/productos" className="hover:text-zinc-400 transition-colors">Catálogo</Link>
                <Link href="/perfil" className="hover:text-zinc-400 transition-colors">Perfil</Link>
                <Link href="/carrito" className="hover:text-zinc-400 transition-colors font-semibold">
                  Carrito 🛒
                </Link>
              </div>
            </div>
          </nav>

          {/* Contenido Principal */}
          <main className="flex-grow max-w-6xl mx-auto w-full p-4 mt-6">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-zinc-900 text-zinc-400 text-center p-6 mt-8">
            <p>© 2026 NovaStore. Todos los derechos reservados.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}