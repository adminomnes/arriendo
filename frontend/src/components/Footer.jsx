import { MapPin, Phone, Mail, Building } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-azul-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dorado-400 to-dorado-600 flex items-center justify-center">
                <span className="text-azul-900 font-bold text-lg">CG</span>
              </div>
              <div>
                <span className="text-dorado-400 font-bold text-sm leading-tight block">Arriendos</span>
                <span className="text-white font-bold text-sm leading-tight block">Cofré & Godoy</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Departamento full amoblado en Antofagasta. Arriendo diario, semanal y mensual.
              Comodidad, ubicación y descanso en un solo lugar.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#inicio" className="hover:text-dorado-400 transition-colors">Inicio</a></li>
              <li><a href="#galeria" className="hover:text-dorado-400 transition-colors">Galería</a></li>
              <li><a href="#tarifas" className="hover:text-dorado-400 transition-colors">Tarifas</a></li>
              <li><a href="#calendario" className="hover:text-dorado-400 transition-colors">Disponibilidad</a></li>
              <li><a href="#reserva" className="hover:text-dorado-400 transition-colors">Reservar</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-dorado-400 mt-0.5 shrink-0" />
                <span>Antofagasta, Chile</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-dorado-400 mt-0.5 shrink-0" />
                <a href="https://wa.me/56912345678" className="hover:text-dorado-400 transition-colors">+56 9 1234 5678</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-dorado-400 mt-0.5 shrink-0" />
                <a href="mailto:contacto@arriendoscofreygodoy.cl" className="hover:text-dorado-400 transition-colors">contacto@arriendoscofreygodoy.cl</a>
              </li>
              <li className="flex items-start gap-2">
                <Building size={16} className="text-dorado-400 mt-0.5 shrink-0" />
                <span>Arriendos Cofré & Godoy SpA</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-azul-800 pt-8 text-center text-xs text-gray-600">
          <p>&copy; {year} Arriendos Cofré & Godoy. Todos los derechos reservados.</p>
          <p className="mt-1">Diseñado para tu comodidad en Antofagasta</p>
        </div>
      </div>
    </footer>
  );
}
