const PoliticaAvisoLegal = () => {
  return (
    <div>
      <h1 className="w-full md:text-7xl font-bold mb-8 text-white text-center bg-principal md:py-50 py-30 text-4xl">
        Aviso Legal
      </h1>

      <div className="max-w-3xl mx-auto p-4 text-justify">
        <p className="mb-4">
          En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la
          Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se
          informa que:
        </p>

        <p className="mb-4">
          <strong>Titular:</strong> Efrén Corzón
          <br />
          <strong>NIF:</strong> 00000000Z
          <br />
          <strong>Dirección:</strong> Calle de la Innovación, 42, 28010 Madrid,
          España
          <br />
          <strong>Correo electrónico:</strong> efcovaz@gmail.com
          <br />
          <strong>Teléfono:</strong> +34 600 123 456
        </p>

        <p className="mb-4">
          El acceso y uso de esta página web atribuye la condición de usuario,
          aceptando las condiciones generales aquí indicadas. El titular se
          reserva el derecho a modificar, actualizar o eliminar los contenidos
          sin previo aviso.
        </p>
      </div>
    </div>
  );
};

export default PoliticaAvisoLegal;
