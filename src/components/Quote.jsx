import React from 'react';
import { motion } from 'framer-motion';

const Quote = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden flex items-center justify-center">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10 w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="relative glass-dark p-12 md:p-16 rounded-3xl box-glow">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-6xl text-amber-500 font-serif opacity-50">"</div>
          <blockquote className="text-3xl md:text-5xl italic text-slate-200 leading-snug font-['Cinzel'] tracking-wide">
            Success is not a good teacher,<br/>failure makes you humble.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-amber-500"></div>
            <cite className="text-xl md:text-2xl text-amber-400 font-black tracking-widest uppercase not-italic">Shah Rukh Khan</cite>
            <div className="h-[1px] w-12 bg-amber-500"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Quote;
