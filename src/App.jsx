import React from 'react';
import { Zap } from 'lucide-react';
import HeroSection from './components/HeroSection';
import EnergyIntro from './components/EnergyIntro';
import EnergyGallery from './components/EnergyGallery';
import EnergyTransformation from './components/EnergyTransformation';
import EnergyStatistics from './components/EnergyStatistics';
import MiniSimulation from './components/MiniSimulation';
import QuizSection from './components/QuizSection';
import FunFacts from './components/FunFacts';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation / Header Utilities */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20 shadow-2xl transition-all hover:bg-white/70 dark:hover:bg-gray-800/70">
        <div className="flex items-center gap-2 pr-4 border-r border-gray-200 dark:border-gray-700">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-sm font-bold tracking-tight dark:text-white uppercase">energy changes</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#materi" className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">MATERI</a>
          <a href="#statistik" className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">STATISTIK</a>
          <a href="#kuis" className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">KUIS</a>
          <DarkModeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>
      </nav>

      <main>
        <HeroSection isDarkMode={isDark} />
        <EnergyIntro />
        <EnergyGallery />
        <EnergyTransformation />
        <EnergyStatistics />
        <MiniSimulation />
        <QuizSection />
        <FunFacts />
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
