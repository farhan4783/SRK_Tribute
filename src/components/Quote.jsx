import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
  { text: "Success is not a good teacher, failure makes you humble.", author: "Shah Rukh Khan" },
  { text: "Bade bade deshon mein aisi chhoti chhoti baatein hoti rehti hain, Senorita.", author: "Raj (DDLJ)" },
  { text: "Don ko pakadna mushkil hi nahi, namumkin hai.", author: "Don" },
  { text: "Kabhi kabhi kuch jeetne ke liye kuch harna bhi padta hai, aur haar kar jeetne wale ko baazigar kehte hain.", author: "Ajay (Baazigar)" },
  { text: "Picture abhi baaki hai mere dost.", author: "Om Prakash (Om Shanti Om)" },
  { text: "Kehte hain agar kisi cheez ko dil se chaho... to poori kainath use tumse milane ki koshish mein lag jaati hai.", author: "Om Prakash (Om Shanti Om)" },
  { text: "Sattar minute, sattar minute hai tumhare paas...", author: "Kabir Khan (Chak De! India)" }
];

const Quote = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const generateQuote = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * quotes.length);
    } while (nextIndex === currentIndex);
    setCurrentIndex(nextIndex);
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden flex items-center justify-center min-h-[500px]">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10 w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-amber-500 uppercase tracking-[0.2em] text-sm mb-4 block">Words of the King</span>
        <div className="relative glass-dark p-8 md:p-16 rounded-3xl box-glow min-h-[300px] flex flex-col justify-center items-center">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-6xl text-amber-500 font-serif opacity-50 select-none">"</div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full"
            >
              <blockquote className="text-2xl md:text-5xl italic text-slate-200 leading-snug font-['Cinzel'] tracking-wide">
                {quotes[currentIndex].text}
              </blockquote>
              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="h-[1px] w-12 bg-amber-500 opacity-50"></div>
                <cite className="text-lg md:text-xl text-amber-400 font-black tracking-widest uppercase not-italic">
                  {quotes[currentIndex].author}
                </cite>
                <div className="h-[1px] w-12 bg-amber-500 opacity-50"></div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.button
            onClick={generateQuote}
            className="mt-12 px-8 py-3 rounded-full bg-amber-500/10 border border-amber-500/50 text-amber-500 font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(251,191,36,0.3)] hover:shadow-[0_0_25px_rgba(251,191,36,0.6)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Generate Dialogue
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default Quote;
