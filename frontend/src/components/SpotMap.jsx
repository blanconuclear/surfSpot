//mapa centrado en un spot específico usando React Leaflet

import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const SpotMap = ({ lat, lng, nombre }) => {
  return (
    <MapContainer
      center={[parseFloat(lat), parseFloat(lng)]} // Centro del mapa
      zoom={12} // Nivel de zoom inicial
      className="w-full h-90 rounded-lg shadow-md "
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[parseFloat(lat), parseFloat(lng)]}>
        <Popup>{nombre}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default SpotMap;
