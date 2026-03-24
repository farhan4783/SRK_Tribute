import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-black/60 backdrop-blur-3xl text-slate-300 py-12 px-4 flex flex-col items-center">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
      
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="mb-8">
          <h2 className="text-3xl font-black text-white font-['Cinzel'] tracking-widest text-glow mb-2">SHAH RUKH KHAN</h2>
          <p className="text-amber-500 text-sm tracking-[0.3em] uppercase">The Last of the Stars</p>
        </div>

        <p className="mb-8 text-lg font-light">
          Discover more about the King on{' '}
          <a
            href="https://en.wikipedia.org/wiki/Shah_Rukh_Khan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 hover:underline transition-all font-medium"
          >
            Wikipedia
          </a>{' '}
          or follow his journey on{' '}
          <a
            href="https://twitter.com/iamsrk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 hover:underline transition-all font-medium"
          >
            X (Twitter)
          </a>.
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-[1px] w-16 bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
          <div className="h-[1px] w-16 bg-white/20"></div>
        </div>

        <p className="text-sm font-light text-slate-500 tracking-wider">
          Built with <span className="text-pink-600 animate-pulse">❤️</span> for endless inspiration.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
