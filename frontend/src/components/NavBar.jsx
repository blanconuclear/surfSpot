import { useEffect, useState } from "react";
import ModalLogin from "./ModalLogin";
import ModalRegister from "./ModalRegister";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { slide as Menu } from "react-burger-menu";
import logoBlanco from "../assets/logo-blanco.webp";
import logoNegro from "../assets/logo-negro.webp";

import "../styles/burgerStyles.css";

const NavBar = () => {
  const { usuario, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  //Función para Logearse
  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <div>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 md:px-50 
        ${
          scrolled
            ? "bg-white shadow-md text-black"
            : "bg-transparent text-white"
        }`}
      >
        <div className="flex items-center justify-between w-full h-20 px-6 md:px-12">
          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link to={usuario ? "/dashboard" : "/"}>
              {scrolled ? (
                <img
                  src={logoNegro}
                  alt="logo surfSpot"
                  className="h-20 sm:h-30 w-auto"
                />
              ) : (
                <img
                  src={logoBlanco}
                  alt="logo surfSpot"
                  className="h-20 sm:h-30 w-auto"
                />
              )}
            </Link>
          </div>

          {/* Botón hamburguesa */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-center items-center space-y-1 focus:outline-none"
          >
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
          </button>
        </div>
      </nav>

      {/* Menú hamburguesa */}
      <Menu
        right
        width={"250px"}
        isOpen={menuOpen}
        onStateChange={({ isOpen }) => setMenuOpen(isOpen)}
        customBurgerIcon={false}
      >
        {/* Sí el usuario está logeado */}
        {usuario ? (
          <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col gap-4">
              <div className=" font-semibold px-2 border-b">
                👤 Hola {usuario.name}!!
              </div>
              <Link
                to="/dashboard"
                className="menu-item text-base font-medium"
                onClick={handleLinkClick}
              >
                Inicio
              </Link>
              <Link
                to="/create-spot"
                className="menu-item text-base font-medium"
                onClick={handleLinkClick}
              >
                Crear Spot
              </Link>
              <Link
                to="/favorite-spots"
                className="menu-item text-base font-medium"
                onClick={handleLinkClick}
              >
                Favoritos
              </Link>
            </div>

            <div className="flex justify-end mt-auto">
              <button
                onClick={handleLogout}
                className="text-sm bg-red-600 text-white px-4 py-2 m-2 rounded hover:bg-red-700 transition-all"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Sí el usuario no está logueado */}
            <div className="menu-item">
              <ModalRegister className="hover:underline" />
            </div>
            <div className="menu-item">
              <ModalLogin />
            </div>
          </div>
        )}
      </Menu>
    </div>
  );
};

export default NavBar;
