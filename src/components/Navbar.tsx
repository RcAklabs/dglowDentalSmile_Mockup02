import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Tratamientos', path: '/tratamientos' },
    { name: 'Responsabilidad Social', path: '/responsabilidad-social' },
    { name: 'Contactos', path: '/contactos' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-xl shadow-blue-900/5">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-20">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-blue-900 dark:text-blue-100 font-headline">
          dglow dental Smile
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`font-headline tracking-tight transition-transform duration-300 hover:scale-105 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400 font-bold border-b-2 border-blue-600'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-500'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/contactos"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20"
          >
            Agendar Cita
          </Link>
        </div>
        <button className="md:hidden p-2">
          <span className="material-symbols-outlined text-primary">menu</span>
        </button>
      </div>
    </nav>
  );
}
