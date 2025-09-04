import { Dialog } from "primereact/dialog";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { postRequest } from "../hooks/postRequest";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ModalLogin = () => {
  const [visible, setVisible] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const url = `${import.meta.env.VITE_BACKEND_URL}login.php`;

  const onSubmit = async (data) => {
    const result = await postRequest(url, data);

    if (result.success) {
      login(result.user);
      toast.success("Login exitoso");
      reset();
      setVisible(false);
      navigate("/dashboard");
    } else {
      toast.error(result.message || "Credenciales incorrectas");
    }
  };

  return (
    <div>
      <button onClick={() => setVisible(true)} className="hover:underline">
        Login
      </button>

      <Dialog
        header="Iniciar sesión"
        visible={visible}
        onHide={() => setVisible(false)}
        draggable={false}
        className="w-[90vw] md:w-[30vw] max-w-[400px]"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
          <input
            type="email"
            {...register("email", { required: true })}
            placeholder="Email"
            className="p-2 border rounded"
          />
          <input
            type="password"
            {...register("password", { required: true })}
            placeholder="Contraseña"
            className="p-2 border rounded"
          />
          <button className="mt-2 bg-fuente hover:bg-fuente-hover text-white rounded p-2">
            Login
          </button>
        </form>
      </Dialog>
    </div>
  );
};

export default ModalLogin;
