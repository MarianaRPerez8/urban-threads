# Urban Threads 🧥

Migración del proyecto Urban Threads de HTML/JS puro a **React + Vite**.

## 🚀 Tecnologías

- React 18
- Vite 5
- React Router DOM v6
- CSS por componente

## ⚙️ Instalación y uso

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 📁 Estructura del Proyecto

```
urban-threads/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── index.css
    │   └── App.css
    ├── components/
    │   ├── Navbar/
    │   │   ├── Navbar.jsx
    │   │   └── Navbar.css
    │   ├── Hero/
    │   │   ├── Hero.jsx
    │   │   └── Hero.css
    │   ├── Features/
    │   │   ├── Features.jsx
    │   │   └── Features.css
    │   ├── ProductCard/
    │   │   ├── ProductCard.jsx
    │   │   └── ProductCard.css
    │   └── Footer/
    │       ├── Footer.jsx
    │       └── Footer.css
    └── pages/
        ├── Home/
        │   ├── Home.jsx
        │   └── Home.css
        ├── Productos/
        │   ├── Productos.jsx
        │   └── Productos.css
        └── Contacto/
            ├── Contacto.jsx
            └── Contacto.css
```

## 🧩 Componentes (8 en total)

| Componente | Descripción |
|---|---|
| `Navbar` | Barra de navegación sticky con NavLink activo |
| `Hero` | Sección hero con título y CTA |
| `Features` | Tres tarjetas de características |
| `ProductCard` | Tarjeta reutilizable de producto con hover |
| `Footer` | Pie de página con columnas y redes |
| `Home` | Página principal (Hero + Features) |
| `Productos` | Grid de productos con filtros por categoría |
| `Contacto` | Formulario con validación y localStorage |

## 🛣️ Rutas (react-router-dom)

| Ruta | Página |
|---|---|
| `/` | Home |
| `/productos` | Productos |
| `/contacto` | Contacto |

## 📋 Formulario de Contacto

- Captura nombre, email, asunto y mensaje
- Valida todos los campos y el formato del email
- Guarda mensajes en `localStorage` (clave: `urbanThreadsMensajes`)
- Imprime cada mensaje en consola con `console.log`
- Muestra pantalla de éxito tras el envío
