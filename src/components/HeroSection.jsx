import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Zap, ChevronRight } from 'lucide-react';

const HeroSection = ({ isDarkMode }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Background Gradient
  const dayColors = [
    "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)", // Day
    "linear-gradient(135deg, #fed7aa 0%, #fb923c 100%)", // Sunset
    "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)"  // Night
  ];

  const nightColors = [
    "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)", // Start dark
    "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)", // Deeper
    "linear-gradient(135deg, #020617 0%, #0f172a 100%)"  // Midnight
  ];

  const background = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isDarkMode ? nightColors : dayColors
  );

  // Celestial Positions
  const celestialY = useTransform(smoothProgress, [0, 1], ["20%", "150%"]);
  const celestialX = useTransform(smoothProgress, [0, 1], ["80%", "50%"]);
  
  // Sun/Moon Appearances
  const sunOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const moonOpacity = useTransform(smoothProgress, [0.4, 1], [0, 1]);

  return (
    <motion.section 
      ref={containerRef}
      style={{ background }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500"
    >
      {/* Sun Element (Only in Light Mode phase) */}
      {!isDarkMode && (
        <motion.div
          style={{ 
            top: celestialY, 
            left: celestialX,
            backgroundColor: "#fcd34d",
            boxShadow: "0px 0px 60px rgba(252, 211, 77, 0.5)",
            x: "-50%",
            opacity: sunOpacity
          }}
          className="absolute w-32 h-32 md:w-56 md:h-56 rounded-full blur-2xl z-0 pointer-events-none"
        />
      )}

      {/* Moon Element (In Dark Mode OR Light Mode night phase) */}
      <motion.div
        style={{ 
          top: isDarkMode ? "20%" : celestialY, 
          right: isDarkMode ? "15%" : "20%",
          opacity: isDarkMode ? 1 : moonOpacity,
          x: "50%"
        }}
        className="absolute w-24 h-24 md:w-40 md:h-40 rounded-full bg-slate-100 shadow-[0_0_50px_rgba(255,255,255,0.3)] blur-xl z-0 pointer-events-none"
      >
        <div className="absolute top-4 left-6 w-6 h-6 bg-slate-200/50 rounded-full blur-sm"></div>
        <div className="absolute bottom-6 right-8 w-8 h-8 bg-slate-200/50 rounded-full blur-sm"></div>
        <div className="absolute top-1/2 left-4 w-4 h-4 bg-slate-200/50 rounded-full blur-sm"></div>
      </motion.div>

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 backdrop-blur-md text-gray-800 dark:text-white font-medium mb-6 border border-white/20 shadow-sm">
            <Zap className="w-4 h-4 fill-yellow-400 text-yellow-500" />
            <span>Energi Itu Kekal & Selalu Berubah</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white drop-shadow-sm">
            Energi Tidak Hilang,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-secondary animate-gradient bg-[length:200%_200%]">
              Tapi Berubah Bentuk
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            Selamat datang di laboratorium visual tentang perubahan energi. Jelajahi bagaimana dunia bergerak dan bekerja melalui transformasi energi yang menakjubkan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#materi" className="btn-primary group">
              Jelajahi Materi
              <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
              className="btn-secondary group"
            >
              Tanya EnergyBot
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-24" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,81.1,121.3,71.17,181.82,67.36,242.34,63.55,273.68,65,321.39,56.44Z" className="fill-white dark:fill-neutral-dark opacity-100 transition-colors duration-300"></path>
        </svg>
      </div>
    </motion.section>
  );
};

export default HeroSection;
