import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";


export const ProtectedRoute: React.FC = () => {
    const user = useSelector((state: { user: { isAuthenticated: boolean } }) => state.user);
    return user.isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};