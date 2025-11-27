import React from 'react';
import { motion } from 'framer-motion';
import AlienText from '../UI/AlienText';

interface PhaseInitiationProps {
  onStart: () => void;
}

const PhaseInitiation: React.FC<PhaseInitiationProps> = ({ onStart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center text-center z-10"
    >
      <h1 className="text-4xl md:text-6xl font-alien mb-4 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
        <AlienText text="PROTOCOLE D'INITIATION" speed={50} />
      </h1>
      
      <div className="max-w-lg mb-12 text-cyan-100/80 font-code text-sm md:text-base leading-relaxed">
        <AlienText 
          text="SIGNAL DÉTECTÉ. ORIGINE INCONNUE. VEUILLEZ CONFIRMER VOTRE NATURE BIOLOGIQUE POUR ACCÉDER À L'INTERFACE DE L'ARCHITECTE." 
          delay={1000} 
          speed={20} 
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.1)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="px-8 py-4 border border-cyan-500 text-cyan-400 font-alien tracking-widest rounded-sm backdrop-blur-md hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 group"
      >
        <span className="group-hover:hidden">INITIALISER LE CONTACT</span>
        <span className="hidden group-hover:block">COMMENCER >></span>
      </motion.button>
    </motion.div>
  );
};

export default PhaseInitiation;