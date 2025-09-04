const PoliticaPrivacidad = () => {
  return (
    <div>
      <h1 className="w-full md:text-7xl font-bold mb-8 text-white text-center bg-principal md:py-50 py-30 text-4xl">
        Política de Privacidad
      </h1>

      <div className="max-w-3xl mx-auto p-4 text-justify">
        <p className="mb-4">
          En esta web recopilamos datos personales como el nombre, correo
          electrónico y contraseña con la finalidad de gestionar el acceso y uso
          de la aplicación, de acuerdo con la Ley Orgánica 3/2018 y el
          Reglamento (UE) 2016/679 (GDPR).
        </p>

        <h2 className="text-xl font-semibold mb-2">
          Responsable del tratamiento
        </h2>
        <p className="mb-4">
          Nombre: Efrén Corzón
          <br />
          Email de contacto: efcovaz@gmail.com
        </p>

        <h2 className="text-xl font-semibold mb-2">
          Finalidad del tratamiento
        </h2>
        <p className="mb-4">Los datos se utilizan exclusivamente para:</p>
        <ul className="list-disc list-inside mb-4">
          <li>Gestionar el registro y acceso de usuarios.</li>
          <li>Permitir la creación y gestión de spots.</li>
          <li>Ofrecer una experiencia personalizada mediante favoritos.</li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">
          Conservación de los datos
        </h2>
        <p className="mb-4">
          Los datos se conservarán mientras el usuario tenga cuenta activa o
          solicite su eliminación.
        </p>

        <h2 className="text-xl font-semibold mb-2">Derechos del usuario</h2>
        <p className="mb-4">
          Los usuarios pueden solicitar el acceso, rectificación, supresión,
          limitación, oposición y portabilidad de sus datos escribiendo a
          efcovaz@gmail.com.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          Protección/Seguridad de datos
        </h2>
        <p className="mb-4">
          Las contraseñas se almacenan de forma cifrada y las conexiones están
          protegidas mediante protocolos seguros.
        </p>
      </div>
    </div>
  );
};

export default PoliticaPrivacidad;
