import React, { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { Coordinates } from '../types';

interface MapControllerProps {
  coordinates: Coordinates;
}

const MapController: React.FC<MapControllerProps> = ({ coordinates }) => {
  const map = useMap();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Force a resize calculation to ensure tiles load if container size changed
    map.invalidateSize();
    
    // Clear any pending timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Skip animation on first render to avoid "double jump"
    if (isFirstRender.current) {
      isFirstRender.current = false;
      map.setView([coordinates.lat, coordinates.lng], 9);
      return;
    }

    // Direct FlyTo animation (Zoom In only)
    // We skip the zoom-out step to avoid tile loading artifacts
    map.flyTo([coordinates.lat, coordinates.lng], 9, {
      duration: 2.5,
      easeLinearity: 0.25,
    });

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [coordinates, map]);

  return null;
};

export default MapController;