export default function AjustesPage() {
    return (
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 mb-4">Ajustes del perfil</h1>
        <form className="flex flex-col space-y-4 max-w-md mt-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Nombre completo</label>
            <input type="text" className="w-full border border-zinc-300 rounded p-2" placeholder="Tu nombre..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Email</label>
            <input type="email" className="w-full border border-zinc-300 rounded p-2" placeholder="tu@email.com" />
          </div>
          <button type="button" className="bg-zinc-900 text-white px-4 py-2 rounded mt-4 w-fit hover:bg-zinc-700">
            Guardar cambios
          </button>
        </form>
      </div>
    );
  }