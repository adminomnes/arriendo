import { useEffect } from 'react';
import { CalendarCheck, ArrowRight, Phone, Building, Users, Briefcase } from 'lucide-react';
import Navbar from '../components/Navbar';
import Gallery from '../components/Gallery';
import ServicesSection from '../components/ServicesSection';
import PricingSection from '../components/PricingSection';
import CalendarSection from '../components/CalendarSection';
import ContactForm from '../components/ContactForm';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';

const publicidades = [
  { icon: Building, label: 'Empresas', desc: 'Solución de alojamiento para tus colaboradores' },
  { icon: Users, label: 'Trabajadores', desc: 'Estadías cómodas para faenas y proyectos' },
  { icon: Briefcase, label: 'Expositores', desc: 'Cerca de ferias y eventos como Expo Norte' },
  { icon: Users, label: 'Turistas', desc: 'Descubre Antofagasta con la mejor comodidad' },
];

export default function Home() {
  useEffect(() => {
    document.title = 'Arriendos Cofré & Godoy | Departamento Full Amoblado en Antofagasta';
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/hero.png)' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-azul-900/85 via-azul-900/70 to-azul-900/60" />
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-dorado-500/20 border border-dorado-500/30 text-dorado-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            Antofagasta, Chile
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Departamento <span className="text-dorado-400">Full Amoblado</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto font-light">
            Comodidad, ubicación y descanso en un solo lugar
          </p>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-sm md:text-base">
            Arriendo diario, semanal y mensual en Antofagasta. Ideal para empresas, trabajadores, expositores y turistas.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#calendario" className="flex items-center gap-2 bg-dorado-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-dorado-700 transition-all shadow-lg shadow-dorado-600/25 hover:shadow-xl hover:shadow-dorado-600/30 text-base">
              <CalendarCheck size={20} /> Consultar Disponibilidad
            </a>
            <a href="#reserva" className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-all text-base">
              Reservar Ahora <ArrowRight size={20} />
            </a>
            <a href="https://wa.me/56912345678?text=Hola%2C%20me%20interesa%20reservar%20el%20departamento.%20%C2%BFPodr%C3%ADan%20indicarme%20disponibilidad%3F" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-green-700 transition-all shadow-lg shadow-green-600/25 text-base">
              <Phone size={20} /> WhatsApp
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {publicidades.map((p) => (
              <div key={p.label} className="text-center group">
                <div className="w-14 h-14 bg-azul-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-dorado-100 transition-colors">
                  <p.icon className="text-azul-700 group-hover:text-dorado-600 transition-colors" size={26} />
                </div>
                <h4 className="font-bold text-azul-800 text-sm">{p.label}</h4>
                <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />
      <ServicesSection />
      <PricingSection />
      <CalendarSection />
      <ContactForm />
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
