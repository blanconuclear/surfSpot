//muestra un carrusel de spots destacados usando PrimeReact
//Se usa en el home

import { Carousel } from "primereact/carousel";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { Button } from "primereact/button";
import useFetch from "../hooks/useFetch";
import { useNavigate } from "react-router-dom";

const FeaturedCard = () => {
  const url = `${import.meta.env.VITE_BACKEND_URL}spots.php?action=list`;
  const { data } = useFetch(url);
  const navigate = useNavigate();

  //Tamaños para el carrusel
  const responsiveOptions = [
    {
      breakpoint: "1024px",
      numVisible: 3,
      numScroll: 3,
    },
    {
      breakpoint: "768px",
      numVisible: 2,
      numScroll: 2,
    },
    {
      breakpoint: "560px",
      numVisible: 1,
      numScroll: 1,
    },
  ];

  //Datos que después imprime el carrusel
  const placeTemplate = (item) => {
    return (
      <div className="px-3">
        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full group">
          <div className="relative">
            <img
              src={`${import.meta.env.VITE_BACKEND_URL}${item.fotos}`}
              alt={item.name}
              className="w-full h-48 md:h-60 object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0">
              <div className="bg-gradient-to-t from-black/80 to-transparent pt-10 pb-3 px-3">
                <h5 className="text-white text-center text-lg md:text-xl font-semibold drop-shadow-sm">
                  {item.name}
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-[var(--color-principal)] py-20 px-4">
      <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-20">
        Lugares por descubrir...
      </h2>

      <Carousel
        value={(data && data.data) || []}
        numVisible={4}
        numScroll={3}
        responsiveOptions={responsiveOptions}
        itemTemplate={placeTemplate}
        circular
        autoplayInterval={4000}
        className="custom-carousel"
      />
    </section>
  );
};

export default FeaturedCard;
