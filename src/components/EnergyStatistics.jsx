import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Database, Globe, Zap, Timer, TriangleAlert } from 'lucide-react';

const EnergyStatistics = () => {
    const [selectedDensity, setSelectedDensity] = useState(0);

    // Dynamic data for educational purposes (approximate global stats)
    const energyMix = [
        { label: "Bahan Bakar Fosil", value: 80, color: "bg-orange-500", detail: "Minyak, Gas, Batubara" },
        { label: "Energi Terbarukan", value: 15, color: "bg-green-500", detail: "Surya, Angin, Air" },
        { label: "Nuklir", value: 5, color: "bg-blue-500", detail: "Uranium" },
    ];

    const reserves = [
        { label: "Minyak Bumi", years: 50, icon: Timer, color: "text-red-500" },
        { label: "Gas Alam", years: 52, icon: Timer, color: "text-orange-500" },
        { label: "Batubara", years: 133, icon: Timer, color: "text-amber-600" },
        { label: "Matahari", years: "5 Miliar+", icon: Globe, color: "text-yellow-500" },
    ];

    const densities = [
        { label: "Kayu", density: "15 MJ/kg", scale: 1 },
        { label: "Batu Bara", density: "24 MJ/kg", scale: 1.6 },
        { label: "Minyak Bumi", density: "45 MJ/kg", scale: 3 },
        { label: "Uranium (Nuklir)", density: "3.900.000 MJ/kg", scale: 260000 },
        { label: "Materi Murni (E=mc²)", density: "90.000.000.000 MJ/kg", scale: 6000000000 },
    ];

    return (
        <section id="statistik" className="py-24 bg-gray-50 dark:bg-neutral-dark overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Statistik Energi Dunia
                    </motion.h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Bagaimana kondisi energi kita saat ini? Mari kita lihat statistik cadangan energi bumi dan potensi luar biasa yang tersimpan dalam materi.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Global Energy Mix */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-[2.5rem]"
                    >
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 dark:text-white">
                            <Globe className="text-primary w-6 h-6" />
                            Sumber Energi Dunia Saat Ini
                        </h3>
                        <div className="space-y-6">
                            {energyMix.map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-bold dark:text-gray-200">{item.label}</span>
                                        <span className="text-sm font-bold text-primary">{item.value}%</span>
                                    </div>
                                    <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${item.value}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            className={`h-full ${item.color}`}
                                        />
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex gap-3">
                            <TriangleAlert className="text-yellow-500 shrink-0 w-5 h-5" />
                            <p className="text-xs text-yellow-700 dark:text-yellow-200">
                                80% energi dunia masih bergantung pada sumber fosil yang akan habis suatu saat nanti.
                            </p>
                        </div>
                    </motion.div>

                    {/* Energy Reserves */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 rounded-[2.5rem]"
                    >
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 dark:text-white">
                            <Database className="text-secondary w-6 h-6" />
                            Estimasi Sisa Cadangan
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {reserves.map((item, idx) => (
                                <motion.div 
                                    key={idx}
                                    whileHover={{ y: -5 }}
                                    className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm"
                                >
                                    <item.icon className={`w-8 h-8 ${item.color} mb-4`} />
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase mb-1">{item.label}</p>
                                    <p className="text-2xl font-black dark:text-white tracking-tighter">
                                        {item.years} <span className="text-sm">Thn</span>
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Density Comparison Table/Chart */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card p-8 rounded-[2.5rem]"
                >
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-2 dark:text-white text-center justify-center">
                        <Zap className="text-yellow-500 w-6 h-6" />
                        Kepadatan Energi: Mengapa Sumber Materi Berbeda?
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {densities.map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedDensity(idx)}
                                className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center text-center ${
                                    selectedDensity === idx 
                                    ? 'border-primary bg-primary/5 shadow-lg scale-105' 
                                    : 'border-transparent bg-white dark:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
                                }`}
                            >
                                <span className="text-sm font-bold dark:text-gray-200 mb-2">{item.label}</span>
                                <span className={`text-xs font-black ${selectedDensity === idx ? 'text-primary' : 'text-gray-400'}`}>
                                    {item.density}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="flex-1">
                                <h4 className="font-bold text-lg mb-2 dark:text-white">Kesimpulan Kepadatan</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {selectedDensity === 4 ? 
                                        "E=mc² membuktikan bahwa 1kg 'Materi Murni' mengandung energi yang setara dengan jutaan ton bahan bakar fosil. Inilah mengapa perubahan energi di tingkat atom jauh lebih besar daripada pembakaran kimia biasa." : 
                                        `1 kg ${densities[selectedDensity].label} mengandung sekitar ${densities[selectedDensity].density}. Dibandingkan kayu, ini ${densities[selectedDensity].scale}x lebih padat secara energi.`
                                    }
                                </p>
                            </div>
                            <div className="px-8 py-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                                <div className="text-center">
                                    <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Skala Perbandingan</p>
                                    <p className="text-3xl font-black text-primary">
                                        {densities[selectedDensity].scale.toLocaleString()}x
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default EnergyStatistics;
