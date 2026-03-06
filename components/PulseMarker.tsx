import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: iconUrl,
    iconRetinaUrl: iconRetinaUrl,
    shadowUrl: shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const createPulseIcon = (color: string) => {
  let colorHex = '#637b31'; // SGC Green 700
  
  if (color === 'yellow') colorHex = '#D7A53C'; // SGC Gold
  if (color === 'orange') colorHex = '#e67e22'; 
  if (color === 'red') colorHex = '#d3372e';    // SGC Red

  // SURGICAL PRECISION CENTERING
  const html = `
    <div style="position: absolute; top: 0; left: 0; width: 0; height: 0;">
      
      <!-- Wave 1 -->
      <div style="
        position: absolute;
        top: 0; left: 0;
        border: 2px solid ${colorHex};
        border-radius: 50%;
        box-shadow: 0 0 15px ${colorHex};
        opacity: 0;
        transform: translate(-50%, -50%);
        animation: seismic-wave 3s infinite ease-out;
      "></div>
      
      <!-- Wave 2 (Delayed) -->
      <div style="
        position: absolute;
        top: 0; left: 0;
        border: 2px solid ${colorHex};
        border-radius: 50%;
        opacity: 0;
        transform: translate(-50%, -50%);
        animation: seismic-wave 3s infinite ease-out;
        animation-delay: 1s;
      "></div>

      <!-- Core Dot -->
      <div style="
        position: absolute;
        top: 0; left: 0;
        width: 16px;
        height: 16px;
        background-color: ${colorHex};
        border: 3px solid white; 
        border-radius: 50%;
        box-shadow: 0 0 20px ${colorHex}, 0 4px 6px rgba(0,0,0,0.3);
        /* Animation handles scale but maintains translate(-50%, -50%) */
        animation: core-pulse 2s infinite;
        z-index: 10;
      "></div>

    </div>
  `;

  return L.divIcon({
    html: html,
    className: 'custom-seismic-marker',
    iconSize: [0, 0], // Zero size container
    iconAnchor: [0, 0], // Anchored exactly at the coordinate
  });
};

interface PulseMarkerProps {
  lat: number;
  lng: number;
  color: 'green' | 'yellow' | 'orange' | 'red';
  label: string;
}

const PulseMarker: React.FC<PulseMarkerProps> = ({ lat, lng, color, label }) => {
  return (
    <Marker position={[lat, lng]} icon={createPulseIcon(color)}>
      <Popup className="glass-popup" offset={[0, -25]}>
        <div className="p-2 min-w-[150px] text-center">
            <span className="font-bold text-sgc-green-900 block border-b border-sgc-gold-600 pb-1 mb-1">{label}</span>
            <div className="flex items-center justify-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-${color === 'yellow' ? 'sgc-gold-600' : 'sgc-red-600'}`}></span>
                <span className="text-xs text-gray-600 uppercase font-semibold">Ubicación</span>
            </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default PulseMarker;