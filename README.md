# NovaStore - Trabajo Práctico N° 1 y N° 2

## Descripción del Proyecto
E-commerce de indumentaria ("NovaStore") desarrollado con **Next.js (App Router)** y **Tailwind CSS**, utilizando exclusivamente JavaScript puro. 

El proyecto cumple con la arquitectura multinivel de rutas y componentes:
- **Rutas y Layouts:** Implementación de rutas base (`/`, `/productos`, `/carrito`), rutas dinámicas (`/productos/[id]`) para el detalle de cada producto y rutas anidadas con layout compartido (`/perfil/ajustes`).
- **Renderizado Híbrido:** Uso de Server Components para la obtención de datos y Client Components para la interactividad.
- **Estado Global y Persistencia:** Gestión del carrito de compras mediante **React Context API**, con persistencia de datos en el **LocalStorage** del navegador.

## API Externa Integrada
- [FakeStore API](https://fakestoreapi.com/): Consumida mediante `fetch` en un Server Component para obtener de forma dinámica el catálogo de productos, categorías, imágenes y precios en tiempo real.

## Datos del Equipo
- **Integrantes:**
  - Valentina Alaniz

---

## Instrucciones para correr el proyecto en local

1. **Clonar el repositorio:**
   ```bash
   git clone <enlace-de-tu-repositorio>
   cd mi-tienda