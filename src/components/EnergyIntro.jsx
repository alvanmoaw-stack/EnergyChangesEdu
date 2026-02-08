import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Beaker, Wind, Sun, ArrowDown } from 'lucide-react';
import energyData from '../data/energy.json';

const iconMap = {
  Flame: Flame,
  Zap: Zap,
  Beaker: Beaker,
  Wind: Wind,
  Sun: Sun,
  ArrowDown: ArrowDown,
};

const EnergyIntro = () => {
  return (
    <section id="materi" className="py-24 bg-white dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Mengenal Jenis Energi</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {energyData.map((energy, index) => {
            const IconComponent = iconMap[energy.icon];
            return (
              <motion.div
                key={energy.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-3xl relative overflow-hidden group transition-all"
              >
                {/* Background Decoration */}
                <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
                
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gray-50 dark:bg-gray-800 ${energy.color}`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 dark:text-white hover-gradient-text">{energy.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {energy.description}
                </p>
                
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
                  className="text-sm font-bold text-primary flex items-center gap-2 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-2"
                >
                  Pelajari Lebih Lanjut <span className="text-xl">&rarr;</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EnergyIntro;
