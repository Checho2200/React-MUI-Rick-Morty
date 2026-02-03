import { Outlet, Link } from 'react-router-dom';

/**
 * Layout principal con Data Router.
 * Outlet renderiza el hijo de la ruta activa.
 */
function MainLayout() {
  return (
    <div>
      <header>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/personajes">Personajes</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
