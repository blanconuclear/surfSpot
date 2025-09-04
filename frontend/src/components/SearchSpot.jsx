import { useForm } from "react-hook-form";
import useFetch from "../hooks/useFetch";
import { useNavigate } from "react-router-dom";

const SearchSpot = () => {
  const { register, watch } = useForm();
  const selectRegion = watch("region"); // Observa el valor seleccionado de la región

  const navigate = useNavigate();

  const urlRegions = `${
    import.meta.env.VITE_BACKEND_URL
  }spots.php?action=list-regions`;

  //Petición al back para obetner la listas de Provincias
  const { data: dataRegions } = useFetch(urlRegions);

  //Petición buscar spots con región seleccionada
  // Solo construimos la URL si hay región seleccionada
  const url = selectRegion
    ? `${
        import.meta.env.VITE_BACKEND_URL
      }spots.php?action=search-by-region&region=${encodeURIComponent(
        selectRegion
      )}`
    : null; // Si no hay región seleccionada, no pedimos nada

  //Petición al back
  const { data } = useFetch(url);

  //Si hay región nos envía a "/spots-region"
  if (data) {
    navigate("/spots-region", {
      state: {
        spots: data.data, // Lista de spots encontrados
        region: selectRegion, // Provincia seleccionada
      },
    });
  }

  //console.log(data);

  return (
    <div className="bg-principal flex flex-col justify-center items-center min-h-[70vh] px-4 py-16">
      <h3 className="text-white text-center text-3xl sm:text-4xl md:text-6xl font-extrabold mb-8">
        Encuentra tu Spot
      </h3>

      <form className="relative w-full max-w-xs sm:max-w-sm md:max-w-md bg-[#D9D9D9] rounded-xl shadow-md p-2 md:mt-10">
        <select
          {...register("region")}
          className="appearance-none w-full p-3 sm:p-4 rounded-lg text-black font-semibold text-base sm:text-lg text-center bg-[#D9D9D9] focus:outline-none  transition "
        >
          <option value="">Selecciona una provincia</option>
          {/* Recorremos las provincias de la data */}
          {dataRegions?.data?.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>

        {/* Flecha */}
        <div className="pointer-events-none absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
          ▼
        </div>
      </form>
    </div>
  );
};

export default SearchSpot;
