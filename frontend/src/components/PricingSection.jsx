import { useState, useEffect } from 'react';
import { Sun, CalendarRange, Percent, Calculator, Tag, Star } from 'lucide-react';
import api from '../api';

const formatear = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val);

export default function PricingSection() {
  const [dias, setDias] = useState(1);
  const [config, setConfig] = useState(null);

  useEffect(() => {
    api.get('/config').then(r => setConfig(r.data)).catch(() => {});
  }, []);

  const valorDiario = parseInt(config?.valor_diario) || 50000;
  const valorMensual = parseInt(config?.valor_mensual) || 900000;
  const tarifaPromo = config?.tarifa_mensual_promo ? parseInt(config.tarifa_mensual_promo) : null;
  const tarifaMensualActiva = (tarifaPromo && tarifaPromo > 0) ? tarifaPromo : valorMensual;
  const tienePromo = tarifaPromo && tarifaPromo > 0 && tarifaPromo <= 850000;

  const esMensual = dias >= 30;

  let subtotal = 0;
  let descuentoAplicado = 0;
  let aplicaDescuento = false;
  let totalFinal = 0;
  let ahorro = 0;
  let ahorroMensual = 0;

  if (esMensual) {
    totalFinal = tarifaMensualActiva;
    ahorroMensual = (valorDiario * 30) - tarifaMensualActiva;
  } else {
    subtotal = valorDiario * dias;
    aplicaDescuento = dias >= 5 && dias < 30;
    if (aplicaDescuento) {
      descuentoAplicado = Math.round(subtotal * 0.15);
    }
    totalFinal = subtotal - descuentoAplicado;
    ahorro = descuentoAplicado;
  }

  const valorDiarioDisplay = formatear(valorDiario);
  const totalFinalDisplay = formatear(totalFinal);

  return (
    <section id="tarifas" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-azul-800 mb-4">Tarifas</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Modalidades flexibles para todo tipo de estadía. Elige la que mejor se adapte a tus necesidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Daily */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-dorado-400 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-dorado-50 rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-dorado-100 rounded-xl flex items-center justify-center">
                  <Sun className="text-dorado-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-azul-800">Arriendo Diario</h3>
                  <p className="text-sm text-gray-500">Por noche</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-4xl font-bold text-azul-800">{valorDiarioDisplay}</span>
                <span className="text-gray-500 text-sm ml-2">IVA incluido</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-dorado-500 rounded-full" /> IVA incluido</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-dorado-500 rounded-full" /> 15% descuento de 5 a 29 días</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-dorado-500 rounded-full" /> Tarifa plana mensual desde 30 días</li>
              </ul>
              {aplicaDescuento && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-green-700 font-semibold mb-1">
                    <Percent size={18} /> 15% de descuento aplicado
                  </div>
                  <p className="text-sm text-green-600">
                    Ahorras <strong>{formatear(ahorro)}</strong> en esta reserva.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Monthly */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-azul-600 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-azul-50 rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-azul-100 rounded-xl flex items-center justify-center">
                  <CalendarRange className="text-azul-700" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-azul-800">Arriendo Mensual</h3>
                  <p className="text-sm text-gray-500">30 días o más</p>
                </div>
              </div>
              <div className="mb-2">
                <span className="text-4xl font-bold text-azul-800">{formatear(tarifaMensualActiva)}</span>
                <span className="text-gray-500 text-sm ml-2">mensuales</span>
              </div>
              {tienePromo && (
                <div className="flex items-center gap-1.5 text-dorado-600 text-sm font-semibold mb-3">
                  <Star size={14} fill="currentColor" /> Tarifa promocional activa
                </div>
              )}
              {ahorroMensual > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 text-green-700 font-semibold mb-1">
                    <Tag size={18} /> Ahorro mensual
                  </div>
                  <p className="text-sm text-green-600">
                    Ahorras <strong>{formatear(ahorroMensual)}</strong> vs. tarifa diaria ({formatear(valorDiario)}/día).
                  </p>
                </div>
              )}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-amber-700 font-medium">
                  Sin pago de servicios incluidos. El arrendatario debe cubrir gastos básicos (agua, luz, gas, internet).
                </p>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-azul-600 rounded-full" /> Ideal para estadías prolongadas</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-azul-600 rounded-full" /> Departamento completamente amoblado</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-azul-600 rounded-full" /> Contrato mensual</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Calculator */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-dorado-100 rounded-lg flex items-center justify-center">
                <Calculator className="text-dorado-600" size={20} />
              </div>
              <h3 className="text-xl font-bold text-azul-800">Calculadora de Precios</h3>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Número de días</label>
              <input
                type="range"
                min={1}
                max={45}
                value={dias}
                onChange={(e) => setDias(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-dorado-500"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 día</span>
                <span className="font-semibold text-azul-700">{dias >= 30 ? `${dias} días (Tarifa mensual)` : `${dias} días`}</span>
                <span>45 días</span>
              </div>
            </div>
            <div className="space-y-3 bg-gray-50 rounded-xl p-5">
              {esMensual ? (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tarifa mensual ({dias} días)</span>
                    <span className="font-medium">{formatear(tarifaMensualActiva)}</span>
                  </div>
                  {ahorroMensual > 0 && (
                    <div className="flex justify-between text-sm text-green-700">
                      <span className="flex items-center gap-1"><Tag size={14} /> Ahorro vs. tarifa diaria</span>
                      <span className="font-medium">-{formatear(ahorroMensual)}</span>
                    </div>
                  )}
                  <hr className="border-gray-200" />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-azul-800">Total mensual</span>
                    <span className="text-dorado-600">{totalFinalDisplay}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Valor diario IVA incl. ({valorDiarioDisplay} x {dias} día{dias !== 1 ? 's' : ''})</span>
                    <span className="font-medium">{formatear(subtotal)}</span>
                  </div>
                  {aplicaDescuento && (
                    <div className="flex justify-between text-sm text-green-700">
                      <span className="flex items-center gap-1"><Percent size={14} /> Descuento 15% (5 a 29 días)</span>
                      <span className="font-medium">-{formatear(descuentoAplicado)}</span>
                    </div>
                  )}
                  <hr className="border-gray-200" />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-azul-800">Total</span>
                    <span className="text-dorado-600">{totalFinalDisplay}</span>
                  </div>
                </>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">
              Todos los valores incluyen IVA. No se cargan impuestos adicionales. | Tarifa mensual aplica desde 30 días.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
