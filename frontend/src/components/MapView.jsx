import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function MapView({ bins }) {

  return (
    <MapContainer
      center={[17.385, 78.486]}
      zoom={13}
      style={{ height: "400px", width: "100%", marginTop: "20px" }}
    >

      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {bins.map((bin) => (
        <Marker key={bin.id} position={bin.position}>
          <Popup>
            <b>{bin.name}</b>
            <br />
            Fill Level: {bin.level}%
          </Popup>
        </Marker>
      ))}

    </MapContainer>
  );
}

export default MapView;