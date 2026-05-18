import React from 'react';
import { motion } from 'motion/react';

interface CharacterProps {
  action: 'idle' | 'kick' | 'celebrate' | 'sad';
}

export default function BichoCR7({ action }: CharacterProps) {
  // Simple stylized character using SVG/CSS
  return (
    <div className="relative w-32 h-48 flex flex-col items-center">
      {/* Celebration Text logic can go here if needed */}
      {action === 'celebrate' && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-16 text-4xl font-black text-white italic drop-shadow-lg"
        >
          SIUUUUU!
        </motion.div>
      )}

      {/* Head */}
      <motion.div 
        className="w-10 h-10 bg-[#ffdbac] rounded-full relative z-10"
        animate={action === 'celebrate' ? { y: [0, -10, 0] } : {}}
      >
        {/* Hair */}
        <div className="absolute top-0 w-full h-4 bg-slate-900 rounded-t-full" />
      </motion.div>

      {/* Body / Shirt */}
      <motion.div 
        className="w-16 h-20 bg-red-600 rounded-t-xl relative -mt-1 shadow-inner flex flex-col items-center justify-center"
        animate={action === 'kick' ? { rotate: [-10, 20, 0] } : {}}
      >
        <span className="text-white text-xs font-bold leading-none">CR</span>
        <span className="text-white text-lg font-bold leading-none">7</span>
      </motion.div>

      {/* Arms */}
      <motion.div 
        className="absolute left-4 top-12 w-4 h-12 bg-red-600 rounded-full origin-top -z-10"
        animate={
          action === 'celebrate' ? { rotate: -150, x: -10 } : 
          action === 'kick' ? { rotate: 45 } : {}
        }
      />
      <motion.div 
        className="absolute right-4 top-12 w-4 h-12 bg-red-600 rounded-full origin-top -z-10"
        animate={
          action === 'celebrate' ? { rotate: 150, x: 10 } : 
          action === 'kick' ? { rotate: -45 } : {}
        }
      />

      {/* Legs */}
      <div className="flex gap-4 -mt-1">
        <motion.div 
          className="w-5 h-14 bg-white border-t-8 border-red-600 rounded-b-lg origin-top"
          animate={
            action === 'kick' ? { rotate: [0, 60, -20] } : 
            action === 'celebrate' ? { y: [0, -20, 0] } : {}
          }
          transition={{ duration: 0.5 }}
        />
        <motion.div 
          className="w-5 h-14 bg-white border-t-8 border-red-600 rounded-b-lg origin-top"
          animate={action === 'celebrate' ? { y: [0, -20, 0] } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        />
      </div>
    </div>
  );
}
