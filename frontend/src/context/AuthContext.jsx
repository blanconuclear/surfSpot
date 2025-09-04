import { createContext, useContext, useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";
import { toast } from "react-toastify";

// Creamos el contexto (donde guardamos la sesión del usuario)
const AuthContext = createContext();

// Este componente va a envolver toda tu app
export const AuthProvider = ({ children }) => {
  // Estado del usuario (null = no logueado)
  const [usuario, setUsuario] = useState(null);

  // Estado de carga mientras verificamos si hay sesión
  const [loading, setLoading] = useState(true);

  //  back pregunta si hay sesión activa
  const { data } = useFetch(
    `${import.meta.env.VITE_BACKEND_URL}check_session.php`
  );

  useEffect(() => {
    if (data !== null) {
      //Si hay data = usuario encontrado
      if (data.success) {
        setUsuario(data.user);
      } else {
        setUsuario(null); //  No hay sesión
      }
      setLoading(false); //  Terminamos de cargar
    }
  }, [data]);

  //console.log(usuario);

  // guardar al usuario manualmente (después del login)
  const login = (user) => setUsuario(user);

  // Función para cerrar sesión
  const logout = () => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}logout.php`, {
      credentials: "include", // Muy importante para que PHP reciba la cookie
    });
    setUsuario(null); // Borramos el usuario de React
    toast.success("Sesión cerrada");
  };

  // Proveemos los valores del contexto (usuario, login, logout, loading)
  return (
    <AuthContext.Provider value={{ usuario, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Creamos un hook personalizado para acceder al contexto fácilmente
export const useAuth = () => useContext(AuthContext);
