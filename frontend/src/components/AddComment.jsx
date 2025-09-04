//Añadir comentario + puntuación

import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postRequest } from "../hooks/postRequest";
import { toast } from "react-toastify";
import { Rating } from "primereact/rating";

const AddComment = ({ onCommentAdded }) => {
  const { id } = useParams(); // ID del spot
  const { usuario } = useAuth(); // Usuario autenticado
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    //Evitar que la página se recargue
    e.preventDefault();

    //si no hay comentario o puntuación, muestra un aviso
    if (!comment.trim() || rating === 0) {
      toast.warn("Escribe un comentario y selecciona una puntuación");
      return;
    }

    // Activa el estado de "cargando" para deshabilitar campos/botón
    setLoading(true);

    // Datos para back
    const payload = {
      spot_id: id,
      comment,
      rating,
    };

    // acción "add-comment"
    const response = await postRequest(
      `${import.meta.env.VITE_BACKEND_URL}comments.php?action=add-comment`,
      payload
    );

    // Desactiva el estado de "cargando"
    setLoading(false);

    if (response.success) {
      toast.success("Comentario enviado ✅");
      //Limpia campo comentarios
      setComment("");
      //Puntuación a 0
      setRating(0);

      //  refrescar  comentarios automáticamente
      if (onCommentAdded) onCommentAdded();
    } else {
      toast.error(response.message || "Error al enviar comentario");
    }
  };

  if (!usuario) {
    return (
      <p className="text-sm text-gray-600 italic">
        Inicia sesión para dejar un comentario.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-8 space-y-5 mt-10 "
    >
      <h3 className="text-xl font-bold text-gray-800">Deja tu comentario</h3>

      <textarea
        className="w-full border border-gray-300 rounded-lg p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4348a0]"
        rows={4}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="¿Qué opinas de este spot?"
        disabled={loading}
      />

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Tu puntuación:</span>
        <Rating
          value={rating}
          onChange={(e) => setRating(e.value)}
          cancel={false}
        />
      </div>

      <button
        type="submit"
        className={`px-4 py-2 text-white rounded-lg transition ${
          loading
            ? "bg-blue-300 cursor-not-allowed"
            : "bg-fuente hover:bg-fuente-hover"
        }`}
        disabled={loading}
      >
        Publicar comentario
      </button>
    </form>
  );
};

export default AddComment;
