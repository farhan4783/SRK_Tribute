import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // We create the audio object
    // Using a beautiful dramatic instrumental placeholder for the demo
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/10/25/audio_2448377b21.mp3?filename=cinematic-dramatic-11440.mp3');
    audioRef.current.loop = true;

    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      className={`fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-colors duration-300 ${
        isPlaying ? 'bg-amber-500 text-black shadow-[0_0_25px_rgba(251,191,36,0.5)]' : 'bg-black/50 text-amber-500'
      }`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Sound Waves Animation */}
      <div className="flex items-end justify-center gap-[3px] h-6">
        <motion.div
          className={`w-1 rounded-full ${isPlaying ? 'bg-black' : 'bg-amber-500'}`}
          animate={{ height: isPlaying ? ["8px", "24px", "8px"] : "12px" }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className={`w-1 rounded-full ${isPlaying ? 'bg-black' : 'bg-amber-500'}`}
          animate={{ height: isPlaying ? ["16px", "8px", "20px", "16px"] : "20px" }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
        />
        <motion.div
          className={`w-1 rounded-full ${isPlaying ? 'bg-black' : 'bg-amber-500'}`}
          animate={{ height: isPlaying ? ["12px", "24px", "12px"] : "16px" }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.div
          className={`w-1 rounded-full ${isPlaying ? 'bg-black' : 'bg-amber-500'}`}
          animate={{ height: isPlaying ? ["20px", "12px", "24px", "20px"] : "8px" }}
          transition={{ duration: 1.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
      </div>
    </motion.button>
  );
};

export default AudioPlayer;
