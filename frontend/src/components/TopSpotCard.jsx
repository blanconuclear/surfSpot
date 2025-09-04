import { Carousel } from "primereact/carousel";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const TopSpotCard = () => {
  const [topSpot, setTopSpot] = useState([]);
  const url = `${import.meta.env.VITE_BACKEND_URL}spots.php?action=top-spots`;

  const { data } = useFetch(url);

  useEffect(() => {
    if (data?.data) {
      setTopSpot(data.data);
    }
  }, [data]);

  //console.log("listado de spots favoritos", data);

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

  const placeTemplate = (spot) => {
    return (
      <div className="px-3">
        <div className="relative rounded-xl overflow-hidden shadow-md group h-full">
          {/* Imagen */}
          <img
            src={
              spot.ruta
                ? `${import.meta.env.VITE_BACKEND_URL}${spot.ruta}`
                : `https://placehold.co/300x200/${Math.floor(
                    Math.random() * 16777215
                  ).toString(16)}/ffffff?text=Spot`
            }
            alt={spot.nombre}
            className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay con degradado */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
            <h4 className="text-white text-lg md:text-xl font-semibold text-center mb-3">
              {spot.name}
            </h4>

            <Link
              to={`/spot/${spot.id}`}
              className="bg-[#5359af] hover:bg-[#4348a0] text-white font-medium text-sm px-4 py-2 rounded-lg text-center transition-colors"
            >
              Ver más
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="py-10 px-4">
      <h2 className="text-4xl font-bold text-black mb-4 mt-4 md:mt-6 md:mb-15 text-center  block">
        Spots más votados por la comunidad
      </h2>

      <Carousel
        value={topSpot}
        numVisible={4}
        numScroll={3}
        responsiveOptions={responsiveOptions}
        itemTemplate={placeTemplate}
        circular
        autoplayInterval={4000}
        className="custom-carousel "
      />
    </div>
  );
};

export default TopSpotCard;
