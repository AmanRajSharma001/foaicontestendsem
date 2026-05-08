import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom ISS icon
const issIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width:36px;height:36px;
      background:linear-gradient(135deg,#6366f1,#8b5cf6);
      border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      border:3px solid white;
      box-shadow:0 0 16px rgba(99,102,241,0.8),0 0 32px rgba(99,102,241,0.4);
    ">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    </div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

function FlyToISS({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], map.getZoom(), { duration: 1.5 });
    }
  }, [position, map]);
  return null;
}

export default function ISSMap({ position, positions }) {
  const polylinePoints = positions.map((p) => [p.lat, p.lng]);
  const center = position ? [position.lat, position.lng] : [0, 0];

  return (
    <MapContainer
      center={center}
      zoom={3}
      className="w-full h-72 sm:h-96 rounded-2xl z-0"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {polylinePoints.length > 1 && (
        <Polyline
          positions={polylinePoints}
          pathOptions={{ color: '#6366f1', weight: 2.5, dashArray: '6 4', opacity: 0.9 }}
        />
      )}

      {positions.map((p, i) => i < positions.length - 1 && (
        <Marker
          key={i}
          position={[p.lat, p.lng]}
          icon={L.divIcon({
            className: '',
            html: `<div style="width:8px;height:8px;background:#8b5cf6;border-radius:50%;border:1.5px solid white;opacity:0.7;"></div>`,
            iconSize: [8, 8],
            iconAnchor: [4, 4],
          })}
        />
      ))}

      {position && (
        <>
          <Marker position={[position.lat, position.lng]} icon={issIcon}>
            <Popup>
              <div className="text-sm font-semibold">🛸 ISS Current Position</div>
              <div className="text-xs text-gray-600 mt-1">
                {position.lat.toFixed(4)}°, {position.lng.toFixed(4)}°
              </div>
            </Popup>
          </Marker>
          <FlyToISS position={position} />
        </>
      )}
    </MapContainer>
  );
}
