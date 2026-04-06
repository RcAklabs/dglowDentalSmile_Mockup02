import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 w-full py-12">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <div className="text-xl font-black text-blue-900 dark:text-white font-headline">dglow dental Smile</div>
          <p className="text-slate-500 font-body text-sm leading-relaxed">
            Elevando el estándar de la odontología estética a través de la innovación digital y el cuidado personalizado del paciente.
          </p>
          <div className="flex gap-4">
            <a className="text-slate-400 hover:text-blue-500 transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
            <a className="text-slate-400 hover:text-blue-500 transition-colors" href="#"><span className="material-symbols-outlined">language</span></a>
          </div>
        </div>
        <div className="space-y-6">
          <h4 className="font-headline font-bold text-blue-800 dark:text-blue-300">Explorar</h4>
          <ul className="space-y-4">
            <li><Link className="text-slate-500 hover:text-blue-500 font-body text-sm transition-opacity opacity-80 hover:opacity-100" to="/tratamientos">Tratamientos</Link></li>
            <li><Link className="text-slate-500 hover:text-blue-500 font-body text-sm transition-opacity opacity-80 hover:opacity-100" to="/nosotros">Nosotros</Link></li>
            <li><Link className="text-slate-500 hover:text-blue-500 font-body text-sm transition-opacity opacity-80 hover:opacity-100" to="/responsabilidad-social">Responsabilidad Social</Link></li>
            <li><Link className="text-slate-500 hover:text-blue-500 font-body text-sm transition-opacity opacity-80 hover:opacity-100" to="/contactos">Contactos</Link></li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="font-headline font-bold text-blue-800 dark:text-blue-300">Contacto</h4>
          <div className="space-y-4">
            <p className="text-slate-500 font-body text-sm flex items-center gap-3">
              <span className="material-symbols-outlined text-xs">location_on</span>
              Av. de la Innovación 450, Piso 12
            </p>
            <p className="text-slate-500 font-body text-sm flex items-center gap-3">
              <span className="material-symbols-outlined text-xs">call</span>
              +52 (55) 1234 5678
            </p>
            <p className="text-slate-500 font-body text-sm flex items-center gap-3">
              <span className="material-symbols-outlined text-xs">mail</span>
              hola@dglowdental.com
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 pt-12 mt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 font-body text-xs">© 2024 dglow dental Smile. Diseño de Sonrisas de Alta Precisión.</p>
        <div className="flex gap-8">
          <a className="text-slate-500 hover:text-blue-500 font-body text-xs" href="#">Privacidad</a>
          <a className="text-slate-500 hover:text-blue-500 font-body text-xs" href="#">Términos</a>
        </div>
      </div>
    </footer>
  );
}
