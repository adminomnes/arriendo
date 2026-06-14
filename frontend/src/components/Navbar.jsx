import { useState, useEffect } from 'react';
import { Menu, X, Phone, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#galeria', label: 'Galería' },
  { href: '#caracteristicas', label: 'Características' },
  { href: '#tarifas', label: 'Tarifas' },
  { href: '#calendario', label: 'Disponibilidad' },
  { href: '#reserva', label: 'Reservar' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [sombra, setSombra] = useState(false);

  useEffect(() => {
    const handler = () => setSombra(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      sombra ? 'bg-azul-700/95 backdrop-blur-md shadow-lg' : 'bg-azul-800/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dorado-400 to-dorado-600 flex items-center justify-center">
              <span className="text-azul-900 font-bold text-lg">CG</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-dorado-400 font-bold text-sm leading-tight block">Arriendos</span>
              <span className="text-white font-bold text-sm leading-tight block">Cofré & Godoy</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-gray-300 hover:text-dorado-400 transition-colors">
                {l.label}
              </a>
            ))}
            <a href="https://wa.me/56912345678?text=Hola%2C%20me%20interesa%20reservar%20el%20departamento.%20%C2%BFPodr%C3%ADan%20indicarme%20disponibilidad%3F" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition-colors">
              <Phone size={16} /> WhatsApp
            </a>
            <Link to="/admin/login" className="flex items-center gap-1.5 text-gray-400 hover:text-dorado-400 transition-colors text-sm" title="Panel Admin">
              <Lock size={14} />
            </Link>
          </div>
          <button className="md:hidden p-2 text-white" onClick={() => setAbierto(!abierto)}>
            {abierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {abierto && (
        <div className="md:hidden bg-azul-700 border-t border-azul-600">
          <div className="px-4 py-3 space-y-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setAbierto(false)} className="block py-2 text-sm font-medium text-gray-300 hover:text-dorado-400">
                {l.label}
              </a>
            ))}
            <a href="https://wa.me/56912345678?text=Hola%2C%20me%20interesa%20reservar%20el%20departamento.%20%C2%BFPodr%C3%ADan%20indicarme%20disponibilidad%3F" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
              <Phone size={16} /> WhatsApp
            </a>
            <Link to="/admin/login" onClick={() => setAbierto(false)} className="flex items-center gap-2 py-2 text-sm font-medium text-gray-400 hover:text-dorado-400">
              <Lock size={14} /> Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
