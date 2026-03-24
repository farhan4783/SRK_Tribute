import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const characters = [
  {
    name: 'Raj / Rahul',
    movies: 'DDLJ, Kuch Kuch Hota Hai',
    type: 'The Romantic Hero',
    description: 'Defined romance for a generation with outstretched arms and a charismatic smile.',
    color: 'from-pink-500 to-rose-400',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg/440px-Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg' // Using generic for placeholder until we find specific ones
  },
  {
    name: 'Don',
    movies: 'Don, Don 2',
    type: 'The Antagonist',
    description: 'Charming, ruthless, and highly intelligent. The ultimate bad guy you root for.',
    color: 'from-amber-500 to-red-600',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Shah_Rukh_Khan_at_the_Jawan_premiere.jpg/440px-Shah_Rukh_Khan_at_the_Jawan_premiere.jpg'
  },
  {
    name: 'Kabir Khan',
    movies: 'Chak De! India',
    type: 'The Coach',
    description: 'A disgraced hockey player seeking redemption through managing the national women\'s team.',
    color: 'from-emerald-400 to-teal-500',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Shah_Rukh_Khan_at_the_2018_IIFA_Awards.jpg/440px-Shah_Rukh_Khan_at_the_2018_IIFA_Awards.jpg'
  },
  {
    name: 'Pathaan / Jawan',
    movies: 'Pathaan, Jawan',
    type: 'The Action Star',
    description: 'A high-octane spy and vigilante fighting for the country with unmatched swag.',
    color: 'from-blue-500 to-cyan-400',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Shah_Rukh_Khan_at_the_Pathaan_premiere.jpg/440px-Shah_Rukh_Khan_at_the_Pathaan_premiere.jpg'
  }
];

const CharacterCard = ({ character, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="perspective-1000 w-full h-[400px] cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 60, damping: 15 }}
      >
        {/* Front of Card */}
        <div className="absolute inset-0 backface-hidden glass rounded-3xl overflow-hidden border border-white/10 group shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-black/40 z-10 transition-opacity duration-300 group-hover:opacity-20"></div>
          <img src={character.image} alt={character.name} className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 w-full p-6 text-left z-20 bg-gradient-to-t from-black via-black/80 to-transparent">
            <h3 className="text-3xl font-black text-white font-['Cinzel']">{character.name}</h3>
            <p className={`text-transparent bg-clip-text bg-gradient-to-r ${character.color} uppercase tracking-widest text-sm font-bold mt-1`}>{character.type}</p>
          </div>
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 backface-hidden rounded-3xl p-8 flex flex-col justify-center items-center text-center rotate-y-180 border border-white/10"
          style={{ background: 'linear-gradient(135deg, rgba(20,20,30,0.9), rgba(10,10,15,0.95))', backdropFilter: 'blur(20px)' }}
        >
          <div className={`w-16 h-1 bg-gradient-to-r ${character.color} mb-6 rounded-full shadow-[0_0_10px_currentColor] opacity-60`}></div>
          <h3 className="text-2xl font-bold text-slate-100 mb-2">{character.movies}</h3>
          <p className="text-slate-300 leading-relaxed font-light">{character.description}</p>
          <div className={`mt-8 px-6 py-2 rounded-full border border-white/20 text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r ${character.color}`}>
            Iconic Persona
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Characters = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-indigo-400 uppercase tracking-[0.2em] text-sm">Versatility</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow-neon text-white">Iconic Avatars</h2>
          <div className="h-0.5 w-24 bg-indigo-500 mx-auto mt-6 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">Hover or interact with the cards to uncover the legacy of his greatest roles.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
          {characters.map((char, i) => (
            <CharacterCard key={i} character={char} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Characters;
