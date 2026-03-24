import React from 'react';
import { motion } from 'framer-motion';

const Timeline = () => {
  const milestones = [
    {
      year: '1965',
      title: 'Birth',
      description: 'Born on November 2 in New Delhi, India.'
    },
    {
      year: '1988',
      title: 'Debut in Television',
      description: 'Started career with TV series Fauji and Circus.'
    },
    {
      year: '1992',
      title: 'Film Debut',
      description: 'Deewana marked his entry into Bollywood.'
    },
    {
      year: '1995',
      title: 'Blockbuster Success',
      description: 'Dilwale Dulhania Le Jayenge became a cultural phenomenon.'
    },
    {
      year: '2000',
      title: 'Global Recognition',
      description: 'Kuch Kuch Hota Hai solidified his international appeal.'
    },
    {
      year: '2007',
      title: 'French Honor',
      description: 'Received the Legion of Honour from France.'
    },
    {
      year: '2010',
      title: 'Hollywood Venture',
      description: 'My Name Is Khan premiered at Cannes.'
    },
    {
      year: '2023',
      title: 'Jawan',
      description: 'Returned with a blockbuster after 4 years.'
    }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-pink-600/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-pink-500 uppercase tracking-[0.2em] text-sm">Chronology</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow">Career Timeline</h2>
          <div className="h-0.5 w-24 bg-pink-500 mx-auto mt-6 shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-gradient-to-b from-amber-500 via-pink-500 to-transparent h-full rounded-full opacity-60"></div>
          
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              className={`flex flex-col md:flex-row items-start md:items-center mb-12 relative ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-black rounded-full border-4 border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.8)] z-10 mt-6 md:mt-0"></div>
              
              <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right text-left' : 'md:pl-12 text-left'}`}>
                <div className="glass-dark p-6 rounded-2xl hover:scale-105 transition-transform duration-300 group hover:border-pink-500/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/5 to-pink-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  <h3 className="text-4xl font-black text-amber-500/90 mb-1 opacity-50 group-hover:opacity-100 transition-opacity font-['Cinzel']">{milestone.year}</h3>
                  <h4 className="text-xl font-bold text-slate-100 mb-2">{milestone.title}</h4>
                  <p className="text-slate-300 font-light">{milestone.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
