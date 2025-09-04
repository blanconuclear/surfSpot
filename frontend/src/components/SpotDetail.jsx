import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { BeatLoader } from "react-spinners";
import RatingsLogger from "./RatingsLogger";
import SpotMap from "./SpotMap";
import Comments from "./Comments";
import FavoriteButton from "./FavoriteButton";
import { Image } from "primereact/image";

const SpotDetail = () => {
  const { id } = useParams();

  const url = `${
    import.meta.env.VITE_BACKEND_URL
  }spots.php?action=detail&id=${id}`;

  //Petición al back
  const { data, loading, error } = useFetch(url);
  const spot = data?.data?.[0];

  if (loading) return <BeatLoader />;
  if (error) return <p>Error al cargar los datos.</p>;
  if (!spot) return <p>No hay datos disponibles.</p>;

  return (
    <div>
      <div className="bg-principal md:py-30 py-30 mb-20 px-4 md:px-0">
        {/* Título */}
        <div className="relative flex justify-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white relative">
            {spot.name}
            <span className="absolute top-1/2 -translate-y-1/2 ml-2">
              <FavoriteButton spotId={spot.id} initialFavorite={true} />
            </span>
          </h2>
        </div>

        {/* Descripción y rating */}
        <div className="mb-8 text-center">
          <RatingsLogger
            spotId={spot.id}
            spotName={spot.name}
            className="flex justify-center mb-10"
          />
          <p className="md:text-lg mb-4 text-white">{spot.description}</p>
        </div>
      </div>

      {/* Info + mapa */}
      <div className="md:mx-30 mx-4">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Tabla de datos */}
          <div className="w-full md:w-1/2">
            <div className="overflow-x-auto rounded border border-gray-300">
              <table className="w-full text-left">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-2 px-4 font-semibold">Marea</td>
                    <td className="py-2 px-4">
                      {spot.marea ? (
                        <ul className="list-disc list-inside">
                          {spot.marea.split(",").map((item, i) => (
                            <li key={i}>{item.trim()}</li>
                          ))}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold">Viento</td>
                    <td className="py-2 px-4">
                      {spot.viento ? (
                        <ul className="list-disc list-inside">
                          {spot.viento.split(",").map((item, i) => (
                            <li key={i}>{item.trim()}</li>
                          ))}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold">Fondo</td>
                    <td className="py-2 px-4">{spot.fondo || "-"}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold">Swell</td>
                    <td className="py-2 px-4">
                      {spot.swell ? (
                        <ul className="list-disc list-inside">
                          {spot.swell.split(",").map((item, i) => (
                            <li key={i}>{item.trim()}</li>
                          ))}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold">Dificultad</td>
                    <td className="py-2 px-4">{spot.dificultad || "-"}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold">Acceso</td>
                    <td className="py-2 px-4">{spot.acceso || "-"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Mapa */}
          <div className="w-full md:w-1/2 flex items-center justify-center -z-10">
            <SpotMap
              lat={spot.latitude}
              lng={spot.longitude}
              nombre={spot.name}
            />
          </div>
        </div>

        {/* Imagen del spot con PrimeReact */}
        {spot.fotos && (
          <div className="my-10">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col justify-between">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                Foto del spot
              </h3>

              <Image
                src={`${import.meta.env.VITE_BACKEND_URL}${spot.fotos}`}
                alt={spot.name}
                preview
                className="w-64 shadow-md"
                imageClassName="rounded-lg"
              />
            </div>
          </div>
        )}

        {/* Comentarios */}
        <Comments />
      </div>
    </div>
  );
};

export default SpotDetail;
