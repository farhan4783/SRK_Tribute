import React from 'react';
import { motion } from 'framer-motion';

const PhotoGallery = () => {
  const images = [
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg/440px-Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg',
      alt: 'Santro Launch'
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Shah_Rukh_Khan_at_the_DDLJ_20th_Anniversary.jpg/440px-Shah_Rukh_Khan_at_the_DDLJ_20th_Anniversary.jpg',
      alt: 'DDLJ 20th Anniversary'
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Shah_Rukh_Khan_at_the_2018_IIFA_Awards.jpg/440px-Shah_Rukh_Khan_at_the_2018_IIFA_Awards.jpg',
      alt: 'IIFA Awards 2018'
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Shah_Rukh_Khan_at_the_Jawan_premiere.jpg/440px-Shah_Rukh_Khan_at_the_Jawan_premiere.jpg',
      alt: 'Jawan Premiere'
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Shah_Rukh_Khan_with_fans.jpg/440px-Shah_Rukh_Khan_with_fans.jpg',
      alt: 'With Fans'
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Shah_Rukh_Khan_at_the_Pathaan_premiere.jpg/440px-Shah_Rukh_Khan_at_the_Pathaan_premiere.jpg',
      alt: 'Pathaan Premiere'
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-500 uppercase tracking-[0.2em] text-sm">Visuals</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-glow">Gallery of the King</h2>
          <div className="h-0.5 w-24 bg-amber-500 mx-auto mt-6 shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="relative group rounded-xl overflow-hidden glass box-glow cursor-pointer aspect-square"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
              
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transform scale-110 group-hover:scale-125 transition-transform duration-700 ease-out"
              />
              
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500 z-20">
                <div className="h-0.5 w-8 bg-amber-500 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                <p className="text-slate-100 font-bold text-lg tracking-wide uppercase">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
