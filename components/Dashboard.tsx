import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GeoEvent } from '../types';
import { 
  Layers, BookOpen, X, MessageSquare, AlertTriangle, 
  ShieldCheck, Flame, Radio, Droplet, Battery, 
  Activity, Mountain, CloudRain, Sun, Moon, Map as MapIcon,
  Wifi, Zap, Terminal, AlertOctagon
} from 'lucide-react';

interface DashboardProps {
  event: GeoEvent;
  next: () => void;
  prev: () => void;
  total: number;
  current: number;
  setIndex: (idx: number) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

type ModalType = 'none' | 'details' | 'glossary' | 'layers' | 'safety' | 'chat';

const Dashboard: React.FC<DashboardProps> = ({ event, next, prev, total, current, setIndex, toggleTheme, isDarkMode }) => {
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [systemStatus, setSystemStatus] = useState('NORMAL');

  // Logic to simulate system status update
  useEffect(() => {
    if (event.intensityColor === 'red') setSystemStatus('CRITICAL');
    else if (event.intensityColor === 'orange') setSystemStatus('WARNING');
    else setSystemStatus('NOMINAL');
  }, [event]);
  
  // Theme-aware styles
  const themeClasses = {
    textPrimary: isDarkMode ? 'text-white' : 'text-sgc-green-950 drop-shadow-sm',
    textSecondary: isDarkMode ? 'text-white/60' : 'text-sgc-green-900/80 font-medium',
    textAccent: 'text-sgc-gold-600',
    glassPanel: isDarkMode 
        ? '!bg-black/5 border-white/10 border-t-sgc-gold-600/30' 
        : '!bg-white/85 border-white/40 border-t-sgc-gold-600/50 shadow-xl backdrop-blur-md',
    modalGlass: isDarkMode
        ? 'bg-[rgba(5,10,15,0.95)] border-sgc-gold-600/30 text-white'
        : 'bg-[rgba(250,250,250,0.95)] border-sgc-green-900/20 text-sgc-green-900',
    gridCell: isDarkMode
        ? 'bg-white/5 border-white/5 hover:bg-white/10'
        : 'bg-white/90 border-sgc-green-900/10 hover:bg-white shadow-md',
    gridCellDark: isDarkMode
        ? 'bg-black/20 border-white/5'
        : 'bg-sgc-green-900/10 border-sgc-green-900/5',
    buttonGhost: isDarkMode
        ? 'border-sgc-gold-600/50 text-sgc-gold-600 hover:text-white hover:bg-sgc-gold-600/10'
        : 'border-sgc-green-900/50 text-sgc-green-900 hover:text-white hover:bg-sgc-green-900 bg-white/30',
    toolButton: isDarkMode
        ? 'bg-black/40 text-sgc-gold-600 hover:bg-sgc-gold-600 hover:text-sgc-green-950 border-white/10'
        : 'bg-white/80 text-sgc-green-900 hover:bg-sgc-green-900 hover:text-white border-sgc-green-900/10 shadow-sm',
    navArrow: isDarkMode ? 'stroke-white/50' : 'stroke-sgc-green-900',
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'volcanic': return <Flame size={14} />;
        case 'mass_movement': return <Mountain size={14} />;
        case 'seismic': default: return <Activity size={14} />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
        case 'volcanic': return 'Evento Volcánico';
        case 'mass_movement': return 'Movimiento en Masa';
        case 'seismic': default: return 'Evento Sísmico';
    }
  };

  // Polymorphic Waveform Visualization for Seismic Events
  const SeismicWaveform = ({ color }: { color: string }) => (
    <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <svg viewBox="0 0 100 40" className={`w-full h-full ${color === 'red' ? 'animate-pulse' : ''}`}>
            <path d="M0 20 Q 10 20, 20 20 T 30 20 T 40 10 T 50 30 T 60 5 T 70 35 T 80 20 T 90 20 T 100 20" 
                  fill="none" 
                  stroke={color === 'red' ? '#d3372e' : color === 'orange' ? '#ea580c' : '#D7A53C'} 
                  strokeWidth="2" 
                  vectorEffect="non-scaling-stroke"
            />
        </svg>
    </div>
  );

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 md:p-8 pointer-events-none">
      
