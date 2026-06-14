import { useState } from 'react';
import { Send, CheckCircle, Calendar } from 'lucide-react';
import api from '../api';

export default function ContactForm() {
  const [form, setForm] = useState({
    nombre: '', empresa: '', telefono: '', email: '',
    fecha_ingreso: '', fecha_salida: '', cantidad_personas: 1, observaciones: ''
  });
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.nombre || !form.telefono || !form.email) {
      setError('Nombre, teléfono y correo son requeridos');
      return;
    }
    if (!form.fecha_ingreso || !form.fecha_salida) {
      setError('Fecha de ingreso y salida son requeridas');
      return;
    }
    if (form.fecha_ingreso >= form.fecha_salida) {
      setError('La fecha de salida debe ser posterior a la fecha de ingreso');
      return;
    }
    setEnviando(true);
    try {
      const payload = {
        nombre: form.nombre,
        telefono: form.telefono,
        email: form.email,
        fecha_ingreso: form.fecha_ingreso,
        fecha_salida: form.fecha_salida,
        tipo_arriendo: 'diario',
        mensaje: `Empresa: ${form.empresa || 'N/A'} | Personas: ${form.cantidad_personas} | ${form.observaciones || ''}`
      };
      await api.post('/consultas', payload);
      setExito(true);
    } catch {
      setError('Error al enviar. Intenta nuevamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (exito) {
    return (
      <section id="reserva" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-azul-800 mb-3">¡Solicitud enviada!</h3>
            <p className="text-gray-600 mb-6">
              Te contactaremos a la brevedad para confirmar la disponibilidad y detalles de tu reserva.
            </p>
            <button onClick={() => setExito(false)} className="text-dorado-600 font-semibold hover:underline">
              Enviar otra solicitud
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reserva" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-dorado-100 rounded-xl flex items-center justify-center">
              <Calendar className="text-dorado-600" size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-azul-800">Solicitar Reserva</h2>
          </div>
          <p className="text-gray-600 max-w-xl mx-auto">
            Completa el formulario y te confirmaremos la disponibilidad a la brevedad.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-sm">{error}</div>
          )}
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre *</label>
              <input type="text" name="nombre" value={form.nombre} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Empresa</label>
              <input type="text" name="empresa" value={form.empresa} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Teléfono *</label>
              <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Correo Electrónico *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" required />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Fecha Ingreso *</label>
              <input type="date" name="fecha_ingreso" value={form.fecha_ingreso} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Fecha Salida *</label>
              <input type="date" name="fecha_salida" value={form.fecha_salida} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Cantidad Personas</label>
              <input type="number" name="cantidad_personas" value={form.cantidad_personas} onChange={handleChange} min={1} max={10} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Observaciones</label>
            <textarea name="observaciones" value={form.observaciones} onChange={handleChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-dorado-400 focus:border-transparent outline-none resize-none" placeholder="Indica aquí cualquier detalle adicional..." />
          </div>
          <button type="submit" disabled={enviando} className="w-full bg-dorado-600 text-white py-3.5 rounded-xl font-semibold hover:bg-dorado-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-lg shadow-lg shadow-dorado-200">
            {enviando ? 'Enviando...' : 'Solicitar Reserva'} <Send size={20} />
          </button>
        </form>
      </div>
    </section>
  );
}
