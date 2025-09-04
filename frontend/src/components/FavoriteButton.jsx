import { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { toast } from "react-toastify";
import { postRequest } from "../hooks/postRequest";

const FavoriteButton = ({ spotId }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  // Consultamos si el spot ya es favorito al cargar
  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      try {
        const res = await fetch(
          `${
            import.meta.env.VITE_BACKEND_URL
          }spots.php?action=is-favorite&id=${spotId}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (data.success) {
          setIsFavorite(data.isFavorite);
        }
      } catch (error) {
        console.error("Error al verificar favorito:", error);
      }
    };

    fetchFavoriteStatus();
  }, [spotId]);

  //Añadir o eliminar spot de favoritos
  const toggleFavorite = async () => {
    setLoading(true);

    // Decide la acción según si ya es favorito o no
    const action = isFavorite ? "delete-favorite" : "add-favorite";

    const url = `${
      import.meta.env.VITE_BACKEND_URL
    }spots.php?action=${action}&id=${spotId}`;

    //Petición al back
    const response = await postRequest(url, {});
    if (response.success) {
      setIsFavorite(!isFavorite);
      toast.success(
        isFavorite ? "Eliminado de favoritos" : "Añadido a favoritos"
      );
    } else {
      toast.error(response.message || "Error al actualizar favorito");
    }
    setLoading(false);
  };

  return (
    <Button
      icon={isFavorite ? "pi pi-heart-fill" : "pi pi-heart"}
      className={`p-button-text text-xl ${
        isFavorite ? "text-red-500" : "text-gray-400"
      }`}
      onClick={toggleFavorite}
      disabled={loading}
      tooltip={isFavorite ? "Quitar de favoritos" : "Marcar como favorito"}
      rounded
      text
      severity={isFavorite ? "danger" : undefined}
    />
  );
};

export default FavoriteButton;