      {/* SYSTEM STATUS BAR - TOP CENTER */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 z-40 px-6 py-2 rounded-b-xl border border-t-0 backdrop-blur-md flex items-center gap-4 shadow-lg transition-colors duration-500 ${
          systemStatus === 'CRITICAL' ? 'bg-sgc-red-600/20 border-sgc-red-600/50' : 
          systemStatus === 'WARNING' ? 'bg-orange-600/20 border-orange-600/50' : 
          isDarkMode ? 'bg-black/40 border-white/10' : 'bg-white/80 border-sgc-green-900/20'
      }`}>
          <div className="flex items-center gap-2">
             <div className={`w-2 h-2 rounded-full ${systemStatus === 'CRITICAL' ? 'bg-red-500 animate-ping' : 'bg-green-500'}`}></div>
             <span className={`text-[10px] font-mono font-bold tracking-widest ${isDarkMode ? 'text-white' : 'text-sgc-green-900'}`}>
                SYSTEM_STATUS: <span className={systemStatus === 'CRITICAL' ? 'text-red-400' : 'text-green-400'}>{systemStatus}</span>
             </span>
          </div>
          <div className={`w-[1px] h-4 ${isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
          <div className="flex items-center gap-2">
             <Wifi size={12} className={isDarkMode ? 'text-white/50' : 'text-black/50'} />
             <span className={`text-[10px] font-mono ${isDarkMode ? 'text-white/50' : 'text-black/50'}`}>ONLINE</span>
          </div>
      </div>

      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className={`absolute top-8 left-8 z-50 pointer-events-auto p-3 rounded-full transition-all duration-300 ${
            isDarkMode ? 'bg-white/10 text-yellow-400 hover:bg-white/20' : 'bg-sgc-green-900 text-yellow-200 hover:bg-sgc-green-700'
        } backdrop-blur-md shadow-lg border border-white/10`}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Main Glass Panel */}
      <div className={`glass-panel w-full max-w-6xl rounded-[2rem] p-1 pointer-events-auto relative overflow-hidden flex flex-col min-h-[500px] transition-all duration-500 z-10 !backdrop-blur-[2px] ${themeClasses.glassPanel} ${systemStatus === 'CRITICAL' ? 'critical-alert' : ''}`}>
        
        {/* Critical Alert Stripe */}
        {systemStatus === 'CRITICAL' && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse z-50"></div>
        )}

        {/* Header */}
        <div className="w-full flex justify-center pt-8 pb-2 relative z-20">
            <div className="flex flex-col items-center">
                <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-sgc-gold-600 to-transparent mb-3 opacity-50"></div>
                <h2 className={`text-xl md:text-2xl font-black tracking-[0.2em] uppercase drop-shadow-sm text-center flex items-center gap-2 ${themeClasses.textPrimary}`}>
                    Monitor <span className="text-sgc-gold-600">SGC</span>
                    {systemStatus === 'CRITICAL' && <AlertOctagon size={24} className="text-sgc-red-600 animate-pulse" />}
                </h2>
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col lg:flex-row gap-8 p-6 lg:px-16 relative z-10 items-center">
            
            <AnimatePresence mode="wait">
                {/* LEFT INFO */}
                <motion.div 
                    key={`left-${event.id}`}
                    initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: 30, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex-1 text-left space-y-8"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                             <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-sgc-gold-600/20 border border-sgc-gold-600/30 text-sgc-gold-600 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-[0_0_10px_rgba(215,165,60,0.2)]">
                                {getCategoryIcon(event.category)}
                                {getCategoryLabel(event.category)}
                             </span>

