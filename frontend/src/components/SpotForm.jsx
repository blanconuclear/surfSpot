import { useForm } from "react-hook-form";

const SpotForm = ({ onChange }) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    // Ponemos los  valores por defecto para que checkboxes devuelvan [] en vez de false
    defaultValues: {
      marea: [],
      viento: [],
      swell: [],
    },
  });

  // Lista de regiones con costa para el select de crear spot
  const regionesConCosta = [
    "Galicia",
    "Asturias",
    "Cantabria",
    "País Vasco",
    "Cataluña",
    "Comunidad Valenciana",
    "Murcia",
    "Andalucía",
  ];

  //recoger todos los valores actuales de un formulario, formatear algunos campos y luego enviarlos al padre mediante onChange
  const handleInternalChange = () => {
    const values = watch();
    const formatted = {
      ...values,
      marea: values.marea?.join(", "),
      viento: values.viento?.join(", "),
      swell: values.swell?.join(", "),
    };
    onChange(formatted);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setValue("foto", file);
    onChange({ ...watch(), foto: file });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-md">
      {/* Nombre */}
      <input
        type="text"
        {...register("name", { required: "El nombre es obligatorio" })}
        placeholder="Nombre del spot"
        onChange={handleInternalChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0]"
      />
      {errors.name && (
        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
      )}

      {/* Región - Select */}
      <select
        {...register("region", { required: "La región es obligatoria" })}
        onChange={handleInternalChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0]"
      >
        <option value="">Selecciona una región</option>
        {regionesConCosta.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
      {errors.region && (
        <p className="text-red-500 text-sm mt-1">{errors.region.message}</p>
      )}

      {/* Descripción */}
      <textarea
        {...register("description", {
          maxLength: 255,
          required: "La descripción es obligatoria",
        })}
        placeholder="Descripción (máx. 255 caracteres)"
        onChange={handleInternalChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0] col-span-full"
        rows={3}
      />

      {/* Marea */}
      <fieldset className="col-span-full">
        <legend className="font-semibold mb-2">Marea</legend>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="alta"
              {...register("marea")}
              onChange={handleInternalChange}
            />{" "}
            Alta
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="baja"
              {...register("marea")}
              onChange={handleInternalChange}
            />{" "}
            Baja
          </label>
        </div>
      </fieldset>

      {/* Viento */}
      <fieldset className="col-span-full">
        <legend className="font-semibold mb-2">Viento</legend>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="onshore"
              {...register("viento")}
              onChange={handleInternalChange}
            />{" "}
            Onshore
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="offshore"
              {...register("viento")}
              onChange={handleInternalChange}
            />{" "}
            Offshore
          </label>
        </div>
      </fieldset>

      {/* Swell */}
      <fieldset className="col-span-full">
        <legend className="font-semibold mb-2">Swell</legend>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="norte"
              {...register("swell")}
              onChange={handleInternalChange}
            />{" "}
            Norte
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="sur"
              {...register("swell")}
              onChange={handleInternalChange}
            />{" "}
            Sur
          </label>
        </div>
      </fieldset>

      {/* Dificultad */}
      <select
        {...register("dificultad")}
        onChange={handleInternalChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0]"
      >
        <option value="">Dificultad</option>
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>

      {/* Acceso */}
      <input
        type="text"
        {...register("acceso")}
        placeholder="Acceso"
        onChange={handleInternalChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0] col-span-full"
      />

      {/* Foto */}
      {/* Nota para Cesar.  el texto que ves es parte de la interfaz nativa del navegador y 
      no se puede modificar  */}
      <input
        type="file"
        accept="image/*"
        {...register("foto")}
        onChange={handleFileChange}
        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4348a0] col-span-full"
      />
    </div>
  );
};

export default SpotForm;
