import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Linkedin, Radio } from 'lucide-react';
import { CONTACT_INFO } from '../../constants';
import AlienText from '../UI/AlienText';

const PhaseTransmission: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center z-10 max-w-lg w-full bg-black/80 border border-cyan-500/30 p-8 md:p-12 backdrop-blur-xl rounded-sm relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse" />
      
      <Radio className="w-12 h-12 text-cyan-400 mb-6 animate-pulse" />
      
      <h2 className="text-3xl font-alien text-white mb-2">
        <AlienText text="TRANSMISSION FINALE" />
      </h2>
      <p className="text-gray-400 font-code text-sm mb-8">
        Le canal est ouvert. L'Architecte attend votre signal.
      </p>

      <div className="w-full space-y-4">
        <a 
          href={CONTACT_INFO.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-4 w-full p-4 border border-white/10 hover:border-blue-500 hover:bg-blue-900/20 transition-all group"
        >
          <Facebook className="text-gray-400 group-hover:text-blue-500" />
          <span className="font-alien text-sm tracking-wider">FACEBOOK_UPLINK</span>
        </a>

        <a 
          href={CONTACT_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-4 w-full p-4 border border-white/10 hover:border-cyan-400 hover:bg-cyan-950/30 transition-all group"
        >
          <Linkedin className="text-gray-400 group-hover:text-cyan-400" />
          <span className="font-alien text-sm tracking-wider">LINKEDIN/COMMLINK</span>
        </a>
      </div>

      <div className="mt-12 pt-8 border-t border-white/5 w-full">
        <p className="text-[10px] text-gray-600 font-code">
          PROTOCOL_V9 // IAMDUMONDE SYSTEMS // END_OF_LINE
        </p>
      </div>
    </motion.div>
  );
};

export default PhaseTransmission;