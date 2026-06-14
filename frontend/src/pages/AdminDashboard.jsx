import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import api from '../api';

const formatear = (val) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val);

import {
  LayoutDashboard, Images, Calendar, DollarSign, MessageSquare, Settings, LogOut, Home,
  Upload, Trash2, Star, Plus, X, FileText, ShieldCheck, TrendingUp, Users, CreditCard,
  CheckCircle, AlertCircle, Clock, Ban, RefreshCw, Search, UserPlus, UserCog, FileSignature,
  FolderOpen, History, Download, Send, Building, FileDown, Lock, UserCheck, ClipboardList
} from 'lucide-react';

export default function AdminDashboard() {
  const { usuario, tieneRol } = useAuth();
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const location = useLocation();

  const menuFiltrado = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', roles: ['super_admin', 'admin', 'ejecutivo'] },
    { path: '/admin/reservas', icon: FileText, label: 'Reservas', roles: ['super_admin', 'admin', 'ejecutivo'] },
    { path: '/admin/calendario', icon: Calendar, label: 'Disponibilidad', roles: ['super_admin', 'admin', 'ejecutivo'] },
    { path: '/admin/pagos', icon: DollarSign, label: 'Pagos', roles: ['super_admin', 'admin'] },
    { path: '/admin/garantias', icon: ShieldCheck, label: 'Garantías', roles: ['super_admin', 'admin'] },
    { path: '/admin/clientes', icon: Users, label: 'Clientes', roles: ['super_admin', 'admin', 'ejecutivo'] },
    { path: '/admin/cotizaciones', icon: FileSignature, label: 'Cotizaciones', roles: ['super_admin', 'admin'] },
    { path: '/admin/documentos', icon: FolderOpen, label: 'Documentos', roles: ['super_admin', 'admin'] },
    { path: '/admin/fotos', icon: Images, label: 'Fotos', roles: ['super_admin', 'admin'] },
    { path: '/admin/tarifas', icon: TrendingUp, label: 'Tarifas', roles: ['super_admin', 'admin'] },
    { path: '/admin/usuarios', icon: UserCog, label: 'Usuarios', roles: ['super_admin'] },
    { path: '/admin/consultas', icon: MessageSquare, label: 'Consultas', roles: ['super_admin', 'admin', 'ejecutivo'] },
    { path: '/admin/finanzas', icon: TrendingUp, label: 'Finanzas', roles: ['super_admin', 'admin'] },
    { path: '/admin/accesos', icon: History, label: 'Accesos', roles: ['super_admin'] },
    { path: '/admin/configuracion', icon: Settings, label: 'Configuración', roles: ['super_admin', 'admin'] },
  ].filter(m => m.roles.includes(usuario?.rol));

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Sidebar abierto={sidebarAbierto} setAbierto={setSidebarAbierto} menu={menuFiltrado} />
        <div className="lg:ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
            <div className="flex items-center justify-between px-4 h-16">
              <button className="lg:hidden p-2 text-gray-600 hover:text-gray-900" onClick={() => setSidebarAbierto(true)}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Panel de Administración</span>
                <span className="text-xs bg-azul-100 text-azul-700 px-2 py-0.5 rounded-full font-medium">{usuario?.rol?.replace('_', ' ')}</span>
              </div>
            </div>
          </header>
          <main className="p-6">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="reservas" element={<ReservasAdmin />} />
              <Route path="calendario" element={<CalendarioAdmin />} />
              <Route path="pagos" element={<PagosAdmin />} />
              <Route path="garantias" element={<GarantiasAdmin />} />
              <Route path="clientes" element={<ClientesAdmin />} />
              <Route path="cotizaciones" element={<CotizacionesAdmin />} />
              <Route path="documentos" element={<DocumentosAdmin />} />
              <Route path="usuarios" element={<UsuariosAdmin />} />
              <Route path="fotos" element={<FotosAdmin />} />
              <Route path="tarifas" element={<TarifasAdmin />} />
              <Route path="consultas" element={<ConsultasAdmin />} />
              <Route path="finanzas" element={<FinanzasAdmin />} />
              <Route path="accesos" element={<AccesosAdmin />} />
              <Route path="configuracion" element={<ConfigAdmin />} />
            </Routes>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function Sidebar({ abierto, setAbierto, menu }) {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {abierto && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setAbierto(false)} />}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-azul-900 text-white z-50 transform transition-transform lg:translate-x-0 ${abierto ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-azul-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-dorado-400 to-dorado-600 flex items-center justify-center">
              <span className="text-azul-900 font-bold">CG</span>
            </div>
            <div>
              <span className="text-dorado-400 font-bold text-xs leading-tight block">Arriendos</span>
              <span className="text-white font-bold text-xs leading-tight block">Cofré & Godoy</span>
            </div>
          </Link>
        </div>
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-80px)]">
          {menu.map((m) => {
            const activo = location.pathname === m.path;
            return (
              <Link key={m.path} to={m.path} onClick={() => setAbierto(false)} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activo ? 'bg-dorado-600 text-white' : 'text-gray-400 hover:bg-azul-800 hover:text-white'}`}>
                <m.icon size={18} /> {m.label}
              </Link>
            );
          })}
          <hr className="my-4 border-azul-800" />
          <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-azul-800 hover:text-white transition-colors">
            <Home size={18} /> Ver Sitio
          </Link>
          <button onClick={() => { logout(); navigate('/admin/login'); }} className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-red-600/20 hover:text-red-400 transition-colors w-full">
            <LogOut size={18} /> Cerrar Sesión
          </button>
        </nav>
      </aside>
    </>
  );
}

function CardResumen({ label, value, color, icon: Icono }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center mb-3`}>
        <Icono size={20} className="text-white" />
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function BarChart({ data, height = 200 }) {
  const maxVal = Math.max(...data.map(d => d.valor), 1);
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-xs text-gray-500 font-medium">{typeof d.valor === 'number' ? formatear(d.valor) : d.valor}</span>
          <div className="w-full bg-gradient-to-t from-dorado-600 to-dorado-400 rounded-t hover:from-dorado-700 transition-all" style={{ height: `${(d.valor / maxVal) * 100}%`, minHeight: d.valor > 0 ? 4 : 0 }} />
          <span className="text-xs text-gray-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    api.get('/dashboard').then(r => setData(r.data)).catch(() => {}).finally(() => setCargando(false));
  }, []);

  if (cargando) return <p className="text-gray-500">Cargando...</p>;

  const cards = [
    { label: 'Reservas Activas', value: data?.reservasActivas || 0, color: 'bg-green-500', icon: CheckCircle },
    { label: 'Reservas Pendientes', value: data?.reservasPendientes || 0, color: 'bg-amber-500', icon: Clock },
    { label: 'Consultas Pendientes', value: data?.consultasPendientes || 0, color: 'bg-blue-500', icon: MessageSquare },
    { label: 'Total Reservas', value: data?.totalReservas || 0, color: 'bg-azul-600', icon: FileText },
    { label: 'Ocupación', value: `${data?.promedioOcupacion || 0}%`, color: 'bg-purple-500', icon: TrendingUp },
    { label: 'Ingresos del Mes', value: formatear(data?.ingresosMes || 0), color: 'bg-dorado-600', icon: DollarSign },
  ];

  const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const mes = data?.ingresosPorMes?.find(m => parseInt(m.mes) === i + 1);
    return { label: meses[i], valor: mes ? parseFloat(mes.total) : 0 };
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Dashboard Ejecutivo</h3>
        <button onClick={() => { setCargando(true); api.get('/dashboard').then(r => setData(r.data)).finally(() => setCargando(false)); }} className="flex items-center gap-2 text-sm text-gray-500 hover:text-azul-700"><RefreshCw size={16} /> Actualizar</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">{cards.map((c) => <CardResumen key={c.label} {...c} />)}</div>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Ingresos Mensuales</h4>
          <BarChart data={chartData} />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Resumen Financiero</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg"><span className="text-sm text-gray-600">Total Pagado</span><span className="font-bold text-green-700">{formatear(data?.totalPagado || 0)}</span></div>
            <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg"><span className="text-sm text-gray-600">Total Pendiente</span><span className="font-bold text-amber-700">{formatear(data?.totalPendiente || 0)}</span></div>
            <div className="flex justify-between items-center p-3 bg-azul-50 rounded-lg"><span className="text-sm text-gray-600">Ingresos del Año</span><span className="font-bold text-azul-700">{formatear(data?.ingresosAnio || 0)}</span></div>
          </div>
        </div>
      </div>
      {data?.proximasReservas?.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Próximas Reservas</h4>
          <div className="space-y-3">
            {data.proximasReservas.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div><p className="font-medium text-gray-800">{r.cliente_nombre}</p><p className="text-sm text-gray-500">{new Date(r.fecha_ingreso).toLocaleDateString()} - {new Date(r.fecha_salida).toLocaleDateString()}</p></div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${r.estado === 'confirmada' ? 'bg-green-100 text-green-700' : r.estado === 'pendiente' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}>{r.estado}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== USERS ========== */
function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ email: '', password: '', nombre: '', rol: 'ejecutivo', activo: true });
  const cargar = () => api.get('/usuarios').then(r => setUsuarios(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);

  const abrirNuevo = () => { setEditando(null); setForm({ email: '', password: '', nombre: '', rol: 'ejecutivo', activo: true }); setModal(true); };
  const abrirEditar = (u) => { setEditando(u.id); setForm({ email: u.email, password: '', nombre: u.nombre, rol: u.rol, activo: u.activo }); setModal(true); };
  const guardar = async () => {
    try {
      if (editando) await api.put(`/usuarios/${editando}`, form);
      else await api.post('/usuarios', form);
      setModal(false); cargar();
    } catch (e) { alert(e.response?.data?.error || 'Error'); }
  };
  const eliminar = async (id) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try { await api.delete(`/usuarios/${id}`); cargar(); } catch { alert('Error'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Usuarios</h3>
        <button onClick={abrirNuevo} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><UserPlus size={16} /> Nuevo Usuario</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Nombre</th><th className="text-left p-3 font-medium">Email</th>
            <th className="text-center p-3 font-medium">Rol</th><th className="text-center p-3 font-medium">Estado</th>
            <th className="text-center p-3 font-medium">Último Acceso</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {usuarios.map(u => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{u.nombre}</td>
                <td className="p-3 text-gray-600">{u.email}</td>
                <td className="p-3 text-center"><span className="text-xs px-2 py-0.5 rounded-full font-medium bg-azul-100 text-azul-700">{u.rol.replace('_', ' ')}</span></td>
                <td className="p-3 text-center">{u.activo ? <span className="text-green-600 font-medium">Activo</span> : <span className="text-red-600 font-medium">Inactivo</span>}</td>
                <td className="p-3 text-center text-gray-500">{u.ultimo_acceso ? new Date(u.ultimo_acceso).toLocaleString() : '-'}</td>
                <td className="p-3 text-center">
                  <button onClick={() => abrirEditar(u)} className="text-blue-600 hover:text-blue-800 mr-2"><UserCog size={16} /></button>
                  <button onClick={() => eliminar(u.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">{editando ? 'Editar' : 'Nuevo'} Usuario</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Nombre</label><input type="text" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">{editando ? 'Nueva Contraseña (dejar vacío para mantener)' : 'Contraseña'}</label><input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Rol</label>
                <select value={form.rol} onChange={e => setForm({...form, rol: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="super_admin">Super Administrador</option><option value="admin">Administrador</option><option value="ejecutivo">Ejecutivo de Reservas</option>
                </select>
              </div>
              {editando && <div><label className="flex items-center gap-2"><input type="checkbox" checked={form.activo} onChange={e => setForm({...form, activo: e.target.checked})} className="w-4 h-4 accent-azul-700" /> Usuario activo</label></div>}
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">{editando ? 'Actualizar' : 'Crear'} Usuario</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== CLIENTS ========== */
function ClientesAdmin() {
  const [clientes, setClientes] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [buscador, setBuscador] = useState('');
  const [form, setForm] = useState({ nombre: '', rut: '', pasaporte: '', empresa: '', email: '', telefono: '', direccion: '', ciudad: '', notas: '' });
  const cargar = () => api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);

  const abrirNuevo = () => { setEditando(null); setForm({ nombre: '', rut: '', pasaporte: '', empresa: '', email: '', telefono: '', direccion: '', ciudad: '', notas: '' }); setModal(true); };
  const abrirEditar = (c) => { setEditando(c.id); setForm({ nombre: c.nombre, rut: c.rut || '', pasaporte: c.pasaporte || '', empresa: c.empresa || '', email: c.email, telefono: c.telefono, direccion: c.direccion || '', ciudad: c.ciudad || '', notas: c.notas || '' }); setModal(true); };
  const guardar = async () => {
    try {
      if (editando) await api.put(`/clientes/${editando}`, form); else await api.post('/clientes', form);
      setModal(false); cargar();
    } catch { alert('Error'); }
  };
  const eliminar = async (id) => { if (!confirm('¿Eliminar este cliente?')) return; try { await api.delete(`/clientes/${id}`); cargar(); } catch { alert('Error'); } };
  const filtrados = clientes.filter(c => !buscador || c.nombre.toLowerCase().includes(buscador.toLowerCase()) || c.email.toLowerCase().includes(buscador.toLowerCase()) || c.rut?.includes(buscador));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Clientes</h3>
        <div className="flex gap-3 items-center">
          <div className="relative"><Search className="absolute left-3 top-2.5 text-gray-400" size={16} /><input type="text" placeholder="Buscar cliente..." value={buscador} onChange={e => setBuscador(e.target.value)} className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64" /></div>
          <button onClick={abrirNuevo} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><UserPlus size={16} /> Nuevo Cliente</button>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Nombre</th><th className="text-left p-3 font-medium">RUT/Pasaporte</th>
            <th className="text-left p-3 font-medium">Empresa</th><th className="text-left p-3 font-medium">Contacto</th>
            <th className="text-center p-3 font-medium">Reservas</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {filtrados.map(c => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{c.nombre}</td>
                <td className="p-3 text-gray-600">{c.rut || c.pasaporte || '-'}</td>
                <td className="p-3 text-gray-600">{c.empresa || '-'}</td>
                <td className="p-3 text-gray-600">{c.email}<br /><span className="text-xs">{c.telefono}</span></td>
                <td className="p-3 text-center font-medium">{c.total_reservas || 0}</td>
                <td className="p-3 text-center">
                  <button onClick={() => abrirEditar(c)} className="text-blue-600 hover:text-blue-800 mr-2"><UserCog size={16} /></button>
                  <button onClick={() => eliminar(c.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtrados.length === 0 && <p className="text-center text-gray-500 py-8">No se encontraron clientes</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">{editando ? 'Editar' : 'Nuevo'} Cliente</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Nombre *</label><input type="text" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">RUT</label><input type="text" value={form.rut} onChange={e => setForm({...form, rut: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Pasaporte</label><input type="text" value={form.pasaporte} onChange={e => setForm({...form, pasaporte: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Empresa</label><input type="text" value={form.empresa} onChange={e => setForm({...form, empresa: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Email *</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Teléfono *</label><input type="text" value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Dirección</label><input type="text" value={form.direccion} onChange={e => setForm({...form, direccion: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Ciudad</label><input type="text" value={form.ciudad} onChange={e => setForm({...form, ciudad: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Notas</label><textarea value={form.notas} onChange={e => setForm({...form, notas: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} /></div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">{editando ? 'Actualizar' : 'Crear'} Cliente</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== QUOTES ========== */
function CotizacionesAdmin() {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ cliente_id: '', reserva_id: '', monto_neto: '50000', iva: '9500', monto_total: '59500', fecha_expiracion: '' });
  const cargar = () => { api.get('/cotizaciones').then(r => setCotizaciones(r.data)).catch(() => {}); api.get('/clientes').then(r => setClientes(r.data)).catch(() => {}); api.get('/reservas').then(r => setReservas(r.data)).catch(() => {}); };
  useEffect(() => { cargar(); }, []);

  const guardar = async () => {
    try {
      const neto = parseFloat(form.monto_neto);
      const ivaVal = Math.round(neto * 0.19);
      const total = neto + ivaVal;
      await api.post('/cotizaciones', { ...form, iva: ivaVal, monto_total: total });
      setModal(false); cargar();
    } catch { alert('Error'); }
  };

  const descargarPDF = async (id) => {
    try {
      const res = await api.get(`/cotizaciones/${id}/pdf`, { responseType: 'blob' });
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a'); a.href = url; a.download = `cotizacion_${id}.pdf`; a.click();
    } catch { alert('Error al descargar PDF'); }
  };

  const cambiarEstado = async (id, estado) => {
    try { await api.put(`/cotizaciones/${id}`, { estado }); cargar(); } catch { alert('Error'); }
  };

  useEffect(() => {
    const neto = parseFloat(form.monto_neto) || 0;
    const ivaVal = Math.round(neto * 0.19);
    setForm(f => ({ ...f, iva: ivaVal.toString(), monto_total: (neto + ivaVal).toString() }));
  }, [form.monto_neto]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Cotizaciones</h3>
        <button onClick={() => { setForm({ cliente_id: '', reserva_id: '', monto_neto: '50000', iva: '9500', monto_total: '59500', fecha_expiracion: '' }); setModal(true); }} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><FileSignature size={16} /> Nueva Cotización</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">N°</th><th className="text-left p-3 font-medium">Cliente</th>
            <th className="text-right p-3 font-medium">Monto</th><th className="text-center p-3 font-medium">Estado</th>
            <th className="text-center p-3 font-medium">Fecha</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {cotizaciones.map(c => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{c.numero}</td>
                <td className="p-3 text-gray-600">{c.cliente_nombre || 'Cliente #'+c.cliente_id}</td>
                <td className="p-3 text-right font-medium">{formatear(c.monto_total)}</td>
                <td className="p-3 text-center"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.estado === 'emitida' ? 'bg-amber-100 text-amber-700' : c.estado === 'enviada' ? 'bg-blue-100 text-blue-700' : c.estado === 'aceptada' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{c.estado}</span></td>
                <td className="p-3 text-center text-gray-500">{new Date(c.fecha_emision).toLocaleDateString()}</td>
                <td className="p-3 text-center">
                  <button onClick={() => descargarPDF(c.id)} className="text-dorado-600 hover:text-dorado-800 mr-2" title="Descargar PDF"><FileDown size={16} /></button>
                  {c.estado === 'emitida' && <button onClick={() => cambiarEstado(c.id, 'enviada')} className="text-blue-600 hover:text-blue-800 mr-2" title="Marcar enviada"><Send size={16} /></button>}
                  {c.estado === 'enviada' && <button onClick={() => cambiarEstado(c.id, 'aceptada')} className="text-green-600 hover:text-green-800" title="Marcar aceptada"><CheckCircle size={16} /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {cotizaciones.length === 0 && <p className="text-center text-gray-500 py-8">No hay cotizaciones</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">Nueva Cotización</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Cliente</label>
                <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="">Seleccionar cliente</option>
                  {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre} - {c.empresa || c.email}</option>)}
                </select>
              </div>
              <div><label className="block text-sm font-medium mb-1">Reserva (opcional)</label>
                <select value={form.reserva_id} onChange={e => setForm({...form, reserva_id: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="">Sin reserva</option>
                  {reservas.map(r => <option key={r.id} value={r.id}>#{r.id} - {r.cliente_nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Monto Neto</label><input type="number" value={form.monto_neto} onChange={e => setForm({...form, monto_neto: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">IVA</label><input type="number" value={form.iva} readOnly className="w-full border rounded-lg p-2.5 text-sm bg-gray-50" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Total</label><input type="number" value={form.monto_total} readOnly className="w-full border rounded-lg p-2.5 text-sm bg-gray-50" /></div>
                <div><label className="block text-sm font-medium mb-1">Válida hasta</label><input type="date" value={form.fecha_expiracion} onChange={e => setForm({...form, fecha_expiracion: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">Generar Cotización</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== DOCUMENTS ========== */
function DocumentosAdmin() {
  const [documentos, setDocumentos] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ reserva_id: '', cliente_id: '', tipo: 'contrato', nombre: '', notas: '', archivo: null });
  const cargar = () => api.get('/documentos').then(r => setDocumentos(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);

  const guardar = async () => {
    try {
      const fd = new FormData();
      fd.append('reserva_id', form.reserva_id);
      fd.append('tipo', form.tipo);
      fd.append('nombre', form.nombre);
      fd.append('notas', form.notas);
      if (form.archivo) fd.append('archivo', form.archivo);
      await api.post('/documentos', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setModal(false); cargar();
    } catch { alert('Error'); }
  };

  const eliminar = async (id) => { if (!confirm('¿Eliminar documento?')) return; try { await api.delete(`/documentos/${id}`); cargar(); } catch { alert('Error'); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión Documental</h3>
        <button onClick={() => { setForm({ reserva_id: '', cliente_id: '', tipo: 'contrato', nombre: '', notas: '', archivo: null }); setModal(true); }} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><Upload size={16} /> Subir Documento</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Nombre</th><th className="text-center p-3 font-medium">Tipo</th>
            <th className="text-left p-3 font-medium">Archivo</th><th className="text-center p-3 font-medium">Fecha</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {documentos.map(d => (
              <tr key={d.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{d.nombre}</td>
                <td className="p-3 text-center"><span className="text-xs px-2 py-0.5 rounded-full bg-azul-100 text-azul-700 font-medium">{d.tipo}</span></td>
                <td className="p-3 text-gray-600">{d.archivo_url ? <a href={d.archivo_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1"><FileDown size={14} /> Ver</a> : '-'}</td>
                <td className="p-3 text-center text-gray-500">{new Date(d.created_at).toLocaleDateString()}</td>
                <td className="p-3 text-center"><button onClick={() => eliminar(d.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {documentos.length === 0 && <p className="text-center text-gray-500 py-8">No hay documentos subidos</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">Subir Documento</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Tipo</label>
                <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="contrato">Contrato</option><option value="cotizacion">Cotización</option><option value="factura">Factura</option><option value="comprobante">Comprobante</option><option value="foto">Fotografía</option><option value="otro">Otro</option>
                </select>
              </div>
              <div><label className="block text-sm font-medium mb-1">Nombre *</label><input type="text" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Archivo (PDF, DOC, JPG, PNG)</label><input type="file" onChange={e => setForm({...form, archivo: e.target.files[0]})} className="w-full text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Notas</label><textarea value={form.notas} onChange={e => setForm({...form, notas: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} /></div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">Subir Documento</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== ACCESS LOG ========== */
function AccesosAdmin() {
  const [accesos, setAccesos] = useState([]);
  useEffect(() => { api.get('/auth/accesos').then(r => setAccesos(r.data)).catch(() => {}); }, []);
  return (
    <div>
      <h3 className="text-2xl font-bold text-azul-800 mb-6">Registro de Accesos</h3>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Usuario</th><th className="text-left p-3 font-medium">Email</th>
            <th className="text-center p-3 font-medium">Acción</th><th className="text-center p-3 font-medium">IP</th><th className="text-center p-3 font-medium">Fecha</th>
          </tr></thead>
          <tbody className="divide-y">
            {accesos.map(a => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{a.nombre || '-'}</td>
                <td className="p-3 text-gray-600">{a.email}</td>
                <td className="p-3 text-center"><span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">{a.accion}</span></td>
                <td className="p-3 text-center text-gray-500">{a.ip || '-'}</td>
                <td className="p-3 text-center text-gray-500">{new Date(a.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ========== RESERVAS (enhanced) ========== */
function ReservasAdmin() {
  const [reservas, setReservas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [filtro, setFiltro] = useState('todas');
  const [form, setForm] = useState({
    cliente_nombre: '', cliente_empresa: '', cliente_telefono: '', cliente_email: '',
    fecha_ingreso: '', fecha_salida: '', cantidad_personas: 1, monto_total: '', notas: '',
    tipo_arriendo: 'diario', pago_reserva_50: '', saldo_pendiente: '', pago_garantia: '',
    check_in: '', check_out: ''
  });

  const cargar = () => { api.get('/reservas').then(r => setReservas(r.data)).catch(() => {}); api.get('/clientes').then(r => setClientes(r.data)).catch(() => {}); };
  useEffect(() => { cargar(); }, []);

  const abrirNueva = () => { setEditando(null); setForm({ cliente_nombre: '', cliente_empresa: '', cliente_telefono: '', cliente_email: '', fecha_ingreso: '', fecha_salida: '', cantidad_personas: 1, monto_total: '', notas: '', tipo_arriendo: 'diario', pago_reserva_50: '', saldo_pendiente: '', pago_garantia: '', check_in: '', check_out: '' }); setModal(true); };
  const abrirEditar = (r) => {
    setEditando(r.id);
    setForm({
      cliente_nombre: r.cliente_nombre, cliente_empresa: r.cliente_empresa || '', cliente_telefono: r.cliente_telefono, cliente_email: r.cliente_email,
      fecha_ingreso: r.fecha_ingreso?.slice(0,10) || '', fecha_salida: r.fecha_salida?.slice(0,10) || '',
      cantidad_personas: r.cantidad_personas || 1, monto_total: r.monto_total || '', notas: r.notas || '',
      tipo_arriendo: r.tipo_arriendo || 'diario', pago_reserva_50: r.pago_reserva_50 || '',
      saldo_pendiente: r.saldo_pendiente || '', pago_garantia: r.pago_garantia || '',
      check_in: r.check_in ? r.check_in.slice(0,16) : '', check_out: r.check_out ? r.check_out.slice(0,16) : ''
    });
    setModal(true);
  };

  const guardar = async () => {
    try {
      if (editando) await api.put(`/reservas/${editando}`, { ...form, estado: reservas.find(r => r.id === editando)?.estado || 'pendiente' });
      else await api.post('/reservas', { ...form, estado: 'pendiente' });
      setModal(false); cargar();
    } catch { alert('Error al guardar'); }
  };

  const cambiarEstado = async (id, estado) => { try { await api.put(`/reservas/${id}/estado`, { estado }); cargar(); } catch { alert('Error'); } };
  const eliminar = async (id) => { if (!confirm('¿Eliminar esta reserva?')) return; try { await api.delete(`/reservas/${id}`); cargar(); } catch { alert('Error'); } };

  const filtradas = filtro === 'todas' ? reservas : reservas.filter(r => r.estado === filtro);
  const estilos = { pendiente: 'bg-amber-100 text-amber-700', confirmada: 'bg-green-100 text-green-700', cancelada: 'bg-red-100 text-red-700' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Reservas</h3>
        <div className="flex gap-2 flex-wrap items-center">
          {['todas', 'pendiente', 'confirmada', 'cancelada'].map(f => (
            <button key={f} onClick={() => setFiltro(f)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${filtro === f ? 'bg-azul-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{f === 'todas' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}</button>
          ))}
          <button onClick={abrirNueva} className="bg-dorado-600 text-white px-4 py-2 rounded-lg hover:bg-dorado-700 flex items-center gap-2 text-sm ml-2"><Plus size={16} /> Nueva</button>
        </div>
      </div>
      <div className="space-y-3">
        {filtradas.map(r => (
          <div key={r.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold text-gray-800">{r.cliente_nombre}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estilos[r.estado] || ''}`}>{r.estado}</span>
                  {r.check_in && <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Check-in: {new Date(r.check_in).toLocaleDateString()}</span>}
                  {r.check_out && <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">Check-out: {new Date(r.check_out).toLocaleDateString()}</span>}
                </div>
                <div className="text-sm text-gray-500 space-y-0.5">
                  <p>{r.cliente_email} | {r.cliente_telefono} {r.cliente_empresa && `| ${r.cliente_empresa}`}</p>
                  <p>{new Date(r.fecha_ingreso).toLocaleDateString()} - {new Date(r.fecha_salida).toLocaleDateString()} | {r.cantidad_personas} pers.</p>
                  {r.monto_total && <p className="font-medium text-azul-700">Total: {formatear(r.monto_total)}</p>}
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {r.estado === 'pendiente' && <><button onClick={() => cambiarEstado(r.id, 'confirmada')} className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full hover:bg-green-200 font-medium"><CheckCircle size={14} className="inline mr-1" />Confirmar</button><button onClick={() => cambiarEstado(r.id, 'cancelada')} className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-full hover:bg-red-200 font-medium"><Ban size={14} className="inline mr-1" />Cancelar</button></>}
                {r.estado === 'confirmada' && <><button onClick={() => cambiarEstado(r.id, 'cancelada')} className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-full hover:bg-red-200 font-medium"><Ban size={14} className="inline mr-1" />Cancelar</button></>}
                {r.estado === 'cancelada' && <button onClick={() => cambiarEstado(r.id, 'pendiente')} className="text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full hover:bg-amber-200 font-medium">Reabrir</button>}
                <button onClick={() => abrirEditar(r)} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-200 font-medium">Editar</button>
                <button onClick={() => eliminar(r.id)} className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-full hover:bg-red-200 font-medium">Eliminar</button>
              </div>
            </div>
          </div>
        ))}
        {filtradas.length === 0 && <p className="text-center text-gray-500 py-8">No hay reservas</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">{editando ? 'Editar' : 'Nueva'} Reserva</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Nombre *</label><input type="text" value={form.cliente_nombre} onChange={e => setForm({...form, cliente_nombre: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Empresa</label><input type="text" value={form.cliente_empresa} onChange={e => setForm({...form, cliente_empresa: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Teléfono *</label><input type="text" value={form.cliente_telefono} onChange={e => setForm({...form, cliente_telefono: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Email *</label><input type="email" value={form.cliente_email} onChange={e => setForm({...form, cliente_email: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div><label className="block text-sm font-medium mb-1">Fecha Ingreso *</label><input type="date" value={form.fecha_ingreso} onChange={e => setForm({...form, fecha_ingreso: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Fecha Salida *</label><input type="date" value={form.fecha_salida} onChange={e => setForm({...form, fecha_salida: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Tipo</label>
                  <select value={form.tipo_arriendo} onChange={e => setForm({...form, tipo_arriendo: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                    <option value="diario">Diario</option><option value="semanal">Semanal</option><option value="mensual">Mensual</option>
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-4 gap-3">
                <div><label className="block text-sm font-medium mb-1">Personas</label><input type="number" value={form.cantidad_personas} onChange={e => setForm({...form, cantidad_personas: parseInt(e.target.value) || 1})} min={1} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Monto Total</label><input type="number" value={form.monto_total} onChange={e => setForm({...form, monto_total: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Reserva 50%</label><input type="number" value={form.pago_reserva_50} onChange={e => setForm({...form, pago_reserva_50: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Saldo Pend.</label><input type="number" value={form.saldo_pendiente} onChange={e => setForm({...form, saldo_pendiente: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              {editando && <div className="grid md:grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Check-in</label><input type="datetime-local" value={form.check_in} onChange={e => setForm({...form, check_in: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Check-out</label><input type="datetime-local" value={form.check_out} onChange={e => setForm({...form, check_out: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>}
              <div><label className="block text-sm font-medium mb-1">Notas</label><textarea value={form.notas} onChange={e => setForm({...form, notas: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} /></div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">{editando ? 'Actualizar' : 'Crear'} Reserva</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== CALENDARIO ========== */
function CalendarioAdmin() {
  const [eventos, setEventos] = useState([]);
  const [form, setForm] = useState({ fecha_inicio: '', fecha_fin: '', estado: 'reservado', cliente_nombre: '', cliente_email: '', cliente_telefono: '', notas: '' });
  const [editando, setEditando] = useState(null);
  const [modal, setModal] = useState(false);
  const cargar = () => api.get('/calendario').then(r => setEventos(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);
  const abrirNuevo = (estado) => { setEditando(null); setForm({ fecha_inicio: '', fecha_fin: '', estado, cliente_nombre: '', cliente_email: '', cliente_telefono: '', notas: '' }); setModal(true); };
  const abrirEditar = (e) => { setEditando(e.id); setForm({ fecha_inicio: e.fecha_inicio?.slice(0,10) || '', fecha_fin: e.fecha_fin?.slice(0,10) || '', estado: e.estado, cliente_nombre: e.cliente_nombre || '', cliente_email: e.cliente_email || '', cliente_telefono: e.cliente_telefono || '', notas: e.notas || '' }); setModal(true); };
  const guardar = async () => { try { if (editando) await api.put(`/calendario/${editando}`, form); else await api.post('/calendario', form); setModal(false); cargar(); } catch { alert('Error'); } };
  const eliminar = async (id) => { if (!confirm('¿Eliminar este evento?')) return; try { await api.delete(`/calendario/${id}`); cargar(); } catch { alert('Error'); } };
  const colores = { reservado: 'border-l-red-500 bg-red-50', bloqueado: 'border-l-gray-500 bg-gray-50', disponible: 'border-l-green-500 bg-green-50', pendiente: 'border-l-amber-500 bg-amber-50', mantenimiento: 'border-l-purple-500 bg-purple-50' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Disponibilidad</h3>
        <div className="flex gap-2">
          <button onClick={() => abrirNuevo('reservado')} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><Plus size={16} /> Reservar</button>
          <button onClick={() => abrirNuevo('bloqueado')} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center gap-2 text-sm"><Plus size={16} /> Bloquear</button>
          <button onClick={() => abrirNuevo('mantenimiento')} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 text-sm"><Plus size={16} /> Mantención</button>
        </div>
      </div>
      <div className="flex gap-4 mb-4 text-sm flex-wrap">
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-100 border border-green-300 rounded" /> Disponible</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-100 border border-red-300 rounded" /> Reservado</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-100 border border-amber-300 rounded" /> Pendiente</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-100 border border-gray-300 rounded" /> Bloqueado</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-100 border border-purple-300 rounded" /> Mantención</span>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y">
          {eventos.map(e => (
            <div key={e.id} className={`p-4 border-l-4 ${colores[e.estado] || ''} flex items-center justify-between cursor-pointer hover:bg-gray-50`} onClick={() => abrirEditar(e)}>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${e.estado === 'reservado' ? 'bg-red-100 text-red-700' : e.estado === 'pendiente' ? 'bg-amber-100 text-amber-700' : e.estado === 'mantenimiento' ? 'bg-purple-100 text-purple-700' : e.estado === 'bloqueado' ? 'bg-gray-200 text-gray-600' : 'bg-green-100 text-green-700'}`}>{e.estado}</span>
                  {e.cliente_nombre && <span className="font-medium text-gray-800">{e.cliente_nombre}</span>}
                </div>
                <p className="text-sm text-gray-500 mt-1">{new Date(e.fecha_inicio).toLocaleDateString()} - {new Date(e.fecha_fin).toLocaleDateString()}</p>
              </div>
              <button onClick={(ev) => { ev.stopPropagation(); eliminar(e.id); }} className="p-2 text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
            </div>
          ))}
          {eventos.length === 0 && <p className="text-center text-gray-500 py-8">Sin eventos</p>}
        </div>
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">{editando ? 'Editar' : 'Nuevo'} Evento</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3"><div><label className="block text-sm font-medium mb-1">Inicio</label><input type="date" value={form.fecha_inicio} onChange={e => setForm({...form, fecha_inicio: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div><div><label className="block text-sm font-medium mb-1">Fin</label><input type="date" value={form.fecha_fin} onChange={e => setForm({...form, fecha_fin: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div></div>
              <div><label className="block text-sm font-medium mb-1">Estado</label>
                <select value={form.estado} onChange={e => setForm({...form, estado: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="disponible">Disponible</option><option value="reservado">Reservado</option><option value="pendiente">Pendiente</option><option value="bloqueado">Bloqueado</option><option value="mantenimiento">Mantención</option>
                </select>
              </div>
              {form.estado !== 'disponible' && form.estado !== 'mantenimiento' && (
                <><div><input type="text" placeholder="Nombre cliente" value={form.cliente_nombre} onChange={e => setForm({...form, cliente_nombre: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div className="grid grid-cols-2 gap-3"><div><input type="email" placeholder="Email" value={form.cliente_email} onChange={e => setForm({...form, cliente_email: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div><div><input type="text" placeholder="Teléfono" value={form.cliente_telefono} onChange={e => setForm({...form, cliente_telefono: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div></div></>
              )}
              <textarea placeholder="Notas" value={form.notas} onChange={e => setForm({...form, notas: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} />
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== PAGOS ========== */
function PagosAdmin() {
  const [pagos, setPagos] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ reserva_id: '', monto: '', tipo: 'reserva_50', estado: 'pendiente', fecha_pago: new Date().toISOString().slice(0,10), observaciones: '' });
  const cargar = () => { api.get('/pagos').then(r => setPagos(r.data)).catch(() => {}); api.get('/reservas').then(r => setReservas(r.data)).catch(() => {}); };
  useEffect(() => { cargar(); }, []);
  const guardar = async () => { try { await api.post('/pagos', form); setModal(false); cargar(); } catch { alert('Error'); } };
  const eliminar = async (id) => { if (!confirm('¿Eliminar este pago?')) return; try { await api.delete(`/pagos/${id}`); cargar(); } catch { alert('Error'); } };
  const estilosE = { pendiente: 'bg-amber-100 text-amber-700', pagado: 'bg-green-100 text-green-700', parcial: 'bg-blue-100 text-blue-700', devuelto: 'bg-gray-100 text-gray-700' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Pagos</h3>
        <button onClick={() => setModal(true)} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><Plus size={16} /> Nuevo Pago</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Cliente</th><th className="text-left p-3 font-medium">Tipo</th>
            <th className="text-right p-3 font-medium">Monto</th><th className="text-center p-3 font-medium">Estado</th>
            <th className="text-center p-3 font-medium">Fecha</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {pagos.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{p.cliente_nombre || `Reserva #${p.reserva_id}`}</td>
                <td className="p-3 text-gray-600">{p.tipo}</td>
                <td className="p-3 text-right font-medium">{formatear(p.monto)}</td>
                <td className="p-3 text-center"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estilosE[p.estado] || ''}`}>{p.estado}</span></td>
                <td className="p-3 text-center text-gray-500">{p.fecha_pago ? new Date(p.fecha_pago).toLocaleDateString() : '-'}</td>
                <td className="p-3 text-center"><button onClick={() => eliminar(p.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {pagos.length === 0 && <p className="text-center text-gray-500 py-8">No hay pagos</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">Nuevo Pago</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Reserva</label>
                <select value={form.reserva_id} onChange={e => setForm({...form, reserva_id: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="">Seleccionar</option>{reservas.map(r => <option key={r.id} value={r.id}>#{r.id} - {r.cliente_nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Monto</label><input type="number" value={form.monto} onChange={e => setForm({...form, monto: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Tipo</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                    <option value="reserva_50">Reserva (50%)</option><option value="saldo">Saldo</option><option value="garantia">Garantía</option><option value="completo">Completo</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Estado</label>
                  <select value={form.estado} onChange={e => setForm({...form, estado: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                    <option value="pendiente">Pendiente</option><option value="pagado">Pagado</option><option value="parcial">Parcial</option><option value="devuelto">Devuelto</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Fecha</label><input type="date" value={form.fecha_pago} onChange={e => setForm({...form, fecha_pago: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              </div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">Guardar Pago</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== GARANTIAS ========== */
function GarantiasAdmin() {
  const [garantias, setGarantias] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ reserva_id: '', monto: '200000', estado: 'pendiente', fecha_devolucion: '', observaciones: '' });
  const cargar = () => { api.get('/garantias').then(r => setGarantias(r.data)).catch(() => {}); api.get('/reservas').then(r => setReservas(r.data)).catch(() => {}); };
  useEffect(() => { cargar(); }, []);
  const guardar = async () => { try { await api.post('/garantias', form); setModal(false); cargar(); } catch { alert('Error'); } };
  const eliminar = async (id) => { if (!confirm('¿Eliminar garantía?')) return; try { await api.delete(`/garantias/${id}`); cargar(); } catch { alert('Error'); } };
  const estilos = { pendiente: 'bg-amber-100 text-amber-700', devuelta: 'bg-green-100 text-green-700', retenida_parcial: 'bg-blue-100 text-blue-700', retenida_total: 'bg-red-100 text-red-700' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Garantías</h3>
        <button onClick={() => setModal(true)} className="bg-azul-700 text-white px-4 py-2 rounded-lg hover:bg-azul-800 flex items-center gap-2 text-sm"><Plus size={16} /> Nueva Garantía</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600"><tr>
            <th className="text-left p-3 font-medium">Cliente</th><th className="text-right p-3 font-medium">Monto</th>
            <th className="text-center p-3 font-medium">Estado</th><th className="text-center p-3 font-medium">Devuelta</th><th className="text-center p-3 font-medium">Acciones</th>
          </tr></thead>
          <tbody className="divide-y">
            {garantias.map(g => (
              <tr key={g.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{g.cliente_nombre || `#${g.reserva_id}`}</td>
                <td className="p-3 text-right font-medium">{formatear(g.monto)}</td>
                <td className="p-3 text-center"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estilos[g.estado] || ''}`}>{g.estado.replace('_', ' ')}</span></td>
                <td className="p-3 text-center text-gray-500">{g.fecha_devolucion ? new Date(g.fecha_devolucion).toLocaleDateString() : '-'}</td>
                <td className="p-3 text-center"><button onClick={() => eliminar(g.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {garantias.length === 0 && <p className="text-center text-gray-500 py-8">No hay garantías</p>}
      </div>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-lg text-azul-800">Nueva Garantía</h4><button onClick={() => setModal(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Reserva</label>
                <select value={form.reserva_id} onChange={e => setForm({...form, reserva_id: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="">Seleccionar</option>{reservas.map(r => <option key={r.id} value={r.id}>#{r.id} - {r.cliente_nombre}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium mb-1">Monto (ej: $200.000)</label><input type="number" value={form.monto} onChange={e => setForm({...form, monto: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Estado</label>
                  <select value={form.estado} onChange={e => setForm({...form, estado: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm">
                    <option value="pendiente">Pendiente</option><option value="devuelta">Devuelta</option>
                    <option value="retenida_parcial">Retenida Parcial</option><option value="retenida_total">Retenida Total</option>
                  </select>
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Fecha Devolución</label><input type="date" value={form.fecha_devolucion} onChange={e => setForm({...form, fecha_devolucion: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Observaciones</label><textarea value={form.observaciones} onChange={e => setForm({...form, observaciones: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} /></div>
              <button onClick={guardar} className="w-full bg-azul-700 text-white py-2.5 rounded-lg font-semibold hover:bg-azul-800">Guardar Garantía</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== FOTOS ========== */
function FotosAdmin() {
  const [fotos, setFotos] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const cargar = () => api.get('/fotos').then(r => setFotos(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);
  const subir = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setSubiendo(true);
    const fd = new FormData(); fd.append('imagen', file);
    try { await api.post('/fotos', fd, { headers: { 'Content-Type': 'multipart/form-data' } }); cargar(); } catch { alert('Error'); }
    setSubiendo(false);
  };
  const eliminar = async (id) => { if (!confirm('¿Eliminar foto?')) return; try { await api.delete(`/fotos/${id}`); cargar(); } catch { alert('Error'); } };
  const principal = async (id) => { try { await api.put(`/fotos/${id}/principal`); cargar(); } catch { alert('Error'); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Gestión de Fotos</h3>
        <label className="bg-azul-700 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-azul-800 flex items-center gap-2 text-sm">
          <Upload size={16} /> {subiendo ? 'Subiendo...' : 'Subir Foto'}
          <input type="file" accept="image/*" className="hidden" onChange={subir} disabled={subiendo} />
        </label>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {fotos.map(f => (
          <div key={f.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group relative">
            <img src={f.url} alt="" className="w-full aspect-[4/3] object-cover" />
            <div className="p-3 flex items-center gap-2">
              <button onClick={() => principal(f.id)} className={`p-1.5 rounded ${f.es_principal ? 'bg-dorado-100 text-dorado-700' : 'bg-gray-100 text-gray-500 hover:bg-dorado-50'}`} title="Principal"><Star size={14} /></button>
              <button onClick={() => eliminar(f.id)} className="p-1.5 rounded bg-red-100 text-red-600 hover:bg-red-200" title="Eliminar"><Trash2 size={14} /></button>
              {f.es_principal && <span className="text-xs bg-dorado-100 text-dorado-700 px-2 py-0.5 rounded-full font-medium">Principal</span>}
            </div>
          </div>
        ))}
        {fotos.length === 0 && <p className="text-gray-500 col-span-full text-center py-12">No hay fotos</p>}
      </div>
    </div>
  );
}

/* ========== TARIFAS ========== */
function TarifasAdmin() {
  const [tarifas, setTarifas] = useState([]);
  useEffect(() => { api.get('/tarifas').then(r => setTarifas(r.data)).catch(() => {}); }, []);
  const actualizar = async (tipo, campo, valor) => {
    try { const t = tarifas.find(x => x.tipo === tipo); const data = { ...t, [campo]: campo === 'activo' ? valor : parseFloat(valor) }; await api.put(`/tarifas/${tipo}`, data); setTarifas(tarifas.map(x => x.tipo === tipo ? { ...x, [campo]: data[campo] } : x)); } catch { alert('Error'); }
  };
  const labels = { diario: 'Diario (por noche)', semanal: 'Semanal', mensual: 'Mensual' };

  return (
    <div>
      <h3 className="text-2xl font-bold text-azul-800 mb-6">Gestión de Tarifas</h3>
      <div className="space-y-4">
        {tarifas.map(t => (
          <div key={t.tipo} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h4 className="font-semibold text-lg text-azul-800 mb-4">{labels[t.tipo]}</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div><label className="block text-sm text-gray-600 mb-1">Valor ($)</label><input type="number" value={t.valor} onChange={e => actualizar(t.tipo, 'valor', e.target.value)} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm text-gray-600 mb-1">Descuento (%)</label><input type="number" value={t.descuento} onChange={e => actualizar(t.tipo, 'descuento', e.target.value)} className="w-full border rounded-lg p-2.5 text-sm" /></div>
              <div><label className="block text-sm text-gray-600 mb-1">Activo</label><label className="flex items-center gap-2 mt-2"><input type="checkbox" checked={t.activo} onChange={e => actualizar(t.tipo, 'activo', e.target.checked)} className="w-5 h-5 accent-azul-700" /> {t.activo ? 'Visible' : 'Oculto'}</label></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========== CONSULTAS ========== */
function ConsultasAdmin() {
  const [consultas, setConsultas] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  useEffect(() => { api.get('/consultas').then(r => setConsultas(r.data)).catch(() => {}); }, []);
  const cambiarEstado = async (id, estado) => { try { await api.put(`/consultas/${id}/estado`, { estado }); setConsultas(consultas.map(c => c.id === id ? { ...c, estado } : c)); } catch { alert('Error'); } };
  const eliminar = async (id) => { if (!confirm('¿Eliminar consulta?')) return; try { await api.delete(`/consultas/${id}`); setConsultas(consultas.filter(c => c.id !== id)); } catch { alert('Error'); } };
  const filtradas = filtro === 'todas' ? consultas : consultas.filter(c => c.estado === filtro);
  const coloresE = { pendiente: 'bg-amber-100 text-amber-700', contactado: 'bg-blue-100 text-blue-700', cerrado: 'bg-green-100 text-green-700' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-azul-800">Consultas</h3>
        <div className="flex gap-2">{['todas', 'pendiente', 'contactado', 'cerrado'].map(f => (
          <button key={f} onClick={() => setFiltro(f)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${filtro === f ? 'bg-azul-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{f === 'todas' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}</div>
      </div>
      <div className="space-y-3">
        {filtradas.map(c => (
          <div key={c.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1"><span className="font-semibold text-gray-800">{c.nombre}</span><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${coloresE[c.estado] || ''}`}>{c.estado}</span></div>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>{c.email} | {c.telefono}</p>
                  {(c.fecha_ingreso || c.fecha_salida) && <p>Fechas: {c.fecha_ingreso ? new Date(c.fecha_ingreso).toLocaleDateString() : '?'} - {c.fecha_salida ? new Date(c.fecha_salida).toLocaleDateString() : '?'}</p>}
                  {c.mensaje && <p className="text-gray-700 mt-2 bg-gray-50 p-2.5 rounded-lg text-sm">{c.mensaje}</p>}
                  <p className="text-xs text-gray-400 mt-1">{new Date(c.created_at).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                {c.estado !== 'contactado' && <button onClick={() => cambiarEstado(c.id, 'contactado')} className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-200 font-medium">Contactado</button>}
                {c.estado !== 'cerrado' && <button onClick={() => cambiarEstado(c.id, 'cerrado')} className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full hover:bg-green-200 font-medium">Cerrar</button>}
                <button onClick={() => eliminar(c.id)} className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-full hover:bg-red-200 font-medium">Eliminar</button>
              </div>
            </div>
          </div>
        ))}
        {filtradas.length === 0 && <p className="text-center text-gray-500 py-8">No hay consultas</p>}
      </div>
    </div>
  );
}

/* ========== FINANZAS ========== */
function FinanzasAdmin() {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);
  useEffect(() => { api.get('/dashboard').then(r => setData(r.data)).catch(() => {}).finally(() => setCargando(false)); }, []);
  if (cargando) return <p className="text-gray-500">Cargando...</p>;

  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const mes = data?.ingresosPorMes?.find(m => parseInt(m.mes) === i + 1);
    return { label: meses[i], valor: mes ? parseFloat(mes.total) : 0 };
  });
  const maxVal = Math.max(...chartData.map(d => d.valor), 1);

  return (
    <div>
      <h3 className="text-2xl font-bold text-azul-800 mb-6">Panel Financiero</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"><p className="text-sm text-gray-500 mb-1">Ingresos Mensuales</p><p className="text-2xl font-bold text-green-700">{formatear(data?.ingresosMes || 0)}</p></div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"><p className="text-sm text-gray-500 mb-1">Ingresos Anuales</p><p className="text-2xl font-bold text-azul-700">{formatear(data?.ingresosAnio || 0)}</p></div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"><p className="text-sm text-gray-500 mb-1">Total Reservas</p><p className="text-2xl font-bold text-gray-800">{data?.totalReservas || 0}</p></div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"><p className="text-sm text-gray-500 mb-1">Ocupación</p><p className="text-2xl font-bold text-purple-700">{data?.promedioOcupacion || 0}%</p></div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h4 className="font-semibold text-gray-800 mb-6">Ingresos Mensuales {new Date().getFullYear()}</h4>
        <div className="flex items-end gap-3" style={{ height: 250 }}>
          {chartData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">{formatear(d.valor)}</span>
              <div className="w-full bg-gradient-to-t from-dorado-600 to-dorado-400 rounded-t hover:from-dorado-700 transition-all" style={{ height: `${(d.valor / maxVal) * 100}%`, minHeight: d.valor > 0 ? 4 : 0 }} />
              <span className="text-xs text-gray-400">{d.label.slice(0, 3)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Resumen Pagos</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg"><span className="text-sm">Total Pagado</span><span className="font-bold text-green-700">{formatear(data?.totalPagado || 0)}</span></div>
            <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg"><span className="text-sm">Total Pendiente</span><span className="font-bold text-amber-700">{formatear(data?.totalPendiente || 0)}</span></div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg"><span className="text-sm">Diferencia</span><span className="font-bold text-blue-700">{formatear((data?.totalPagado || 0) - (data?.totalPendiente || 0))}</span></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Ocupación</h4>
          <div className="flex items-center gap-4">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#7c3aed" strokeWidth="3" strokeDasharray={`${data?.promedioOcupacion || 0} ${100 - (data?.promedioOcupacion || 0)}`} strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-purple-700">{data?.promedioOcupacion || 0}%</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-purple-600 rounded" /> Ocupado</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-gray-200 rounded" /> Disponible</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========== CONFIG ========== */
function ConfigAdmin() {
  const [config, setConfig] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  useEffect(() => { api.get('/config').then(r => setConfig(r.data)).catch(() => {}); }, []);
  const guardar = async () => { setGuardando(true); try { await api.put('/config', config); setMensaje('Guardado'); setTimeout(() => setMensaje(''), 3000); } catch { alert('Error'); } setGuardando(false); };

  const campos = [
    { clave: 'nombre_empresa', label: 'Nombre Empresa', tipo: 'text' },
    { clave: 'nombre_departamento', label: 'Nombre del Departamento', tipo: 'text' },
    { clave: 'descripcion', label: 'Descripción', tipo: 'textarea' },
    { clave: 'direccion', label: 'Dirección', tipo: 'text' },
    { clave: 'direccion_empresa', label: 'Dirección Empresa', tipo: 'text' },
    { clave: 'rut_empresa', label: 'RUT Empresa', tipo: 'text' },
    { clave: 'telefono_empresa', label: 'Teléfono Empresa', tipo: 'text' },
    { clave: 'whatsapp', label: 'WhatsApp (solo números)', tipo: 'text' },
    { clave: 'correo_contacto', label: 'Correo Contacto', tipo: 'email' },
    { clave: 'garantia_default', label: 'Garantía Default ($)', tipo: 'text' },
    { clave: 'iva', label: 'IVA (%)', tipo: 'text' },
    { clave: 'dias_descuento', label: 'Días para Descuento', tipo: 'text' },
    { clave: 'porcentaje_descuento', label: '% Descuento', tipo: 'text' },
    { clave: 'valor_diario', label: 'Valor Diario ($)', tipo: 'text' },
    { clave: 'valor_mensual', label: 'Valor Mensual ($)', tipo: 'text' },
    { clave: 'tarifa_mensual_promo', label: 'Tarifa Mensual Promocional ($) — máximo $850.000, dejar vacío para desactivar', tipo: 'text' },
    { clave: 'nota_servicios', label: 'Nota Servicios', tipo: 'textarea' },
    { clave: 'meta_titulo', label: 'Meta Título (SEO)', tipo: 'text' },
    { clave: 'meta_descripcion', label: 'Meta Descripción (SEO)', tipo: 'textarea' },
    { clave: 'facebook', label: 'Facebook URL', tipo: 'text' },
    { clave: 'instagram', label: 'Instagram URL', tipo: 'text' },
    { clave: 'logo_url', label: 'Logo URL', tipo: 'text' },
  ];

  return (
    <div>
      <h3 className="text-2xl font-bold text-azul-800 mb-6">Configuración General</h3>
      {mensaje && <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg mb-4 text-sm">{mensaje}</div>}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl">
        <div className="space-y-4">
          {campos.map(c => (
            <div key={c.clave}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{c.label}</label>
              {c.tipo === 'textarea' ? <textarea value={config[c.clave] || ''} onChange={e => setConfig({...config, [c.clave]: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" rows={2} />
                : <input type={c.tipo} value={config[c.clave] || ''} onChange={e => setConfig({...config, [c.clave]: e.target.value})} className="w-full border rounded-lg p-2.5 text-sm" />}
            </div>
          ))}
          <button onClick={guardar} disabled={guardando} className="bg-azul-700 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-azul-800 disabled:opacity-50">{guardando ? 'Guardando...' : 'Guardar Configuración'}</button>
        </div>
      </div>
    </div>
  );
}
