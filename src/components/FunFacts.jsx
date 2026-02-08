import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, RefreshCw } from 'lucide-react';
import funFacts from '../data/funfacts.json';

const FunFacts = () => {
  const [index, setIndex] = useState(0);

  const nextFact = () => {
    setIndex((prev) => (prev + 1) % funFacts.length);
  };

  useEffect(() => {
    // Randomize initial fact
    setIndex(Math.floor(Math.random() * funFacts.length));
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-neutral-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Tahukah Kamu?</h2>
        
        <div className="max-w-xl mx-auto py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="glass-card p-12 rounded-[2rem] text-center relative border-primary/20"
            >
              {/* Decorative Icon */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-2xl border-4 border-white dark:border-gray-800">
                <Lightbulb className="w-10 h-10 text-white fill-white" />
              </div>

              <p className="text-2xl font-medium text-gray-800 dark:text-gray-100 italic leading-relaxed mb-10 mt-6">
                "{funFacts[index]}"
              </p>

              <button
                onClick={nextFact}
                className="flex items-center gap-2 mx-auto px-6 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-primary font-bold hover:bg-primary hover:text-white transition-all group"
              >
                <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                Fakta Selanjutnya
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
