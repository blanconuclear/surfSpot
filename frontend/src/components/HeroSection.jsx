//Primera sección del home

import videoSurf from "../assets/video-surf.mp4";
import ModalRegister from "./ModalRegister";

const HeroSection = () => {
  return (
    <div className="relative w-full h-[450px] overflow-hidden md:h-[650px]">
      {/* Video de fondo */}
      <video
        src={videoSurf}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
        <div className="flex flex-col items-center gap-4">
          <h2
            className="text-2xl md:text-6xl font-semibold w-full max-w-[800px] mx-auto break-words mb-10"
            //data-aos pertenece a la animación del texto
            data-aos="fade-up"
            data-aos-offset="200" // cuánto antes del viewport empieza la animación
            data-aos-duration="800" // duración en milisegundos
            data-aos-easing="ease-in-out"
          >
            En cada ola una aventura, ¡siente la libertad del mar!
          </h2>
          {/* Modal registro */}
          <ModalRegister className="bg-white text-[var(--color-fuente)] px-8 py-4 rounded-xl hover:bg-blue-100 transition font-bold text-lg md:text-xl md:px-20 " />
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full h-full bg-black/15 z-5" />
    </div>
  );
};

export default HeroSection;
