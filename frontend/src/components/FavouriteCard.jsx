/*muestra un carrusel con los spots favoritos del usuario usando PrimeReact.
se muestra en el dashboard
*/
import { Carousel } from "primereact/carousel";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

const FavouriteCard = () => {
  const url = `${
    import.meta.env.VITE_BACKEND_URL
  }spots.php?action=favoriteSpot`;

  //Petición al back
  const { data } = useFetch(url);

  //Tamaños para el comportamiento del carrusel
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

  // <Link to={`/spot/${spot.id}`}>
  //       <h2 className=" inline-block text-xl font-bold text-fuente hover:text-fuente-hover mb-1">
  //         {spot.name}
  //       </h2>
  //     </Link>

  //Datos que después se imprimen en el carrusel
  const placeTemplate = (data) => {
    return (
      <div className="px-3">
        <div className="relative rounded-xl overflow-hidden shadow-md group h-full">
          {/* Imagen */}
          <img
            src={
              data.ruta
                ? `${import.meta.env.VITE_BACKEND_URL}${data.ruta}`
                : `https://placehold.co/300x200/${Math.floor(
                    Math.random() * 16777215
                  ).toString(16)}/ffffff?text=Spot`
            }
            alt={data.nombre}
            className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
            <h4 className="text-white text-lg md:text-xl font-semibold text-center mb-3">
              {data.name}
            </h4>

            <Link
              to={`/spot/${data.id}`}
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
    <div className="py-10 px-4 ">
      <Link
        to={"/favorite-spots"}
        className="text-4xl font-bold text-black mb-4 mt-4 md:mt-6 md:mb-15 text-center block hover:underline"
      >
        Spots favoritos
      </Link>

      {/* si no tenemos spot favoritos se pone un mensage */}
      {data?.data?.length > 0 ? (
        <Carousel
          value={(data && data.data) || []}
          numVisible={4}
          numScroll={3}
          responsiveOptions={responsiveOptions}
          itemTemplate={placeTemplate}
          circular
          autoplayInterval={4000}
          className="custom-carousel "
        />
      ) : (
        <p className="text-center text-gray-300 ">
          Aún no tienes spots favoritos
        </p>
      )}
    </div>
  );
};

export default FavouriteCard;
