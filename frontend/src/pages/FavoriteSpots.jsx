import { useEffect, useState } from "react";
import { BeatLoader } from "react-spinners";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import useFetch from "../hooks/useFetch";
import { postRequest } from "../hooks/postRequest";
import RatingsLogger from "../components/RatingsLogger";

const FavoriteSpots = () => {
  const [favoritos, setFavoritos] = useState([]);

  const url = `${
    import.meta.env.VITE_BACKEND_URL
  }spots.php?action=favoriteSpot`;

  //Petición al back para obtener los favoritos
  const { data, loading, error } = useFetch(url);

  //SOlo se refresta si hay data
  useEffect(() => {
    if (data?.data) {
      setFavoritos(data.data);
    }
  }, [data]);

  const handleDelete = async (id) => {
    const deleteUrl = `${
      import.meta.env.VITE_BACKEND_URL
    }spots.php?action=delete-favorite&id=${id}`;

    //Petición al back para borrar favoritos(solo si eres moderador)
    const result = await postRequest(deleteUrl, {});

    if (result.success) {
      toast.success("Favorito eliminado");
      setFavoritos((prev) => prev.filter((spot) => spot.id !== id));
    } else {
      toast.error(result.message || "Error al eliminar el favorito ❌");
    }
  };

  if (loading) return <BeatLoader />;
  if (error) return <p>Hubo un error al cargar los spots favoritos.</p>;
  if (!data || !data.data) return <p>No hay datos disponibles.</p>;

  return (
    <div>
      <h2 className="md:text-7xl font-bold mb-8 text-white text-center bg-principal md:py-50 py-30 text-4xl">
        Tus spots favoritos
      </h2>

      {/* si no tenemos spot favoritos se pone un mensage "Aún no tienes spots favoritos"*/}
      {favoritos.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4 py-10 md:mx-15">
          {favoritos.map((spot) => (
            <div
              key={spot.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between"
            >
              <div className="w-full aspect-[4/3] overflow-hidden rounded-lg mb-3">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}${spot.fotos}`}
                  alt={spot.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <Link to={`/spot/${spot.id}`}>
                <h2 className=" inline-block text-xl font-bold text-fuente hover:text-fuente-hover mb-1 hover:underline">
                  {spot.name}
                </h2>
              </Link>

              <RatingsLogger spotId={spot.id} className="mb-2" />
              <p className="text-sm text-gray-600 mb-1">
                Región: {spot.region}
              </p>
              <p className="text-sm text-gray-700 mb-3">{spot.description}</p>

              <div className="flex justify-between items-center mt-auto">
                <Link
                  to={`/spot/${spot.id}`}
                  className="text-blue-800 hover:underline text-sm"
                >
                  Ver más
                </Link>
                <button
                  onClick={() => handleDelete(spot.id)}
                  className="text-red-500 text-xl hover:scale-110 transition"
                  title="Quitar de favoritos"
                >
                  ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-300  py-10">
          Aún no tienes spots favoritos
        </p>
      )}
    </div>
  );
};

export default FavoriteSpots;
