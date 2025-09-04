import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import { postRequest } from "../hooks/postRequest";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { Rating } from "primereact/rating";
import AddComment from "../components/AddComment";

const Comments = () => {
  const { id } = useParams();
  const { usuario } = useAuth(); // Usuario actual logueado
  const [comentarios, setComentarios] = useState([]);

  //  Guardamos rol usuario
  const rol = usuario?.rol;

  // Obtenemos comentarios spot
  const url = `${
    import.meta.env.VITE_BACKEND_URL
  }comments.php?action=comments-by-spot&id=${id}`;

  //cargar datos
  const { data, loading, error } = useFetch(url);

  // Actualiza comentarios
  useEffect(() => {
    if (data?.data) {
      setComentarios(data.data);
    }
  }, [data]);

  // Función para eliminar un comentario
  const handleDelete = async (commentId) => {
    const deleteUrl = `${
      import.meta.env.VITE_BACKEND_URL
    }comments.php?action=delete-comment&comment_id=${commentId}`;

    //Petición al back para borrar
    const result = await postRequest(deleteUrl, {});

    if (result.success) {
      toast.success("Comentario eliminado correctamente");

      // Elimina o comentario do estado local
      setComentarios((prev) => prev.filter((c) => c.id !== commentId));
    } else {
      toast.error(result.message || "Error al eliminar el comentario ❌");
    }
  };

  if (loading) return <p>Cargando comentarios...</p>;

  if (error) return <p>Error al cargar los comentarios.</p>;

  return (
    <div className="space-y-6">
      <AddComment /> {/* Compoñente para engadir un novo comentario */}
      <h3 className="text-2xl font-bold text-gray-800">Comentarios</h3>
      {comentarios.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {/* Mapeo dos comentarios */}
          {comentarios.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col justify-between"
            >
              <div>
                {/* Nome do usuario e puntuación */}
                <div className="flex items-center justify-between mb-2">
                  <p className="text-lg font-semibold text-gray-800">
                    {c.user_name}
                  </p>
                  <span className="text-yellow-500 text-sm font-medium">
                    ★ {c.rating}
                  </span>
                </div>

                {/* Texto do comentario */}
                <p className="text-gray-600 text-sm mb-3 whitespace-pre-wrap">
                  {c.comment}
                </p>

                {/* estrelas */}
                <Rating
                  value={c.rating}
                  readOnly
                  cancel={false}
                  className="text-sm"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                <span>{new Date(c.created_at).toLocaleDateString()}</span>

                {/* Só aparece o botón de eliminar se é moderador */}
                {rol === "moderator" && (
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-500 hover:underline"
                    title="Eliminar comentario"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No hay comentarios aún.</p>
      )}
    </div>
  );
};

export default Comments;
