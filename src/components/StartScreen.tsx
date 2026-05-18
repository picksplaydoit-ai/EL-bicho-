import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Play, Info } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen stadium-gradient px-4 text-center">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8"
      >
        <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white drop-shadow-lg">
          BICHO<span className="text-red-500">CR7</span>
          <br />
          <span className="text-3xl md:text-5xl not-italic font-bold text-yellow-400">PENALES DE CALOR</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 mb-8"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
          <Info className="w-6 h-6 text-yellow-400" />
          Instrucciones
        </h2>
        <ul className="text-left space-y-3 text-lg mb-8 text-gray-200">
          <li>⚽ Responde preguntas de termodinámica.</li>
          <li>🎯 Cada respuesta es un penal.</li>
          <li>⚡ Tienes 20 segundos para elegir.</li>
          <li>❤️ ¡Cuidado! Solo tienes 3 balones (vidas).</li>
        </ul>

        <button
          onClick={onStart}
          className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-4 px-8 rounded-full text-2xl flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
        >
          <Play className="fill-current" />
          INICIAR PARTIDO
        </button>
      </motion.div>

      <div className="text-sm text-gray-400">
        Domina el calor y conviértete en Campeón del Mundo
      </div>
    </div>
  );
}
