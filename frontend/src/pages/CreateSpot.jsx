import { useState } from "react";
import SpotForm from "../components/SpotForm";
import SelectMap from "../components/SelectMap";
import RatingInput from "../components/RatingInput";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateSpot = () => {
  const [formData, setFormData] = useState({});
  const [coordinates, setCoordinates] = useState(null);
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fotoFile =
      formData.foto instanceof File
        ? formData.foto
        : (formData.foto && formData.foto[0]) || null;

    if (!fotoFile) {
      return alert("La imagen es obligatoria");
    }

    if (!coordinates) return alert("Selecciona una ubicación en el mapa");

    if (!rating) return alert("Selecciona una puntuación");

    const payload = {
      ...formData,
      foto: fotoFile,
      latitude: coordinates.lat,
      longitude: coordinates.lng,
      creator_rating: rating,
    };

    const formDataToSend = new FormData();

    for (const key in payload) {
      if (key === "foto" && payload[key] instanceof File) {
        formDataToSend.append("foto", payload[key]);
      } else {
        formDataToSend.append(key, payload[key]);
      }
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}spots.php?action=create`,
        {
          method: "POST",
          body: formDataToSend,
          credentials: "include",
        }
      );

      const result = await response.json();
      //  console.log(result);

      if (result.success) {
        toast.success("Spot creado con éxito");
        navigate("/dashboard");
      } else {
        toast.error(result.message || "Error al crear el spot");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error de red al enviar el formulario");
    }
  };

  return (
    <div className="">
      {/* Cabecera */}
      <div className="bg-principal md:py-30 py-30 mb-20">
        <h2 className="text-4xl md:text-6xl font-bold text-center text-white">
          Crear nuevo spot
        </h2>
      </div>

      {/* Contenido */}
      <div className="md:mx-30 px-4 md:px-20">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-8"
        >
          {/* Formulario + rating */}
          <div className="w-full md:w-1/2 space-y-6">
            <SpotForm onChange={setFormData} />
            <RatingInput value={rating} onChange={setRating} />
            <button
              type="submit"
              className="bg-[#5359af] text-white rounded px-6 py-2 hover:bg-[#4348a0]"
            >
              Enviar
            </button>
          </div>

          {/* Mapa */}
          <div className="w-full md:w-1/2 flex items-center justify-center h-[400px]">
            <SelectMap setCoordinates={setCoordinates} />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSpot;
