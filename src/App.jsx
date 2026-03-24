import React, { useEffect, useState } from 'react';
import { loadSlim } from '@tsparticles/slim';
import Particles from '@tsparticles/react';
import Header from './components/Header';
import Narrative from './components/Narrative';
import PhotoGallery from './components/PhotoGallery';
import VideoGallery from './components/VideoGallery';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Quote from './components/Quote';
import Footer from './components/Footer';

function App() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    loadSlim().then(() => setInit(true));
  }, []);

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
    <div className="min-h-screen bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-80 z-0 pointer-events-none"></div>
      
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          className="absolute inset-0 z-0"
        />
      )}
      
      <div className="relative z-10">
        <Header />
        <Narrative />
        <PhotoGallery />
        <VideoGallery />
        <Timeline />
        <Achievements />
        <Quote />
        <Footer />
      </div>
    </div>
  );
}

export default App;
