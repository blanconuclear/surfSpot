import { Dialog } from "primereact/dialog";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { postRequest } from "../hooks/postRequest";
import { Link } from "react-router-dom";

const ModalRegister = ({ className = "" }) => {
  const [visible, setVisible] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const url = `${import.meta.env.VITE_BACKEND_URL}register.php`;

  const onSubmit = async (data) => {
    try {
      const result = await postRequest(url, data);

      if (result.success) {
        toast.success(result.message || "Usuario registrado correctamente");
        reset();
        setVisible(false);
      } else {
        toast.error(result.message || "Hubo un error al registrar el usuario");
        console.error("Error servidor:", result);
      }
    } catch (error) {
      toast.error("Hubo un error inesperado al registrar el usuario");
      console.error("Error inesperado:", error);
    }
  };

  return (
    <div>
      <button
        onClick={() => setVisible(true)}
        className={className}
        data-aos="fade-up"
        data-aos-offset="410"
        data-aos-duration="1200"
        data-aos-easing="ease-in-out"
      >
        Registro
      </button>

      <Dialog
        header="Registro"
        visible={visible}
        onHide={() => setVisible(false)}
        draggable={false}
        className="w-[90vw] md:w-[30vw] max-w-[400px]"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
          <input
            type="text"
            {...register("name", { required: true })}
            placeholder="Nombre"
            className="p-2 border rounded"
          />
          <input
            type="email"
            {...register("email", {
              required: true,
              //validación del correo con una expresión regular
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
                message: "Formato de correo inválido",
              },
            })}
            placeholder="Email"
            className="p-2 border rounded"
          />
          <input
            type="password"
            {...register("password", { required: true })}
            placeholder="Contraseña"
            className="p-2 border rounded"
          />

          {/* Checkbox con validación HTML */}
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="privacyPolicy"
              required
              className="mt-1 "
            />
            He leído y acepto la{" "}
            <a
              href="/politica-privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-800 underline"
            >
              Política de Privacidad
            </a>{" "}
            y la{" "}
            <a
              href="/politica-cookies"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-800 underline"
            >
              Política de Cookies
            </a>
          </label>

          <button className="mt-2 bg-fuente hover:bg-fuente-hover text-white rounded p-2">
            Registrarse
          </button>
        </form>
      </Dialog>
    </div>
  );
};

export default ModalRegister;
