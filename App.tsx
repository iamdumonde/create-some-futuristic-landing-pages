import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phase, ScanResult } from './types';
import Background from './components/UI/Background';
import Orb from './components/UI/Orb';
import CursorTrail from './components/UI/CursorTrail';
import PhaseInitiation from './components/Phases/PhaseInitiation';
import PhaseScan from './components/Phases/PhaseScan';
import PhaseRevelation from './components/Phases/PhaseRevelation';
import PhaseCommunion from './components/Phases/PhaseCommunion';
import PhaseTransmission from './components/Phases/PhaseTransmission';

// Glitch Overlay Component
const GlitchOverlay = ({ active }: { active: boolean }) => {
  if (!active) return null;
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden flex flex-col">
      {/* Random noise bars */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="w-full bg-cyan-500/50"
          style={{
            height: Math.random() * 20 + 'px',
            marginTop: Math.random() * 100 + 'px',
            transform: `translateX(${Math.random() * 40 - 20}px)`,
            opacity: Math.random(),
          }}
        />
      ))}
      {/* Full screen flash */}
      <div className="absolute inset-0 bg-white/10 mix-blend-difference animate-pulse" />
    </div>
  );
};

const App: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<Phase>(Phase.INITIATION);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isGlitching, setIsGlitching] = useState(false);

  const triggerGlitch = (callback: () => void) => {
    setIsGlitching(true);
    // Play glitch sound effect here if audio was enabled
    setTimeout(() => {
      callback();
      setTimeout(() => setIsGlitching(false), 300); // Glitch continues briefly after phase change
    }, 400); // Duration of pre-transition glitch
  };

  // State machine transitions wrapped in glitch effect
  const nextPhase = () => {
    triggerGlitch(() => {
      switch (currentPhase) {
        case Phase.INITIATION:
          setCurrentPhase(Phase.SCAN);
          break;
        case Phase.SCAN:
          setCurrentPhase(Phase.REVELATION);
          break;
        case Phase.REVELATION:
          setCurrentPhase(Phase.COMMUNION);
          break;
        case Phase.COMMUNION:
          setCurrentPhase(Phase.TRANSMISSION);
          break;
        default:
          break;
      }
    });
  };

  const handleScanComplete = (result: ScanResult) => {
    setScanResult(result);
    setTimeout(() => {
      nextPhase();
    }, 1500);
  };

  return (
    <div className={`relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden p-4 md:p-8 ${isGlitching ? 'glitch-active' : ''}`}>
      <Background />
      <CursorTrail />
      <GlitchOverlay active={isGlitching} />
      
      {/* Ambient UI Elements */}
      <div className="fixed top-4 left-4 md:top-8 md:left-8 text-[10px] md:text-xs text-cyan-500/40 font-code pointer-events-none z-50 mix-blend-screen">
        <p className="animate-pulse">SYS.STATUS: ONLINE</p>
        <p>SECURE_CONN: ENCRYPTED_V9</p>
        <p>PHASE: {currentPhase}</p>
      </div>

      <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 text-[10px] md:text-xs text-right text-purple-500/40 font-code pointer-events-none z-50 mix-blend-screen">
        <p>IAMDUMONDE // ARCHITECT</p>
        <p>LAT: 48.8566 // LON: 2.3522</p>
      </div>

      {/* Central Visual Anchor */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0">
        <Orb phase={currentPhase} />
      </div>

      {/* Phase Content Manager */}
      <AnimatePresence mode="wait">
        {currentPhase === Phase.INITIATION && (
          <PhaseInitiation key="initiation" onStart={nextPhase} />
        )}

        {currentPhase === Phase.SCAN && (
          <PhaseScan key="scan" onComplete={handleScanComplete} />
        )}

        {currentPhase === Phase.REVELATION && (
          <PhaseRevelation key="revelation" scanResult={scanResult} onNext={nextPhase} />
        )}

        {currentPhase === Phase.COMMUNION && (
          <PhaseCommunion key="communion" onNext={nextPhase} />
        )}

        {currentPhase === Phase.TRANSMISSION && (
          <PhaseTransmission key="transmission" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;