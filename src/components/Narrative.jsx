import React from 'react';
import { motion } from 'framer-motion';

const Narrative = () => {
  return (
    <section className="py-24 px-4 max-w-5xl mx-auto relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-amber-600/10 blur-[100px] rounded-full pointer-events-none z-0"></div>
      
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="text-amber-500 uppercase tracking-[0.2em] text-sm">The Story</span>
        <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow">The Journey</h2>
        <div className="h-0.5 w-24 bg-amber-500 mx-auto mt-6 shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
      </motion.div>

      <div className="space-y-12 relative z-10">
        <motion.div
          className="glass-dark p-8 md:p-10 rounded-2xl box-glow group"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold font-['Cinzel'] text-xl group-hover:bg-amber-500 group-hover:text-black transition-colors duration-500">
              01
            </div>
            <h3 className="text-3xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors duration-300">Early Life</h3>
          </div>
          <p className="text-lg leading-relaxed text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
            Born on November 2, 1965, in New Delhi, India, Shah Rukh Khan grew up in a middle-class family. His father, Meer Taj Mohammed Khan, was a freedom fighter, and his mother, Lateef Fatima, was a magistrate. Tragedy struck early when he lost both parents by the age of 25. Despite the hardships, SRK pursued his passion for acting, starting with theater in Delhi. He moved to Mumbai in the late 1980s to chase his Bollywood dreams, initially facing rejections but never giving up.
          </p>
        </motion.div>

        <motion.div
          className="glass-dark p-8 md:p-10 rounded-2xl box-glow group"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold font-['Cinzel'] text-xl group-hover:bg-amber-500 group-hover:text-black transition-colors duration-500">
              02
            </div>
            <h3 className="text-3xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors duration-300">The Rise to Fame</h3>
          </div>
          <p className="text-lg leading-relaxed text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
            SRK's breakthrough came with the 1992 film "Deewana," where he starred opposite Divya Bharati. His charming persona and dance moves captivated audiences. The 1990s saw him dominate Bollywood with romantic blockbusters like "Dilwale Dulhania Le Jayenge" (1995), "Kuch Kuch Hota Hai" (1998), and "Dil Se" (1998). He became known as the "King of Romance," delivering hit after hit and establishing himself as a box office superstar.
          </p>
        </motion.div>

        <motion.div
          className="glass-dark p-8 md:p-10 rounded-2xl box-glow group"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold font-['Cinzel'] text-xl group-hover:bg-amber-500 group-hover:text-black transition-colors duration-500">
              03
            </div>
            <h3 className="text-3xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors duration-300">The Global Icon</h3>
          </div>
          <p className="text-lg leading-relaxed text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
            Beyond Bollywood, Shah Rukh Khan has transcended boundaries. He ventured into Hollywood with films like "My Name Is Khan" (2010) and "Raees" (2017). His philanthropy includes the Meer Foundation, supporting cancer patients. Globally recognized, he's received honors like the Legion of Honour from France and honorary doctorates. SRK's brand value exceeds billions, making him a cultural ambassador for India worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Narrative;
