import React from 'react';
import { Zap, Heart, Linkedin, Instagram, Github } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-16">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter dark:text-white uppercase hover-gradient-text cursor-default transition-all duration-300">energy changes</span>
        </div>
        
        <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-10 leading-relaxed">
          Platform edukasi interaktif untuk mempelajari perubahan energi dengan cara yang menyenangkan dan modern. Dirancang khusus untuk eksplorasi Energy Changes.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
          <a href="#materi" className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">MATERI</a>
          <a href="#kuis" className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">KUIS INTERAKTIF</a>
          <a href="#" className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">BERANDA</a>
        </div>

        {/* Creator Card */}
        {/* Creator Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Creator Card 1 (With GitHub) */}
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="glass-card p-6 rounded-3xl border border-white/20 dark:border-gray-700 bg-gradient-to-br from-white/80 to-white/40 dark:from-gray-800/80 dark:to-gray-800/40 shadow-xl backdrop-blur-md h-full">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px] mb-4">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 overflow-hidden">
                    <img 
                      src="/images/irvan.jpg" 
                      alt="Irvan Juliansyah" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://ui-avatars.com/api/?name=Irvan+Juliansyah&background=random&size=128";
                      }}
                    />
                  </div>
                </div>
                
                <h4 className="text-lg font-bold dark:text-white mb-1">Dibuat Oleh</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Irvan Juliansyah</p>
                
                <div className="flex items-center gap-4">
                  <a href="https://www.linkedin.com/in/irvan-juliansyah-69b557396?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/ian4act?igsh=MXBpbjlqNmliN253Zw==" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-600 hover:text-white transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="https://github.com/alvanmoaw-stack" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-800 hover:text-white transition-all duration-300">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Creator Card 2 (Without GitHub) */}
          <div className="transform hover:scale-105 transition-transform duration-300">
            <div className="glass-card p-6 rounded-3xl border border-white/20 dark:border-gray-700 bg-gradient-to-br from-white/80 to-white/40 dark:from-gray-800/80 dark:to-gray-800/40 shadow-xl backdrop-blur-md h-full">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-secondary to-primary p-[2px] mb-4">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 overflow-hidden">
                    <img 
                      src="/images/kabir.jpg" 
                      alt="Mohammad Kabir Hafizd" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://ui-avatars.com/api/?name=Mohammad+Kabir+Hafizd&background=random&size=128";
                      }}
                    />
                  </div>
                </div>
                
                <h4 className="text-lg font-bold dark:text-white mb-1">Dibuat Oleh</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Mohammad Kabir Hafizd</p>
                
                <div className="flex items-center gap-4">
                  <a href="https://www.linkedin.com/in/mohammad-kabir-hafizd-7683123a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/rashesshh?igsh=MXV0bWZ5bzRtcjQzZw==" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-600 hover:text-white transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gray-200 dark:bg-gray-800 mb-10"></div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Education
          </p>
          <p className="text-xs text-gray-500 font-mono">
            &copy; {new Date().getFullYear()} Energy Changes. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
