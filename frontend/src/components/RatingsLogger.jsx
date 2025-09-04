//Muestra puntuación media de un spot

import { Rating } from "primereact/rating";
import useFetch from "../hooks/useFetch";

const RatingsLogger = ({ spotId, className = "" }) => {
  const url = `${
    import.meta.env.VITE_BACKEND_URL
  }spots.php?action=average-rating&id=${spotId}`;

  //Petición al back
  const { data, loading } = useFetch(url);

  if (loading)
    return (
      <p className={`text-sm text-gray-400 ${className}`}>Cargando rating...</p>
    );

  //Si no hay rating
  if (!data?.success)
    return <p className={`text-sm text-gray-400 ${className}`}>Sin rating</p>;

  // Si hay una media, la convertimos a número; si no, dejamos 0
  const rating = data.average_rating ? Number(data.average_rating) : 0;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Rating value={rating} readOnly cancel={false} />
    </div>
  );
};

export default RatingsLogger;
