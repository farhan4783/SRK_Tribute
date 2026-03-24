import React from 'react';
import { motion } from 'framer-motion';

const VideoGallery = () => {
  const videos = [
    {
      id: 'LX6Z3u1t9wE', // Kuch Kuch Hota Hai title song
      title: 'Kuch Kuch Hota Hai - Title Song'
    },
    {
      id: 'G2Y9eFjhx1A', // DDLJ title song
      title: 'Dilwale Dulhania Le Jayenge - Title Song'
    },
    {
      id: 'kJQP7kiw5Fk', // SRK interview
      title: 'Shah Rukh Khan Interview'
    },
    {
      id: 'h1sQ5h8hK8E', // Jawan trailer
      title: 'Jawan Official Trailer'
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-400 uppercase tracking-[0.2em] text-sm">Media</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow-neon text-white">Video Gallery</h2>
          <div className="h-0.5 w-24 bg-blue-500 mx-auto mt-6 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              className="glass p-2 rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-500 box-glow"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative pt-[56.25%] rounded-xl overflow-hidden">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4 text-center">
                <p className="text-slate-200 font-semibold tracking-wide">{video.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
