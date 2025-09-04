//Se usa en create-spot para la puntuación de estrellas

import { Rating } from "primereact/rating";

const RatingInput = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-semibold">Puntuación del creador:</label>
      <Rating
        value={value}
        onChange={(e) => onChange(e.value)}
        cancel={false}
      />
    </div>
  );
};

export default RatingInput;
