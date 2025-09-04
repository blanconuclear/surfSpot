//Este compopnente me sirve para añadir animaciones cuando los elementos aparecen en pantalla al hacer scroll.

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInitializer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return null; // Non renderiza nada
};

export default AOSInitializer;
