// Spots filtrados por una región

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import RatingsLogger from "./RatingsLogger";

const SpotsByRegion = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const spots = state?.spots || [];
  const region = state?.region || "";

  // Si no hay state, redirigir al inicio
  useEffect(() => {
    if (!state) {
      navigate("/", { replace: true });
    }
  }, [state, navigate]);

  if (!state) return null;

  return (
    <div>
      <h1 className="md:text-7xl font-bold mb-8 text-white text-center bg-principal md:py-50 py-30 text-4xl">
        Spots en {region}
      </h1>

      {spots.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4 py-10 md:mx-15">
          {spots.map((spot) => (
            <div
              key={spot.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between"
            >
              {/* Contenedor con proporción fija */}
              <div className="w-full aspect-[4/3] overflow-hidden rounded-lg mb-3">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}${spot.fotos}`}
                  alt={spot.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <Link to={`/spot/${spot.id}`}>
                <h2 className="inline-block text-xl font-bold text-fuente hover:text-fuente-hover hover:underline mb-1">
                  {spot.name}
                </h2>
              </Link>

              <RatingsLogger spotId={spot.id} className="mb-2" />

              <p className="text-sm text-gray-600 mb-1">
                Región: {spot.region || region}
              </p>
              <p className="text-sm text-gray-700 mb-3">{spot.description}</p>

              <div className="flex justify-start items-center mt-auto">
                <Link
                  to={`/spot/${spot.id}`}
                  className="text-[#4348a0] hover:underline text-sm"
                >
                  Ver más
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-white text-center py-10">
          No hay spots en esta región.
        </p>
      )}
    </div>
  );
};

export default SpotsByRegion;
