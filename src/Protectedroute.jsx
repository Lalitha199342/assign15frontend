import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { StoreContext } from "./StoreContext.jsx";

const ProtectedRoute = ({ children }) => {
    const { token } = useContext(StoreContext);
    return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;