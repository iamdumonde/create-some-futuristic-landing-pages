import React from 'react';
import { motion } from 'framer-motion';
import { Phase } from '../../types';

interface OrbProps {
  phase: Phase;
}

const Orb: React.FC<OrbProps> = ({ phase }) => {
  const getVariants = () => {
    switch (phase) {
      case Phase.INITIATION:
        return {
          scale: [1, 1.1, 1],
          rotate: [0, 360],
          opacity: 0.8,
          filter: "hue-rotate(0deg) blur(2px)",
          transition: { duration: 10, repeat: Infinity, ease: "linear" }
        };
      case Phase.SCAN:
        return {
          scale: [1, 1.5, 0.8, 1],
          rotate: [0, -180, 180],
          filter: "hue-rotate(90deg) blur(0px)",
          transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        };
      case Phase.REVELATION:
        return {
          scale: 1.2,
          rotate: 0,
          opacity: 0.3,
          filter: "hue-rotate(180deg) blur(20px)",
          transition: { duration: 1 }
        };
      case Phase.COMMUNION:
        return {
          scale: [1, 1.05, 1],
          opacity: 0.5,
          filter: "hue-rotate(270deg) blur(10px)",
          transition: { duration: 4, repeat: Infinity }
        };
      case Phase.TRANSMISSION:
        return {
          scale: 0.5,
          opacity: 1,
          filter: "hue-rotate(320deg) blur(0px)",
          transition: { duration: 1 }
        };
      default:
        return {};
    }
  };

  return (
    <div className="relative flex justify-center items-center w-64 h-64 md:w-96 md:h-96 mx-auto mb-8 z-0 pointer-events-none">
      {/* Core */}
      <motion.div
        className="absolute w-32 h-32 md:w-48 md:h-48 bg-cyan-500 rounded-full mix-blend-screen"
        animate={getVariants()}
        style={{ boxShadow: "0 0 60px rgba(6,182,212,0.6)" }}
      />
      {/* Outer Ring 1 */}
      <motion.div
        className="absolute w-48 h-48 md:w-72 md:h-72 border border-cyan-500/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      {/* Outer Ring 2 - Reverse */}
      <motion.div
        className="absolute w-60 h-60 md:w-96 md:h-96 border border-purple-500/20 rounded-full border-dashed"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default Orb;