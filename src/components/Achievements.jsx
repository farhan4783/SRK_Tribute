import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Achievements = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-cyan-500 uppercase tracking-[0.2em] text-sm">Milestones</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow-neon text-white">Achievements</h2>
          <div className="h-0.5 w-24 bg-cyan-500 mx-auto mt-6 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            className="glass-dark p-8 rounded-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <svg className="w-24 h-24 text-cyan-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 01.993.883L11 3v1.077a5.002 5.002 0 013.91 3.593l.036.14.032.146a1 1 0 01-1.93.52l-.004-.016a3.002 3.002 0 00-2.434-2.183l-.11-.016V8.12a5.003 5.003 0 012.35 6.942l-.048.082a1 1 0 01-1.742-.992l.024-.04a3.002 3.002 0 00-1.078-3.793l-.106-.065V15a1 1 0 01-1.993.117L9 15v-4.66a5.003 5.003 0 01-2.35-6.941l.048-.083a1 1 0 011.742.991l-.024.041a3.002 3.002 0 001.078 3.793l.106.065V5a1 1 0 01.883-.993L10 4V3a1 1 0 011-1z" clipRule="evenodd"/></svg>
            </div>
            
            <h3 className="text-3xl font-black mb-6 text-cyan-400 uppercase tracking-widest font-['Cinzel']">Awards</h3>
            
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white text-glow-neon"><AnimatedCounter to={14} /></span>
              <span className="text-cyan-400 font-bold uppercase tracking-widest text-sm">Filmfare</span>
            </div>

            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start gap-3"><span className="text-cyan-500 mt-1">✦</span> Including 8 Best Actor wins</li>
              <li className="flex items-start gap-3"><span className="text-cyan-500 mt-1">✦</span> Padma Shri Awardee</li>
              <li className="flex items-start gap-3"><span className="text-cyan-500 mt-1">✦</span> Honorary Doctorates</li>
            </ul>
          </motion.div>

          <motion.div
            className="glass-dark p-8 rounded-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden border border-amber-500/20 hover:border-amber-500/50"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <svg className="w-24 h-24 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/></svg>
            </div>

            <h3 className="text-3xl font-black mb-6 text-amber-400 uppercase tracking-widest font-['Cinzel']">Movies</h3>
            
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white text-glow"><AnimatedCounter to={100} suffix="+" /></span>
              <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">Films</span>
            </div>

            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start gap-3"><span className="text-amber-500 mt-1">✦</span> Dilwale Dulhania Le Jayenge</li>
              <li className="flex items-start gap-3"><span className="text-amber-500 mt-1">✦</span> My Name Is Khan</li>
              <li className="flex items-start gap-3"><span className="text-amber-500 mt-1">✦</span> Pathaan & Jawan Blockbusters</li>
            </ul>
          </motion.div>

          <motion.div
            className="glass-dark p-8 rounded-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden border border-pink-500/20 hover:border-pink-500/50"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <svg className="w-24 h-24 text-pink-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/></svg>
            </div>

            <h3 className="text-3xl font-black mb-6 text-pink-400 uppercase tracking-widest font-['Cinzel']">Value</h3>
            
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white" style={{textShadow: "0 0 20px rgba(236,72,153,0.5)"}}><AnimatedCounter to={600} suffix="M" /></span>
              <span className="text-pink-400 font-bold uppercase tracking-widest text-sm">Net Worth</span>
            </div>

            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start gap-3"><span className="text-pink-500 mt-1">✦</span> Legion of Honour (France)</li>
              <li className="flex items-start gap-3"><span className="text-pink-500 mt-1">✦</span> Time 100 Most Influential</li>
              <li className="flex items-start gap-3"><span className="text-pink-500 mt-1">✦</span> Global Icon Asian Award</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
