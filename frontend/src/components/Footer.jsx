import wave from "../assets/wave.svg";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="mt-auto">
      {/* SVG Wave arriba del footer */}
      <img src={wave} alt="Wave" className="w-full" />

      <footer className="bg-principal text-white text-center py-6">
        <div className="flex justify-center space-x-4 text-sm">
          <Link
            to="/aviso-legal"
            className="hover:underline hover:text-gray-300 transition-colors "
          >
            Aviso Legal
          </Link>
          <span>|</span>
          <Link
            to="/politica-privacidad"
            className="hover:underline hover:text-gray-300 transition-colors"
          >
            Política de Privacidad
          </Link>
          <span>|</span>
          <Link
            to="/politica-cookies"
            className="hover:underline hover:text-gray-300 transition-colors"
          >
            Cookies
          </Link>
        </div>
        <p className="text-sm mt-3">
          {"\u00A9"} {new Date().getFullYear()} SurfSpot. Todos los derechos
          reservados.
        </p>
      </footer>
    </div>
  );
};

export default Footer;
