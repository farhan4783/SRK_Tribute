import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <header className="relative min-h-screen flex items-center justify-center py-20 px-4 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/50 to-black z-0"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          className="mb-12 relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-amber-500 blur-3xl opacity-20 animate-pulse"></div>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6e/Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg"
            alt="Shah Rukh Khan"
            className="relative rounded-full w-56 h-56 md:w-80 md:h-80 object-cover shadow-[0_0_50px_rgba(251,191,36,0.5)] border-4 border-amber-500/50"
          />
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-black mb-6 tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 text-glow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          SHAH RUKH KHAN
        </motion.h1>
        
        <motion.div 
          className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent mb-8"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 128, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        <motion.p
          className="text-2xl md:text-4xl mb-6 font-light tracking-widest text-amber-100/90 uppercase"
          initial={{ opacity: 0, letterSpacing: "0px" }}
          animate={{ opacity: 1, letterSpacing: "0.1em" }}
          transition={{ duration: 1.5, delay: 0.6 }}
        >
          The King of Bollywood
        </motion.p>
        
        <motion.p
          className="text-lg md:text-xl lg:text-2xl font-light text-zinc-300 max-w-2xl mt-4 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          The extraordinary journey of a boy from Delhi to the undisputed throne of Indian cinema.
        </motion.p>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-amber-500/70 mb-2">Scroll to explore</span>
        <motion.div 
          className="w-1 h-12 rounded-full bg-gradient-to-b from-amber-400 to-transparent"
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </header>
  );
};

export default Header;
