import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api';
import LoadingSpinner from './LoadingSpinner';

export default function CalendarSection() {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mes, setMes] = useState(new Date().getMonth());
  const [anio, setAnio] = useState(new Date().getFullYear());

  useEffect(() => {
    api.get('/calendario')
      .then((res) => setEventos(res.data))
      .catch(() => {})
      .finally(() => setCargando(false));
  }, []);

  const mesActual = () => {
    const m = new Date(anio, mes, 1);
    const dias = [];
    const primerDia = m.getDay();
    const diasEnMes = new Date(anio, mes + 1, 0).getDate();
    for (let i = 0; i < primerDia; i++) dias.push(null);
    for (let d = 1; d <= diasEnMes; d++) dias.push(d);
    while (dias.length % 7 !== 0) dias.push(null);
    return dias;
  };

  const estadoDelDia = (dia) => {
    if (!dia) return null;
    const fecha = `${anio}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    for (const e of eventos) {
      if (fecha >= e.fecha_inicio && fecha <= e.fecha_fin) return e.estado;
    }
    return 'disponible';
  };

  const colores = {
    disponible: 'bg-green-100 text-green-800 hover:bg-green-200',
    reservado: 'bg-red-100 text-red-800',
    bloqueado: 'bg-gray-200 text-gray-500 line-through',
    pendiente: 'bg-amber-100 text-amber-800',
  };

  const labels = {
    disponible: 'Disponible',
    reservado: 'Reservado',
    bloqueado: 'Bloqueado',
    pendiente: 'Pendiente',
  };

  const dias = mesActual();
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  if (cargando) return <LoadingSpinner />;

  return (
    <section id="calendario" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-azul-800 mb-4">Disponibilidad</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Revisa las fechas disponibles y planifica tu estadía en Antofagasta.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={() => { if (mes === 0) { setMes(11); setAnio(a => a - 1); } else setMes(m => m - 1); }}
            className="flex items-center gap-1 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium text-sm text-gray-700 transition-colors"
          >
            <ChevronLeft size={18} /> Anterior
          </button>
          <span className="text-lg font-bold text-azul-800 w-48 text-center">{meses[mes]} {anio}</span>
          <button
            onClick={() => { if (mes === 11) { setMes(0); setAnio(a => a + 1); } else setMes(m => m + 1); }}
            className="flex items-center gap-1 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium text-sm text-gray-700 transition-colors"
          >
            Siguiente <ChevronRight size={18} />
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="grid grid-cols-7 bg-azul-800 border-b border-azul-700">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((d) => (
              <div key={d} className="py-3 text-center text-sm font-semibold text-white">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {dias.map((dia, i) => {
              const estado = estadoDelDia(dia);
              return (
                <div key={i} className={`min-h-[90px] p-2 border-b border-r ${dia ? colores[estado] || '' : ''}`}>
                  {dia && (
                    <div className="text-sm">
                      <span className="font-semibold">{dia}</span>
                      {estado && (
                        <div className="text-xs mt-1.5 font-medium">{labels[estado]}</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-100 border border-green-300 rounded" /> Disponible
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-100 border border-red-300 rounded" /> Reservado
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-amber-100 border border-amber-300 rounded" /> Pendiente
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-gray-200 border border-gray-300 rounded" /> Bloqueado
          </div>
        </div>
      </div>
    </section>
  );
}
