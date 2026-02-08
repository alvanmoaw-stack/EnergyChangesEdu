import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Zap, Power } from 'lucide-react';

const MiniSimulation = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <section className="py-24 bg-white dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Simulasi Mini: Lampu Pijar</h2>
        
        <div className="max-w-4xl mx-auto glass-card p-12 rounded-[3rem] flex flex-col items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
            
            {/* Visual Column */}
            <div className="flex flex-col items-center justify-center space-y-8">
              <div className="relative">
                {/* Glow Effect */}
                {isOn && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.2 }}
                    className="absolute inset-0 bg-yellow-400/30 rounded-full blur-3xl"
                  ></motion.div>
                )}
                
                <motion.div
                  animate={isOn ? { y: [0, -5, 0] } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="relative z-10"
                >
                  <Lightbulb 
                    className={`w-40 h-40 transition-colors duration-500 ${
                      isOn ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-700'
                    }`} 
                  />
                </motion.div>
              </div>

              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${isOn ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className="font-mono text-sm uppercase tracking-widest text-gray-500">
                  Status: {isOn ? 'Energi Mengalir' : 'Sirkuit Terputus'}
                </span>
              </div>
            </div>

            {/* Info Column */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold dark:text-white hover-gradient-text cursor-default">Mari Eksperimen!</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Klik saklar di bawah untuk mengalirkan energi listrik ke lampu. Perhatikan bagaimana energi berubah bentuk saat saklar dinyalakan.
              </p>
              
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold mb-4 flex items-center gap-2 dark:text-gray-200">
                  <Zap className="w-5 h-5 text-primary" />
                  Transformasi Terjadi:
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <span className={`w-2 h-2 rounded-full transition-colors ${isOn ? 'bg-primary' : 'bg-gray-300'}`}></span>
                    Energi Listrik ➔ Cahaya
                  </li>
                  <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                    <span className={`w-2 h-2 rounded-full transition-colors ${isOn ? 'bg-orange-500' : 'bg-gray-300'}`}></span>
                    Energi Listrik ➔ Panas
                  </li>
                </ul>
              </div>

              <button
                onClick={() => setIsOn(!isOn)}
                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-xl transition-all shadow-lg active:scale-95 ${
                  isOn 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-primary hover:bg-primary-dark text-white'
                }`}
              >
                <Power className="w-6 h-6" />
                {isOn ? 'Matikan Saklar' : 'Nyalakan Saklar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MiniSimulation;
