import { Bed, Sofa, Briefcase, UtensilsCrossed, Refrigerator, Microwave, Wifi, Tv, Thermometer, Car, ShieldCheck } from 'lucide-react';

const servicios = [
  { icon: Bed, label: '2 Dormitorios' },
  { icon: Sofa, label: 'Living-Comedor' },
  { icon: Briefcase, label: 'Oficina para 3 personas' },
  { icon: UtensilsCrossed, label: 'Cocina equipada' },
  { icon: Refrigerator, label: 'Refrigerador' },
  { icon: Microwave, label: 'Microondas' },
  { icon: Wifi, label: 'WiFi alta velocidad' },
  { icon: Tv, label: 'Televisión' },
  { icon: Thermometer, label: 'Agua caliente' },
  { icon: Car, label: 'Estacionamiento' },
  { icon: ShieldCheck, label: 'Seguridad edificio' },
];

export default function ServicesSection() {
  return (
    <section id="caracteristicas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-azul-800 mb-4">Características del Departamento</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Departamento completamente amoblado, diseñado para brindarte la mejor experiencia de estadía en Antofagasta.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {servicios.map((s) => (
            <div key={s.label} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-azul-50 hover:border-dorado-400 border border-transparent transition-all group">
              <s.icon className="text-dorado-500 shrink-0" size={22} />
              <span className="text-sm font-medium text-gray-700 group-hover:text-azul-800 transition-colors">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
