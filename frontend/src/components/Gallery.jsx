import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import api from '../api';
import LoadingSpinner from './LoadingSpinner';

export default function Gallery() {
  const [fotos, setFotos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [ampliada, setAmpliada] = useState(null);

  useEffect(() => {
    api.get('/fotos')
      .then((res) => setFotos(res.data))
      .catch(() => {})
      .finally(() => setCargando(false));
  }, []);

  const siguiente = useCallback(() => {
    setAmpliada((prev) => (prev + 1) % fotos.length);
  }, [fotos.length]);

  const anterior = useCallback(() => {
    setAmpliada((prev) => (prev - 1 + fotos.length) % fotos.length);
  }, [fotos.length]);

  useEffect(() => {
    if (ampliada === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setAmpliada(null);
      if (e.key === 'ArrowRight') siguiente();
      if (e.key === 'ArrowLeft') anterior();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [ampliada, siguiente, anterior]);

  if (cargando) return <LoadingSpinner />;
  if (fotos.length === 0) return null;

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-azul-800 mb-4">Galería</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conoce nuestro departamento full amoblado en Antofagasta.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {fotos.map((foto, i) => (
            <div
              key={foto.id}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3] bg-gray-100"
              onClick={() => setAmpliada(i)}
            >
              <img
                src={foto.url}
                alt={`Departamento amoblado Antofagasta - Foto ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {ampliada !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={() => setAmpliada(null)}>
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 hover:bg-white/10 rounded-full transition-all z-10"
            onClick={() => setAmpliada(null)}
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 hover:bg-white/10 rounded-full transition-all z-10"
            onClick={(e) => { e.stopPropagation(); anterior(); }}
          >
            <ChevronLeft size={36} />
          </button>
          <img
            src={fotos[ampliada].url}
            alt={`Departamento Antofagasta - Foto ${ampliada + 1}`}
            className="max-w-[92vw] max-h-[90vh] object-contain select-none"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 hover:bg-white/10 rounded-full transition-all z-10"
            onClick={(e) => { e.stopPropagation(); siguiente(); }}
          >
            <ChevronRight size={36} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm bg-black/50 px-4 py-2 rounded-full">
            {ampliada + 1} / {fotos.length}
          </div>
        </div>
      )}
    </section>
  );
}
