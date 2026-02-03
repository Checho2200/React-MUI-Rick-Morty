# Rick and Morty API — React + Vite

App que consume la [Rick and Morty API](https://rickandmortyapi.com/documentation) con React, MUI y Data Router.

---

## Instalado

| Dependencia | Uso |
|-------------|-----|
| **react** / **react-dom** | UI |
| **vite** / **@vitejs/plugin-react-swc** | Build y HMR |
| **react-router-dom** | Rutas (Data Router, loaders) |
| **axios** | Peticiones a la API |
| **@mui/material** | Componentes UI |
| **@emotion/react** / **@emotion/styled** | Estilos MUI |
| **@mui/icons-material** | Iconos (menú, tema, breadcrumbs) |
| **prop-types** | PropTypes (CircularProgressWithLabel) |

---

## Estructura

- **api/** — Cliente axios, `rymApi` (personajes, ubicaciones, episodios; getAll para tablas).
- **components/common/** — ActionAreaCard, BasicBreadcrumbs, BasicPagination, CustomizedTables, CircularProgressWithLabel / CircularWithValueLabel.
- **context/** — ColorModeContext (tema claro/oscuro, localStorage).
- **hooks/** — useCharacters (opcional).
- **layout/** — SidebarLayout (drawer MUI, responsive, navegación, breadcrumbs, toggle tema).
- **pages/** — Home, Personajes (cards), Ubicaciones (tabla 15/pág), Episodios (tabla 15/pág).
- **routes/** — createBrowserRouter, loaders, Suspense, errorElement.
- **theme/** — getTheme(mode) claro/oscuro.

---

## Funcionalidad

- **Personajes**: cards (ActionAreaCard), paginación por backend (20/pág).
- **Ubicaciones / Episodios**: tablas (CustomizedTables), 15 registros por página (cache en cliente).
- **Tema**: modo oscuro/claro con toggle en AppBar; preferencia en localStorage.
- **Carga**: CircularWithValueLabel en fallbacks y estados de loading.
- **Navegación**: sidebar (mini drawer), breadcrumbs, rutas lazy.

---

## Scripts

```bash
npm run dev     # Desarrollo
npm run build   # Build producción
npm run preview # Vista previa del build
npm run lint    # ESLint
```
