import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../../constants';
import { ScanResult } from '../../types';
import AlienText from '../UI/AlienText';
import * as Icons from 'lucide-react';

interface PhaseRevelationProps {
  scanResult: ScanResult | null;
  onNext: () => void;
}

const PhaseRevelation: React.FC<PhaseRevelationProps> = ({ scanResult, onNext }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const requestRef = useRef<number>(0);
  const speedRef = useRef(0.001); // Base rotation speed

  // Configuration du système solaire
  const ORBIT_CENTER_Y = -140; // Remonte le système solaire pour laisser plus de place à la carte
  const ORBIT_RADIUS_X = 350;  // Largeur de l'orbite
  const ORBIT_RADIUS_Y = 90;   // Hauteur/Inclinaison de l'orbite
  const CARD_TOP_Y = 160;      // Position verticale du haut de la carte

  // Mouse interaction for subtle rotation control
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse X from -1 to 1
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      setMouseX(normX);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation Loop
  const animate = () => {
    // Rotation speed influenced by mouse position (interactive physics)
    const targetSpeed = isHovering ? 0.0002 : 0.0015 + (mouseX * 0.001);
    speedRef.current += (targetSpeed - speedRef.current) * 0.05; // Smooth acceleration
    
    setRotation((prev) => (prev + speedRef.current) % (Math.PI * 2));
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isHovering, mouseX]);

  // 3D Position Calculator
  const getPosition = (index: number, total: number, currentRotation: number) => {
    const angle = (index / total) * Math.PI * 2 + currentRotation;
    
    const x = Math.cos(angle) * ORBIT_RADIUS_X;
    const z = Math.sin(angle) * ORBIT_RADIUS_X; // Z determines depth
    const y = Math.sin(angle) * ORBIT_RADIUS_Y + ORBIT_CENTER_Y;

    // Perspective calculations
    const scale = (z + 800) / 800; // Objects closer (z > 0) are larger
    const opacity = Math.max(0.2, (z + 600) / 900); 
    const blur = z < -50 ? Math.abs(z) / 20 : 0; // Blur objects in background
    const zIndex = Math.floor(z + 1000);

    return { x, y, z, scale, opacity, blur, zIndex, angle };
  };

  // Calculate positions for rendering
  const positions = SERVICES.map((_, i) => getPosition(i, SERVICES.length, rotation));
  const activePos = positions[activeIndex];

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center relative overflow-hidden perspective-1000 bg-black">
      
      {/* --- ATMOSPHERE & HUD --- */}
      <div className="absolute inset-0 pointer-events-none">
         {/* Grid Floor */}
         <div className="absolute bottom-0 left-[-50%] right-[-50%] h-[50vh] bg-[linear-gradient(0deg,transparent_0%,rgba(6,182,212,0.1)_100%)] [mask-image:linear-gradient(to_bottom,transparent,black)]" />
         
         {/* Rotating Rings Background */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vh] h-[120vh] border border-cyan-900/10 rounded-full animate-[spin_120s_linear_infinite]" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] border border-dashed border-purple-900/10 rounded-full animate-[spin_90s_linear_infinite_reverse]" />
      </div>

      {/* --- 3D SCENE CONTAINER --- */}
      <div className="relative w-full max-w-6xl h-[80vh] flex items-center justify-center">
        
        {/* 1. ORBIT TRACK (Visual Guide) */}
        <svg className="absolute overflow-visible opacity-20 pointer-events-none" style={{ top: '50%', left: '50%', transform: `translate(-50%, -50%) translateY(${ORBIT_CENTER_Y}px)` }}>
          <ellipse 
            cx="0" cy="0" 
            rx={ORBIT_RADIUS_X} ry={ORBIT_RADIUS_Y} 
            fill="none" stroke="#06b6d4" strokeWidth="1" 
            strokeDasharray="10 5"
          />
        </svg>

        {/* 2. CONNECTING LASER BEAM */}
        {/* Connects the active planet (x,y) to the top of the card (0, CARD_TOP_Y) */}
        <svg className="absolute overflow-visible pointer-events-none z-10" style={{ top: '50%', left: '50%' }}>
          <defs>
            <linearGradient id="beamGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(6,182,212,0)" />
              <stop offset="20%" stopColor="rgba(6,182,212,0.8)" />
              <stop offset="80%" stopColor="rgba(6,182,212,0.8)" />
              <stop offset="100%" stopColor="rgba(6,182,212,0)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path 
            d={`M ${activePos.x} ${activePos.y} C ${activePos.x} ${activePos.y + 100}, 0 ${CARD_TOP_Y - 100}, 0 ${CARD_TOP_Y}`}
            stroke="url(#beamGradient)" 
            strokeWidth="2"
            fill="none"
            filter="url(#glow)"
            className="transition-all duration-75 ease-linear"
          />
          {/* Contact point on planet */}
          <circle cx={activePos.x} cy={activePos.y} r="4" fill="#06b6d4" className="animate-ping" />
          {/* Contact point on card */}
          <circle cx="0" cy={CARD_TOP_Y} r="3" fill="#06b6d4" />
        </svg>

        {/* 3. THE CORE (SINGULARITY) */}
        <div 
          className="absolute z-20 flex items-center justify-center pointer-events-none" 
          style={{ transform: `translateY(${ORBIT_CENTER_Y}px)` }}
        >
          <div className="relative">
             {/* Black Hole Core */}
             <div className="w-32 h-32 rounded-full bg-black shadow-[0_0_100px_rgba(6,182,212,0.6),inset_0_0_40px_rgba(0,0,0,1)] z-20 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
                <Icons.Cpu className="w-12 h-12 text-cyan-200 animate-pulse drop-shadow-[0_0_10px_cyan]" />
             </div>
             
             {/* Accretion Disks */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] rounded-full border-4 border-t-cyan-500 border-r-transparent border-b-cyan-500 border-l-transparent animate-[spin_4s_linear_infinite] blur-[2px] opacity-80 mix-blend-screen" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] rounded-full border-2 border-purple-500/50 border-dashed animate-[spin_10s_linear_infinite_reverse]" />
             
             {/* Polar Energy Jets */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[600px] bg-gradient-to-b from-transparent via-cyan-200 to-transparent blur-md opacity-40" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[2px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent blur-xl" />
          </div>
        </div>

        {/* 4. PLANETS (SERVICES) */}
        {SERVICES.map((service, index) => {
          const pos = positions[index];
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const IconComponent = (Icons as any)[service.icon] || Icons.Box;
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={service.id}
              className="absolute flex flex-col items-center justify-center cursor-pointer"
              style={{
                top: '50%', left: '50%',
                x: pos.x, y: pos.y,
                scale: pos.scale,
                opacity: pos.opacity,
                zIndex: pos.zIndex,
                filter: `blur(${pos.blur}px)`,
              }}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
               {/* Planet Orb */}
               <div className={`relative transition-all duration-300 ${isActive ? 'scale-125' : 'hover:scale-110'}`}>
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 rounded-full blur-md transition-colors duration-300 ${isActive ? 'bg-cyan-400' : 'bg-purple-900/50'}`} />
                  
                  {/* Physical Orb */}
                  <div className={`w-16 h-16 rounded-full border flex items-center justify-center backdrop-blur-sm shadow-2xl transition-all duration-300
                     ${isActive 
                       ? 'bg-black border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.6)]' 
                       : 'bg-gray-900/80 border-white/10 hover:border-white/40'
                     }`}
                  >
                     <IconComponent className={`w-6 h-6 ${isActive ? 'text-cyan-200' : 'text-gray-400'}`} />
                  </div>

                  {/* Label (Only visible if close/active) */}
                  <div className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap transition-opacity duration-300 ${isActive || pos.z > 100 ? 'opacity-100' : 'opacity-0'}`}>
                     <span className="text-[10px] font-alien tracking-widest text-cyan-100 bg-black/50 px-2 py-0.5 rounded border border-cyan-500/20">
                        {service.alienName.split(' ')[0]}
                     </span>
                  </div>
               </div>
            </motion.div>
          );
        })}

        {/* 5. INFO CARD (HOLOGRAPHIC INTERFACE) */}
        <div 
           className="absolute w-full max-w-4xl px-4 pointer-events-none md:pointer-events-auto"
           style={{ top: '50%', transform: `translateY(${CARD_TOP_Y}px)` }}
        >
           <AnimatePresence mode="wait">
             <motion.div
               key={activeIndex}
               initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
               animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
               exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
               transition={{ duration: 0.4, ease: "easeOut" }}
               className="relative bg-black/70 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.8)]"
             >
                {/* Card Top Decoration (Receiver) */}
                <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-32 h-[2px] bg-cyan-500 shadow-[0_0_10px_cyan]" />

                <div className="p-6 md:p-8 relative z-10">
                   {/* Header */}
                   <div className="flex justify-between items-start mb-4">
                      <div>
                         <h2 className="text-2xl md:text-3xl font-alien text-white mb-1 tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                           <AlienText text={SERVICES[activeIndex].humanName} speed={20} />
                         </h2>
                         <div className="flex items-center gap-3 text-cyan-500 font-code text-xs tracking-[0.2em]">
                            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                            SYSTEM ID: {SERVICES[activeIndex].id.toUpperCase()}_V9
                         </div>
                      </div>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {React.createElement((Icons as any)[SERVICES[activeIndex].icon], { className: "w-10 h-10 text-cyan-600 opacity-50" })}
                   </div>

                   {/* Divider */}
                   <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mb-6" />

                   {/* Content Grid */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      
                      {/* Left Column: Description */}
                      <div className="space-y-4">
                         <h3 className="text-xs font-alien text-gray-500 uppercase tracking-widest">Analyse du Module</h3>
                         <p className="text-gray-300 text-sm leading-relaxed font-light border-l-2 border-cyan-900/50 pl-4 min-h-[80px]">
                           {SERVICES[activeIndex].description}
                         </p>
                         
                         {/* Tech Stack Tags */}
                         <div className="pt-4">
                            <h3 className="text-xs font-alien text-gray-500 uppercase tracking-widest mb-2">Stack Technologique</h3>
                            <div className="flex flex-wrap gap-2">
                                {SERVICES[activeIndex].techStack.map(tag => (
                                   <span key={tag} className="text-[10px] uppercase px-2 py-1 bg-cyan-900/20 border border-cyan-500/20 text-cyan-200 rounded font-code">
                                      {tag}
                                   </span>
                                ))}
                            </div>
                         </div>
                      </div>

                      {/* Right Column: Key Features */}
                      <div className="bg-black/40 rounded p-4 border border-white/5">
                         <h3 className="text-xs font-alien text-gray-500 uppercase tracking-widest mb-3">Capacités Opérationnelles</h3>
                         <ul className="space-y-2">
                            {SERVICES[activeIndex].features.map((feature, idx) => (
                              <motion.li 
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + (idx * 0.05) }}
                                className="flex items-start gap-2 text-xs md:text-sm text-gray-400 font-code"
                              >
                                <Icons.CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </motion.li>
                            ))}
                         </ul>
                      </div>
                   </div>
                </div>

                {/* Background Tech Patterns */}
                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] mix-blend-screen" />
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                   {/* Scanlines */}
                   <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,rgba(0,0,0,0.5)_3px)] bg-[size:100%_4px]" />
                </div>
             </motion.div>
           </AnimatePresence>
        </div>

      </div>

      {/* Footer CTA - FIXED BOTTOM RIGHT */}
      <div className="fixed bottom-8 right-8 z-50">
         <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-8 py-4 bg-black overflow-hidden border border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
         >
            {/* Glowing Background */}
            <div className="absolute inset-0 w-full h-full bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-all" />
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 animate-[loading_2s_ease-in-out_infinite]" />
            
            <div className="relative flex items-center gap-3">
               <div className="flex flex-col items-end">
                   <span className="font-alien text-xs tracking-[0.2em] text-cyan-300 group-hover:text-white transition-colors">
                      INITIALISER LA COMMUNION
                   </span>
                   <span className="text-[8px] font-code text-cyan-500/60">CLICK_TO_PROCEED >></span>
               </div>
               <div className="p-2 bg-cyan-500/20 rounded-sm border border-cyan-500/50 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                  <Icons.MessageSquare className="w-5 h-5" />
               </div>
            </div>
         </motion.button>
      </div>
    </div>
  );
};

export default PhaseRevelation;