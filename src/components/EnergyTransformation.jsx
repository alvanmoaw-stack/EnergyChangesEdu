import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sun, Flame, Wind, Lightbulb, Battery, Cpu, ArrowRight } from 'lucide-react';

const transformations = [
  {
    id: 1,
    title: "Energi Listrik ➔ Cahaya",
    from: "Energi Listrik",
    to: "Energi Cahaya",
    iconFrom: Zap,
    iconTo: Lightbulb,
    description: "Elektron yang mengalir melalui filamen atau LED menghasilkan pancaran foton yang kita lihat sebagai cahaya.",
    example: "Lampu, Monitor TV, Smartphone"
  },
  {
    id: 2,
    title: "Energi Kimia ➔ Panas",
    from: "Energi Kimia",
    to: "Energi Panas",
    iconFrom: Battery,
    iconTo: Flame,
    description: "Reaksi kimia dalam bahan bakar atau baterai melepaskan energi kinetik molekuler yang meningkatkan suhu.",
    example: "Lilin menyala, Api unggun, Reaksi baterai"
  },
  {
    id: 3,
    title: "Energi Cahaya ➔ Listrik",
    from: "Energi Cahaya",
    to: "Energi Listrik",
    iconFrom: Sun,
    iconTo: Zap,
    description: "Foton cahaya matahari mengeksitasi elektron pada sel surya untuk menciptakan aliran arus listrik.",
    example: "Panel Surya, Kalkulator Tenaga Surya"
  },
  {
    id: 4,
    title: "Energi Gerak ➔ Listrik",
    from: "Energi Gerak",
    to: "Energi Listrik",
    iconFrom: Wind,
    iconTo: Zap,
    description: "Putaran turbin oleh angin atau air memutar magnet di dalam generator untuk menghasilkan listrik.",
    example: "Pembangkit Listrik Tenaga Angin (PLTB), Dinamo Sepeda"
  }
];

const EnergyTransformation = () => {
  const [selected, setSelected] = useState(transformations[0]);

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Visualisasi Perubahan Energi</h2>
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* List of Transformations */}
          <div className="w-full lg:w-1/3 grid grid-cols-1 gap-4">
            {transformations.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className={`p-6 rounded-2xl text-left border-2 transition-all duration-300 ${
                  selected.id === item.id 
                    ? 'border-primary bg-primary/5 shadow-md scale-105' 
                    : 'border-transparent bg-white dark:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
                }`}
              >
                <span className="font-bold text-lg dark:text-white">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Interactive display */}
          <div className="w-full lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card p-12 rounded-[2rem] flex flex-col items-center text-center"
              >
                <div className="flex items-center justify-center gap-8 mb-12">
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-4 border-2 border-primary/50 animate-pulse">
                      <selected.iconFrom className="w-12 h-12 text-primary" />
                    </div>
                    <p className="font-bold text-sm text-gray-500 uppercase tracking-widest">{selected.from}</p>
                  </div>

                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight className="w-10 h-10 text-gray-400" />
                  </motion.div>

                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mb-4 border-2 border-secondary/50">
                      <selected.iconTo className="w-12 h-12 text-secondary" />
                    </div>
                    <p className="font-bold text-sm text-gray-500 uppercase tracking-widest">{selected.to}</p>
                  </div>
                </div>

                <h3 className="text-3xl font-bold mb-6 dark:text-white hover-gradient-text cursor-default">{selected.title}</h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-8 leading-relaxed">
                  {selected.description}
                </p>
                
                <div className="w-full h-px bg-gray-200 dark:bg-gray-700 mb-8"></div>
                
                <div className="flex flex-col items-center">
                  <span className="text-sm font-semibold text-primary uppercase mb-3">Contoh di Kehidupan Nyata:</span>
                  <p className="text-xl font-medium italic dark:text-gray-200">"{selected.example}"</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnergyTransformation;
