//componente para proteger rutas que solo pueden ver los usuarios registrados

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BeatLoader } from "react-spinners";

const PrivateRoute = ({ children }) => {
  const { usuario, loading } = useAuth();

  if (loading) {
    //Spinner de carga
    return <BeatLoader />;
  }
  //si hay usuario muestra contenido sino navega a "/"
  return usuario ? children : <Navigate to="/" />;
};

export default PrivateRoute;
