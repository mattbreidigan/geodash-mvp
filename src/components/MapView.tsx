import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useRef, useState } from 'react';
import { City } from '../services/dataService';

// Standard Icon
const defaultIcon = L.icon({
  iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Hover Icon (Light Blue/Cyan)
const hoverIcon = L.icon({
  iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-cyan.png',
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-cyan.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [30, 49], // Slightly larger than default
  iconAnchor: [15, 49],
  popupAnchor: [1, -40],
  shadowSize: [45, 45]
});

// Selected Icon (Indigo/Violet to match theme)
const selectedIcon = L.icon({
  iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png',
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-violet.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [35, 57], // Largest
  iconAnchor: [17, 57],
  popupAnchor: [1, -50],
  shadowSize: [50, 50]
});

// Helper component to handle map centering and zooming
function ChangeView({ selectedCity }: { selectedCity: City | undefined }) {
  const map = useMap();
  const lastSelectedId = useRef<number | null>(null);

  useEffect(() => {
    // Only move the map if the selected city has actually changed
    if (selectedCity && selectedCity.id !== lastSelectedId.current) {
      map.setView([selectedCity.lat, selectedCity.lng], 6, { animate: true, duration: 1 });
      lastSelectedId.current = selectedCity.id;
    } else if (!selectedCity && lastSelectedId.current !== null) {
      // Reset to USA view when selection is cleared
      map.setView([37.0902, -95.7129], 4, { animate: true, duration: 1 });
      lastSelectedId.current = null;
    }
  }, [selectedCity, map]);
  return null;
}

// Helper component to handle map clicks
function MapEvents({ onMapClick }: { onMapClick: () => void }) {
  useMapEvents({
    click: (e) => {
      // Only clear if we clicked the map itself, not a marker
      if (e.originalEvent.target === e.target.getContainer()) {
        onMapClick();
      }
    },
  });
  return null;
}

interface MapViewProps {
  cities: City[];
  selectedCityId: number | null;
  onCitySelect: (city: City) => void;
  onClearSelection: () => void;
}

export default function MapView({ cities, selectedCityId, onCitySelect, onClearSelection }: MapViewProps) {
  const [hoveredCityId, setHoveredCityId] = useState<number | null>(null);
  const selectedCity = cities.find(c => c.id === selectedCityId);
  
  // Refs to markers to open popups programmatically
  const markerRefs = useRef<{ [key: number]: L.Marker | null }>({});

  useEffect(() => {
    if (selectedCityId && markerRefs.current[selectedCityId]) {
      markerRefs.current[selectedCityId]?.openPopup();
    }
  }, [selectedCityId]);

  const getMarkerIcon = (cityId: number) => {
    if (selectedCityId === cityId) return selectedIcon;
    if (hoveredCityId === cityId) return hoverIcon;
    return defaultIcon;
  };

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-gray-200">
      <MapContainer 
        center={[37.0902, -95.7129]} 
        zoom={4} 
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <ChangeView selectedCity={selectedCity} />
        <MapEvents onMapClick={onClearSelection} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker 
            key={city.id} 
            position={[city.lat, city.lng]}
            icon={getMarkerIcon(city.id)}
            ref={(el) => (markerRefs.current[city.id] = el)}
            eventHandlers={{
              click: () => onCitySelect(city),
              mouseover: () => setHoveredCityId(city.id),
              mouseout: () => setHoveredCityId(null),
            }}
          >
            <Tooltip direction="top" offset={[0, -40]} opacity={1} permanent={false}>
              <div className="px-2 py-1 font-bold text-slate-800">
                {city.name}
              </div>
            </Tooltip>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-lg text-gray-900">{city.name}</h3>
                <p className="text-sm text-gray-600">
                  Population: <span className="font-semibold">{city.population.toLocaleString()}</span>
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Legend Overlay */}
      <div className="absolute bottom-6 right-6 z-[1000] bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-200 pointer-events-none">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Map Legend</h4>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm"></div>
            <span className="text-sm text-gray-700 font-medium">US City</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full shadow-sm"></div>
            <span className="text-sm text-gray-700 font-medium">Hovered City</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-violet-500 rounded-full shadow-sm animate-pulse"></div>
            <span className="text-sm text-gray-700 font-medium">Selected City</span>
          </div>
        </div>
      </div>
    </div>
  );
}
