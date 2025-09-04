const PoliticaCookies = () => {
  return (
    <div>
      <h1 className="w-full md:text-7xl font-bold mb-8 text-white text-center bg-principal md:py-50 py-30 text-4xl">
        Política de Cookies
      </h1>

      <div className="max-w-3xl mx-auto p-4 text-justify">
        <p className="mb-4">
          Este sitio web utiliza cookies propias para mejorar la experiencia del
          usuario y el correcto funcionamiento de la aplicación.
        </p>

        <h2 className="text-xl font-semibold mb-2">¿Qué son las cookies?</h2>
        <p className="mb-4">
          Las cookies son pequeños archivos de texto que se almacenan en el
          dispositivo del usuario cuando visita una página web. Su finalidad es
          mejorar la navegación y la experiencia del usuario.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          Uso de cookies en esta web
        </h2>
        <ul className="list-disc list-inside mb-4">
          <li>Recordar preferencias del usuario.</li>
          <li>Mejorar la usabilidad y experiencia de navegación.</li>
          <li>Facilitar el inicio de sesión y el acceso a la cuenta.</li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">
          Tipos de cookies utilizadas
        </h2>
        <ul className="list-disc list-inside mb-4">
          <li>
            <strong>Cookies técnicas:</strong> Son necesarias para el
            funcionamiento de la web.
          </li>
          <li>
            <strong>Cookies de sesión:</strong> Se eliminan al cerrar el
            navegador.
          </li>
          <li>
            <strong>De personalización:</strong> recordan preferencias e
            configuracións do usuario.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">Gestión de cookies</h2>
        <p className="mb-4">
          El usuario puede configurar su navegador para permitir, bloquear o
          eliminar las cookies instaladas.
        </p>
        <p className="mb-4">
          El uso de esta web implica la aceptación de esta Política de Cookies.
        </p>
      </div>
    </div>
  );
};

export default PoliticaCookies;
