import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, somenteAdmin }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;
  if (somenteAdmin && user.cargo !== 'ADMIN') return <Navigate to="/" />;

  return children;
};