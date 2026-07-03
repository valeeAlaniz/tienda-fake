import Link from 'next/link';

export default function PerfilLayout({ children }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
      {/* Menú Lateral (Sidebar) - Solo se ve en las rutas de /perfil */}
      <aside className="w-full md:w-64 bg-white border border-zinc-200 rounded-lg shadow-sm p-6 h-fit">
        <h2 className="text-xl font-bold mb-6 text-zinc-900 border-b pb-2">Mi Cuenta</h2>
        <nav className="flex flex-col space-y-4">
          <Link href="/perfil" className="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">
            Resumen
          </Link>
          <Link href="/perfil/ajustes" className="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">
            Ajustes
          </Link>
          <Link href="/perfil/compras" className="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">
            Mis Compras
          </Link>
        </nav>
      </aside>

      {/* Contenido dinámico (Acá se inyectan las pages anidadas) */}
      <div className="flex-1 bg-white border border-zinc-200 rounded-lg shadow-sm p-8">
        {children}
      </div>
    </div>
  );
}