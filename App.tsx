import React, { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { EVENTS } from './constants';
import Dashboard from './components/Dashboard';
import PulseMarker from './components/PulseMarker';
import MapController from './components/MapController';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % EVENTS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + EVENTS.length) % EVENTS.length);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const currentEvent = EVENTS[currentIndex];

  return (
    <div className={`relative w-full h-screen overflow-hidden ${isDarkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
      
      {/* MAP BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
            center={[currentEvent.coordinates.lat, currentEvent.coordinates.lng]} 
            zoom={9} 
            scrollWheelZoom={false} 
            zoomControl={false}
            attributionControl={false}
            style={{ height: '100%', width: '100%', background: isDarkMode ? '#0f172a' : '#f1f5f9' }}
        >
          {/* Dynamic Tiles based on Theme */}
          {isDarkMode ? (
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
          ) : (
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
          )}
          
          <MapController coordinates={currentEvent.coordinates} />
          
          <PulseMarker 
            lat={currentEvent.coordinates.lat} 
            lng={currentEvent.coordinates.lng} 
            color={currentEvent.intensityColor}
            label={currentEvent.locationTitle}
          />
        </MapContainer>
      </div>

      {/* OVERLAY UI */}
      <Dashboard 
        event={currentEvent} 
        next={nextSlide} 
        prev={prevSlide} 
        total={EVENTS.length}
        current={currentIndex}
        setIndex={setCurrentIndex}
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />
      
    </div>
  );
};

export default App;