import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ children }) {
  const { usuario, cargando } = useAuth();

  if (cargando) return <LoadingSpinner />;
  if (!usuario) return <Navigate to="/admin/login" replace />;

  return children;
}
