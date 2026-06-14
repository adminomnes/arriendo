import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ numero = '56912345678' }) {
  const mensaje = encodeURIComponent(
    'Hola, me interesa reservar el departamento. ¿Podrían indicarme disponibilidad?'
  );
  const href = `https://wa.me/${numero}?text=${mensaje}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-600 text-white p-4 rounded-full shadow-xl hover:bg-green-700 transition-all hover:scale-110 hover:shadow-2xl"
      title="Reservar por WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
