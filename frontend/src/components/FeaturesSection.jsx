import FeatureItem from "./FeatureItem";
import "primeicons/primeicons.css";

const FeaturesSection = () => {
  const features = [
    {
      title: "Exploración Rápida",
      description:
        "Navegá por el contenido como si tuvieras un mapa en la mano, sin perderte.",
      icon: "pi pi-map",
    },
    {
      title: "Conducción Segura",
      description: "Tu información viaja protegida, como en un auto blindado.",
      icon: "pi pi-car",
    },
    {
      title: "Calidad Garantizada",
      description:
        "Una experiencia brillante y bien valorada por los usuarios.",
      icon: "pi pi-star-fill",
    },
  ];

  return (
    <section className="py-20 bg-white ">
      <h2 className="text-3xl font-bold text-center mb-20">
        Características Principales
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-15 md:mr-50 md:ml-50">
        {features.map((feature, index) => (
          //pasamos las props a featureItem
          <FeatureItem
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
