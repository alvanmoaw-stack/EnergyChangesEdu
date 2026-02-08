import React from 'react';
import { motion } from 'framer-motion';

const energyGalleryData = [
  {
    id: 'thermal',
    title: 'Energi Panas',
    image: '/illustrations/thermal_flat_img_v2_1770574050074.png',
    description: 'Ilustrasi perpindahan panas melalui konveksi dan radiasi.'
  },
  {
    id: 'electrical',
    title: 'Energi Listrik',
    image: '/illustrations/electrical_energy_img_1770573963959.png',
    description: 'Jaringan transmisi daya yang menyalurkan listrik ke kota.'
  },
  {
    id: 'chemical',
    title: 'Energi Kimia',
    image: '/illustrations/chemical_energy_img_1770573981624.png',
    description: 'Energi potensial yang tersimpan dalam baterai dan reaksi kimia.'
  },
  {
    id: 'kinetic',
    title: 'Energi Gerak',
    image: '/illustrations/kinetic_energy_img_1770573999210.png',
    description: 'Turbin angin dan kendaraan dalam gerakan kinetik.'
  },
  {
    id: 'light',
    title: 'Energi Cahaya',
    image: '/illustrations/light_energy_img_1770574015794.png',
    description: 'Foton cahaya yang mendukung kehidupan dan teknologi surya.'
  },
  {
    id: 'potential',
    title: 'Energi Potensial',
    image: '/illustrations/potential_energy_img_1770574030192.png',
    description: 'Energi yang siap dilepaskan dari posisi ketinggian atau simpanan.'
  }
];

const EnergyGallery = () => {
  return (
    <section className="py-24 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold dark:text-white mb-2">Eksplorasi Visual Energi</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto md:mx-0"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Geser atau lihat animasi untuk menjelajahi berbagai bentuk energi.</p>
        </div>
      </div>

      {/* Horizontal Motion Track */}
      <div className="relative group/track">
        <motion.div 
          className="flex gap-10 px-6 py-10"
          animate={{ 
            x: [0, -1600, 0] // Increased range to ensure all cards (including Potential) are seen
          }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "easeInOut", // Smoother transition at the ends
            times: [0, 0.5, 1]
          }}
          style={{ width: "fit-content" }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {/* Card List */}
          {energyGalleryData.map((item, index) => (
            <motion.div
              key={item.id}
              className="flex-shrink-0 w-[320px] md:w-[450px] group relative"
              whileHover={{ y: -15, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="overflow-hidden rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-800 aspect-[4/5] relative bg-gray-50 dark:bg-gray-800 transition-all duration-500 group-hover:shadow-primary/20">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-95 group-hover:brightness-105"
                />
                
                {/* Overlay Card - More refined */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10 transform translate-y-4 group-hover:translate-y-0">
                  <h4 className="text-white text-3xl font-bold mb-3">{item.title}</h4>
                  <p className="text-gray-200 text-sm leading-relaxed mb-4">{item.description}</p>
                  <div className="w-12 h-1 bg-primary rounded-full"></div>
                </div>
                
                {/* Minimalist Badge - Modernized */}
                <div className="absolute top-8 left-8 px-5 py-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/30">
                  <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">{item.title}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Improved Gradient Fades */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white dark:from-gray-900 to-transparent pointer-events-none z-10 hidden md:block"></div>
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white dark:from-gray-900 to-transparent pointer-events-none z-10 hidden md:block"></div>
      </div>
    </section>
  );
};

export default EnergyGallery;
