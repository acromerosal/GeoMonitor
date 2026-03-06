export interface Coordinates {
  lat: number;
  lng: number;
}

export type EventCategory = 'seismic' | 'volcanic' | 'mass_movement';

export interface GeoEvent {
  id: string;
  category: EventCategory; // New field to determine rendering logic
  locationTitle: string;
  region: string;
  type: string; // Specific sub-type (e.g., "Sismo Profundo", "Erupción Freática")
  timeAgo: string;
  originTimeLocal: string;
  originTimeUTC: string;
  nearbyPlaces: string;
  
  coordinates: Coordinates;
  intensityColor: 'green' | 'yellow' | 'orange' | 'red';
  
  // Dynamic Metrics (Some are optional depending on category)
  primaryMetric: string | number; // Magnitude / Alert Level / Volume
  primaryLabel: string; // "Magnitud" / "Nivel de Alerta" / "Volumen"
  primaryUnit?: string; // "Mw" / "" / "m³"
  
  secondaryMetric: string | number; // Depth / Column Height / Type
  secondaryLabel: string; // "Profundidad" / "Altura Columna" / "Tipo"
  secondaryUnit?: string; // "km" / "m" / ""
  
  tertiaryMetric: string | number; // Intensity / Status / Trigger
  tertiaryLabel: string; // "Intensidad" / "Estado" / "Detonante"
  
  // Educational Content
  tectonicContext: string;
  educationalNote: string;
}