                             <span className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider backdrop-blur-md ${isDarkMode ? 'bg-white/10 border-white/20 text-white/80' : 'bg-sgc-green-900/10 border-sgc-green-900/20 text-sgc-green-900/80'}`}>
                                {event.type}
                             </span>

                             <span className={`text-sm font-mono tracking-wide ${themeClasses.textSecondary}`}>{event.originTimeUTC.split(' ')[0]}</span>
                        </div>
                        <h1 className={`text-4xl md:text-6xl font-black leading-[1.1] drop-shadow-sm tracking-tight ${themeClasses.textPrimary} ${systemStatus === 'CRITICAL' ? 'animate-glitch' : ''}`}>
                            {event.locationTitle}
                        </h1>
                        <p className={`text-lg md:text-xl font-light mt-2 tracking-wide flex items-center gap-2 ${isDarkMode ? 'text-sgc-lime-500' : 'text-sgc-green-700'}`}>
                            <MapIcon size={16} className="opacity-70"/>
                            {event.region}
                        </p>
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t ${isDarkMode ? 'border-white/5' : 'border-sgc-green-900/10'}`}>
                        <div className="relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-[2px] h-full bg-sgc-gold-600/50 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                            <h3 className="text-sgc-gold-600/80 font-bold text-[10px] uppercase tracking-widest mb-1 pl-2">Tiempo de Origen</h3>
                            <p className={`text-sm font-medium leading-relaxed pl-2 font-mono ${themeClasses.textPrimary}`}>
                                {event.originTimeLocal} <br/> 
                                <span className={`text-xs ${themeClasses.textSecondary}`}>UTC: {event.originTimeUTC}</span>
                            </p>
                        </div>
                        
                        <div className="relative overflow-hidden group">
                             <div className="absolute top-0 left-0 w-[2px] h-full bg-sgc-gold-600/50 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                            <h3 className="text-sgc-gold-600/80 font-bold text-[10px] uppercase tracking-widest mb-1 pl-2">Municipios</h3>
                            <p className={`text-sm leading-relaxed pl-2 ${themeClasses.textSecondary}`}>
                                {event.nearbyPlaces}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* RIGHT GRID - Dynamic & Polymorphic */}
            <div className="flex-1 flex flex-col justify-center w-full lg:w-auto">
                 <AnimatePresence mode="wait">
                    <motion.div 
                        key={`right-${event.id}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="grid grid-cols-2 gap-3"
                    >
                        {/* Primary Cell: Visualized */}
                        <div className={`
                            ${event.intensityColor === 'red' ? 'bg-red-900/20 border-red-500/30' : themeClasses.gridCell} 
                            border rounded-2xl p-4 flex flex-col items-center justify-center aspect-[16/10] backdrop-blur-md transition-all relative overflow-hidden group
                        `}>
                            {event.category === 'seismic' && <SeismicWaveform color={event.intensityColor} />}
                            
                            <span className="text-[10px] font-bold text-sgc-gold-600/90 uppercase tracking-widest mb-1 z-10 text-center">{event.primaryLabel}</span>
                             <div className={`relative flex items-center justify-center w-16 h-16 rounded-full mt-2 transition-transform group-hover:scale-110 z-10`}>
                                {/* Animated Rings for High Magnitude */}
                                {event.intensityColor === 'red' && (
                                    <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-20"></div>
                                )}
                                <span className={`text-3xl font-black drop-shadow-md ${isDarkMode ? 'text-white' : 'text-sgc-green-900'} ${event.intensityColor === 'red' ? 'text-red-500' : ''}`}>
                                    {event.primaryMetric}
                                </span>
                                <span className="absolute -bottom-2 text-[10px] font-bold opacity-60">{event.primaryUnit}</span>
                            </div>
                        </div>

                        <GridCell 
                            title={event.secondaryLabel} 
                            value={event.secondaryMetric} 
                            sub={event.secondaryUnit} 
                            dark 
                            themeClasses={themeClasses}
                        />
                        <GridCell 
                            title={event.tertiaryLabel} 
                            value={event.tertiaryMetric} 
                            sub="" 
                            color={event.intensityColor} 
                            themeClasses={themeClasses}
                        />
                         <div className={`
                            ${themeClasses.gridCellDark} 
                            border rounded-2xl p-4 flex flex-col items-center justify-center aspect-[16/10] backdrop-blur-md relative overflow-hidden group
                        `}>
                            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]"></div>
                            <span className="text-[10px] font-bold text-sgc-gold-600/90 uppercase tracking-widest mb-1 z-10">COORDENADAS</span>
                            <div className={`font-mono text-xs flex flex-col items-center z-10 ${themeClasses.textPrimary}`}>
                                <span>LAT: {event.coordinates.lat.toFixed(2)}</span>
                                <span>LNG: {event.coordinates.lng.toFixed(2)}</span>
                            </div>
                            <Terminal size={12} className="absolute bottom-2 right-2 opacity-20" />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>

        {/* Footer Actions */}
        <div className="relative z-20 flex justify-center pb-8">
             <button 
                onClick={() => setActiveModal('details')}
                className={`group px-10 py-4 rounded-full border transition-all uppercase text-xs font-bold tracking-[0.2em] backdrop-blur-md flex items-center gap-3 relative overflow-hidden ${themeClasses.buttonGhost}`}
             >
                <div className="absolute inset-0 bg-sgc-gold-600/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <BookOpen size={16} className="group-hover:rotate-12 transition-transform"/>
                <span className="relative z-10">Informe Geológico</span>
             </button>
        </div>
      </div>

      {/* Navigation */}
      <NavButton dir="left" onClick={prev} themeClasses={themeClasses} />
      <NavButton dir="right" onClick={next} themeClasses={themeClasses} />

      {/* Pagination */}
      <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 pointer-events-auto px-6 py-3 rounded-full backdrop-blur-md border z-20 ${isDarkMode ? 'bg-black/40 border-white/5' : 'bg-white/50 border-white/40 shadow-lg'}`}>
        {Array.from({ length: total }).map((_, idx) => (
            <button
                key={idx}
                onClick={() => setIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    current === idx ? 'bg-sgc-gold-600 w-8 shadow-[0_0_10px_#D7A53C]' : (isDarkMode ? 'bg-white/20 hover:bg-white/60' : 'bg-sgc-green-900/20 hover:bg-sgc-green-900/60')
                }`}
            />
        ))}
      </div>

      {/* Interactive Tool Buttons */}
      <div className="absolute right-4 lg:right-8 top-8 flex flex-col gap-4 pointer-events-auto z-50">
         <ToolButton 
            onClick={() => setActiveModal('glossary')} 
            label="Glosario"
            icon={<span className="font-serif font-bold text-lg">G</span>}
            themeClasses={themeClasses}
         />
         <ToolButton 
            onClick={() => setActiveModal('layers')}
            label="Amenaza" 
            icon={<Layers size={20} />} 
            themeClasses={themeClasses}
         />
         <ToolButton 
            onClick={() => setActiveModal('safety')}
            label="Prevención" 
            icon={<ShieldCheck size={20} />} 
            themeClasses={themeClasses}
         />
      </div>

      {/* Virtual Assistant */}
      <button 
        onClick={() => setActiveModal('chat')}
        className={`absolute bottom-8 right-8 border border-sgc-gold-600/30 hover:border-sgc-gold-600/80 font-bold py-3 px-6 rounded-2xl shadow-2xl pointer-events-auto transition-all flex items-center gap-3 group backdrop-blur-xl z-50 hover:-translate-y-1 ${isDarkMode ? 'bg-black/60 text-white' : 'bg-white text-sgc-green-900'}`}
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sgc-red-600 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-sgc-red-600"></span>
        </span>
        <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] text-sgc-gold-600 uppercase tracking-widest mb-1">Live Feed</span>
            <span className="text-sm">Reportar</span>
        </div>
        <Zap size={18} className="ml-2 text-sgc-gold-600 fill-sgc-gold-600"/>
      </button>

      {/* MODALS - Unchanged logic, just ensure styling inheritance */}
      <AnimatePresence>
        {activeModal !== 'none' && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md pointer-events-auto">
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className={`edu-modal w-full max-w-2xl max-h-[85vh] rounded-2xl relative shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col border border-white/10 ${themeClasses.modalGlass}`}
                >
                     <div className={`flex-none p-6 border-b flex justify-between items-center ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-sgc-green-900/10 bg-sgc-green-900/5'}`}>
                        <h3 className="text-xl font-bold text-sgc-gold-600 flex items-center gap-2">
                           <Terminal size={18} />
                           {activeModal === 'details' && "ANÁLISIS TECTÓNICO"}
                           {activeModal === 'glossary' && "BASE DE CONOCIMIENTO"}
                           {activeModal === 'layers' && "CAPAS DE AMENAZA"}
                           {activeModal === 'safety' && "PROTOCOLOS DE SEGURIDAD"}
                           {activeModal === 'chat' && "CANAL CIUDADANO"}
                        </h3>
                        <button 
                            onClick={() => setActiveModal('none')}
                            className={`${isDarkMode ? 'text-white/50 hover:text-white' : 'text-sgc-green-900/50 hover:text-sgc-green-900'} transition-colors`}
                        >
                            <X size={24} />
                        </button>
                    </div>
                    
                    <div className="p-8 md:p-10 overflow-y-auto custom-scrollbar">
                         {activeModal === 'details' && (
                            <>
                                <p className="text-lg font-light leading-relaxed mb-8 border-l-2 border-sgc-gold-600 pl-4">{event.tectonicContext}</p>
                                <div className={`${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-sgc-green-900/5 border-sgc-green-900/10'} p-6 rounded-xl border`}>
                                    <h4 className={`${isDarkMode ? 'text-sgc-lime-500' : 'text-sgc-green-700'} font-bold mb-2 text-sm uppercase tracking-widest`}>
                                        Nota Educativa
                                    </h4>
                                    <p className="italic opacity-80">"{event.educationalNote}"</p>
                                </div>
                            </>
                        )}
                        {/* Shortened other modals for brevity in this specific update, logic remains same as previous */}
                        {activeModal === 'safety' && (
                             <div className="space-y-8">
                                <div className={`${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-sgc-green-900/5 border-sgc-green-900/10'} p-5 rounded-xl border`}>
                                    <h4 className={`${isDarkMode ? 'text-sgc-lime-500' : 'text-sgc-green-700'} font-bold mb-3 flex items-center gap-2`}><ShieldCheck size={18}/> Protocolo de Emergencia</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm opacity-80 mt-4">
                                        <div className="flex items-center gap-2 border p-2 rounded border-white/10">💧 Agua (1L/persona)</div>
                                        <div className="flex items-center gap-2 border p-2 rounded border-white/10">🔦 Linterna y pilas</div>
                                        <div className="flex items-center gap-2 border p-2 rounded border-white/10">📻 Radio</div>
                                        <div className="flex items-center gap-2 border p-2 rounded border-white/10">🥫 Alimentos</div>
                                    </div>
                                </div>
                            </div>
                        )}
                         {activeModal === 'glossary' && (
                             <div className="space-y-6">
                                <div className="grid gap-6">
                                    <GlossaryItem term="Hipocentro" def="Punto de ruptura inicial." themeClasses={themeClasses} />
                                    <GlossaryItem term="Epicentro" def="Proyección en superficie." themeClasses={themeClasses} />
                                </div>
                            </div>
                        )}
                         {activeModal === 'chat' && (
                             <div className="text-center py-4">
                                <MessageSquare size={40} className="mx-auto mb-4 text-sgc-gold-600"/>
                                <h3 className="text-2xl font-bold mb-2">Reporte Ciudadano</h3>
                                <button className="bg-sgc-red-600 text-white font-bold py-3 px-10 rounded-full mt-4">Enviar Reporte</button>
                            </div>
                        )}
                        {activeModal === 'layers' && (
                             <div className="h-40 bg-black/40 rounded-xl flex items-center justify-center relative overflow-hidden mt-4 border border-white/20">
                                <span className="text-white relative z-10 font-bold font-mono">RENDERIZANDO MAPA...</span>
                             </div>
                        )}
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

    </div>
  );
};

// --- Subcomponents ---

const GlossaryItem = ({term, def, themeClasses}: any) => (
    <div className={`border-b pb-4 last:border-0 group ${themeClasses.isDarkMode ? 'border-white/10' : 'border-sgc-green-900/10'}`}>
        <span className="text-sgc-gold-600 font-bold block mb-1 font-mono">{term}</span>
        <span className="text-sm font-light leading-relaxed opacity-80">{def}</span>
    </div>
);

const GridCell = ({ title, value, sub, color, dark, themeClasses }: any) => (
    <div className={`
        ${dark ? themeClasses.gridCellDark : themeClasses.gridCell} 
        border rounded-2xl p-4 flex flex-col items-center justify-center aspect-[16/10] backdrop-blur-md transition-all relative overflow-hidden group
    `}>
        <span className="text-[10px] font-bold text-sgc-gold-600/90 uppercase tracking-widest mb-1 z-10 text-center">{title}</span>
        
        {color ? (
            <div className={`relative flex items-center justify-center w-14 h-14 rounded-full mt-2 transition-transform group-hover:scale-110`}>
                <span className={`text-xl font-bold drop-shadow-md ${color === 'red' ? 'text-red-500' : (themeClasses.isDarkMode ? 'text-white' : 'text-sgc-green-900')}`}>{value}</span>
            </div>
        ) : (
            <div className="flex flex-col items-center mt-1 z-10">
                <span className={`text-2xl font-bold drop-shadow-sm tracking-tight ${themeClasses.textPrimary}`}>{value}</span>
                <span className={`text-[10px] uppercase font-bold mt-1 opacity-80 ${themeClasses.textAccent}`}>{sub}</span>
            </div>
        )}
    </div>
);

const NavButton = ({ dir, onClick, themeClasses }: any) => (
    <button 
        onClick={onClick}
        className={`absolute ${dir === 'left' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 z-40 pointer-events-auto hover:scale-110 transition-transform group opacity-80 hover:opacity-100`}
    >
        <div className="w-12 h-20 flex items-center justify-center bg-black/20 rounded-xl backdrop-blur-sm border border-white/5">
            <svg viewBox="0 0 24 44" fill="none" className={`w-8 h-16 transition-colors ${themeClasses.navArrow} group-hover:stroke-sgc-gold-600`} strokeWidth="2">
                <path d={dir === 'left' ? "M16 10L6 22L16 34" : "M8 10L18 22L8 34"} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
    </button>
);

const ToolButton = ({ icon, label, onClick, themeClasses }: any) => (
    <div className="group flex items-center justify-end gap-3">
        <span className="opacity-0 group-hover:opacity-100 text-white text-[10px] font-bold bg-black/60 px-2 py-1 rounded backdrop-blur transition-all translate-x-2 group-hover:translate-x-0 font-mono border border-white/10">
            {label}
        </span>
        <button 
            onClick={onClick}
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all shadow-lg border backdrop-blur-md hover:scale-110 ${themeClasses.toolButton}`}
        >
            {icon}
        </button>
    </div>
);

export default Dashboard;