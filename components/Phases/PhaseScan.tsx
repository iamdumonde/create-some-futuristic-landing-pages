import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Activity, Zap, Lock } from 'lucide-react';
import AlienText from '../UI/AlienText';
import { ScanResult } from '../../types';

interface PhaseScanProps {
  onComplete: (result: ScanResult) => void;
}

const PhaseScan: React.FC<PhaseScanProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for up, -1 for down
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'FAIL'>('IDLE');
  const requestRef = useRef<number>(0);
  const speedRef = useRef(1.5); // Vitesse de l'oscillation

  // Animation loop for the gauge
  const animate = () => {
    if (isLocked) return;

    setProgress((prev) => {
      let next = prev + speedRef.current * direction;
      if (next >= 100) {
        next = 100;
        setDirection(-1);
      } else if (next <= 0) {
        next = 0;
        setDirection(1);
      }
      return next;
    });
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [direction, isLocked]);

  const handleSync = () => {
    if (isLocked) return;

    // Target zone is between 80% and 95%
    if (progress >= 80 && progress <= 98) {
      setStatus('SUCCESS');
      setIsLocked(true);
      
      // Generate a mock result based on "reflexes"
      setTimeout(() => {
        onComplete({
          archetype: "Synchronisateur Quantique",
          resonance: Math.floor(progress),
          description: "Vos réflexes neuronaux indiquent une capacité exceptionnelle à saisir les opportunités critiques."
        });
      }, 1500);

    } else {
      setStatus('FAIL');
      speedRef.current += 0.5; // Make it harder
      setAttempts(prev => prev + 1);
      
      // Reset visual feedback after a moment
      setTimeout(() => setStatus('IDLE'), 500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center max-w-md w-full px-6 z-10"
    >
      <div className="mb-8 text-center">
        <h2 className="text-2xl md:text-3xl font-alien text-white mb-2 drop-shadow-lg">
          <AlienText text="CALIBRAGE REQUIS" delay={0} />
        </h2>
        <p className="text-gray-400 font-code text-sm">
          Synchronisez votre fréquence neurale. Cliquez lorsque la jauge est dans la zone <span className="text-cyan-400">CYAN</span>.
        </p>
      </div>

      {/* The Game UI Container - iPhone Glass Style */}
      <div className="relative w-full h-80 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 overflow-hidden">
        
        {/* Success Overlay */}
        {status === 'SUCCESS' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 bg-cyan-500/20 backdrop-blur-sm flex flex-col items-center justify-center"
          >
            <Lock className="w-16 h-16 text-cyan-200 mb-4" />
            <h3 className="text-2xl font-alien text-white">ACCÈS AUTORISÉ</h3>
          </motion.div>
        )}

        {/* Fail Overlay Effect */}
        {status === 'FAIL' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-20 bg-red-500/30 pointer-events-none"
          />
        )}

        {/* The Gauge */}
        <div className="relative w-16 h-full bg-gray-900/80 rounded-full border border-white/5 overflow-hidden">
          {/* Target Zone */}
          <div className="absolute top-[2%] left-0 w-full h-[18%] bg-cyan-500/30 border-y border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.4)] z-10">
             <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 text-[10px] text-cyan-400 font-code whitespace-nowrap">TARGET LOCK</span>
          </div>

          {/* Moving Bar */}
          <div 
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-purple-900 via-purple-500 to-white transition-transform duration-75 ease-linear shadow-[0_0_30px_rgba(168,85,247,0.6)]"
            style={{ height: '100%', transform: `translateY(${100 - progress}%)` }}
          >
            <div className="w-full h-2 bg-white blur-[2px] absolute top-0" />
          </div>
        </div>

        {/* Stats */}
        <div className="absolute top-6 right-6 flex flex-col items-end font-code text-xs text-gray-500">
          <span>FREQ: {progress.toFixed(1)}Hz</span>
          <span>ATTEMPTS: {attempts}</span>
        </div>
      </div>

      {/* Action Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleSync}
        disabled={isLocked}
        className={`mt-8 w-full py-4 rounded-xl backdrop-blur-md border font-alien tracking-widest text-lg transition-all shadow-lg ${
          status === 'FAIL' 
            ? 'bg-red-500/20 border-red-500/50 text-red-200' 
            : 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]'
        }`}
      >
        {status === 'FAIL' ? 'ERREUR - RÉESSAYER' : isLocked ? 'INITIALISATION...' : 'SYNCHRONISER'}
      </motion.button>

    </motion.div>
  );
};

export default PhaseScan;