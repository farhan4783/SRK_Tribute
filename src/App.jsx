import React, { useEffect, useState } from 'react';
import { loadSlim } from '@tsparticles/slim';
import Particles from '@tsparticles/react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import Narrative from './components/Narrative';
import PhotoGallery from './components/PhotoGallery';
import VideoGallery from './components/VideoGallery';
import Timeline from './components/Timeline';
import Characters from './components/Characters';
import Achievements from './components/Achievements';
import Quote from './components/Quote';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [init, setInit] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  
  // Custom scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    loadSlim().then(() => setInit(true));

    const mouseMove = e => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      transition: { type: "tween", ease: "backOut", duration: 0.1 }
    }
  };

  const particlesOptions = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push",
        },
        onHover: {
          enable: true,
          mode: "grab",
        },
      },
      modes: {
        push: {
          quantity: 3,
        },
        grab: {
          distance: 140,
          links: {
            opacity: 0.8,
            color: "#fbbf24"
          }
        },
      },
    },
    particles: {
      color: {
        value: ["#fbbf24", "#f59e0b", "#d97706"], // Gold colors
      },
      links: {
        color: "#f59e0b",
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1.5,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: true,
        speed: 1.2,
        straight: false,
      },
      number: {
        density: {
          enable: true,
        },
        value: 100, // Slightly more particles
      },
      opacity: {
        value: { min: 0.2, max: 0.8 },
        animation: {
          enable: true,
          speed: 1,
          sync: false,
        }
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 4 },
        animation: {
          enable: true,
          speed: 2,
          sync: false
        }
      },
      shadow: {
        enable: true,
        color: "#fbbf24",
        blur: 15
      }
    },
    detectRetina: true,
  };

  return (
    <div className="min-h-screen bg-black relative selection:bg-amber-500/30 selection:text-amber-200 cursor-none">
      
      {/* Custom Animated Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-amber-500 pointer-events-none z-[100] hidden md:block"
        variants={variants}
        animate="default"
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-amber-400 pointer-events-none z-[100] hidden md:block shadow-[0_0_10px_rgba(251,191,36,0.8)]"
        animate={{ x: mousePosition.x - 4, y: mousePosition.y - 4 }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600 origin-left z-50 shadow-[0_0_15px_rgba(251,191,36,0.8)]"
        style={{ scaleX }}
      />

      {/* Floating Audio Player */}
      <AudioPlayer />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-80 z-0 pointer-events-none"></div>
      
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          className="absolute inset-0 z-0 pointer-events-none"
        />
      )}
      
      <div className="relative z-10 w-full">
        <Header />
        <Narrative />
        <PhotoGallery />
        <VideoGallery />
        <Characters />
        <Timeline />
        <Achievements />
        <Quote />
        <Footer />
      </div>
    </div>
  );
}

export default App;
