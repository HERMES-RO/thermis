import { useAuth } from "@/hooks/useAuth"
import { Navigate, Outlet } from 'react-router-dom';
const GuestGaurd= ()=>{
    const {isAuthenticated , isLoading} = useAuth();
    if (isLoading) return null;
  return !isAuthenticated ? <Outlet /> : <Navigate to="/task" replace />;
}

export default GuestGaurd;