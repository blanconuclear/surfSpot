const FeatureItem = ({ title, description, icon }) => {
  return (
    <div className="flex flex-col items-center text-center ">
      <i
        className={icon}
        style={{ fontSize: "4rem", color: "var(--color-fuente)" }}
      ></i>

      <h3 className="text-lg md:text-xl font-semibold mt-4 mb-2 text-gray-900">
        {title}
      </h3>

      <p className="text-gray-500 text-sm md:text-base max-w-xs">
        {description}
      </p>
    </div>
  );
};

export default FeatureItem;
