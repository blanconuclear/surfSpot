//API leaflet

import "leaflet/dist/leaflet.css";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

const LocationSelector = ({ onSelect }) => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng; // coordenadas del clic
      setPosition([lat, lng]); // guarda la posición seleccionada
      onSelect({ lat, lng }); // pasa las coordenadas al componente padre
    },
  });

  return position ? <Marker position={position} /> : null;
};

const SelectMap = ({ setCoordinates }) => {
  return (
    <MapContainer
      center={[43.37135, -8.396]} // A Coruña por defecto
      zoom={6}
      minZoom={5}
      maxZoom={18}
      //Ahora mismo el mapa está limitado a España
      maxBounds={[
        [35.0, -10.0], // Suroeste (sin Canarias, incluye Ceuta y Melilla)
        [44.5, 5.0], // Noreste (Pirineos y Baleares)
      ]}
      maxBoundsViscosity={1.0} // Evita que el usuario se salga
      className="w-full h-96 rounded shadow z-0"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LocationSelector onSelect={setCoordinates} />
    </MapContainer>
  );
};

export default SelectMap;
