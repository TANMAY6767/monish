'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { key: 'features', id: 'features' },
    { key: 'howItWorks', id: 'how-it-works' },
    { key: 'about', id: 'about' },
    { key: 'contact', id: 'contact' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/80 backdrop-blur-xl shadow-2xl border-b border-white/10'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              X'Immo
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => scrollToSection(link.id)}
                  className="text-slate-200 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded px-2 py-1"
                >
                  {t.nav?.[link.key]}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                    language === 'en'
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('de')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                    language === 'de'
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  DE
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-slate-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 bottom-0 w-64 bg-slate-900/95 backdrop-blur-xl border-l border-white/10 z-50 md:hidden"
      >
        <div className="flex flex-col h-full p-8">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="self-end text-slate-200 hover:text-white mb-8 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded p-2"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => scrollToSection(link.id)}
                className="text-slate-200 hover:text-white text-left transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded px-2 py-1"
              >
                {t.nav?.[link.key]}
              </button>
            ))}
          </div>

          <div className="mt-auto">
            <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
              <button
                onClick={() => setLanguage('en')}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  language === 'en'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('de')}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  language === 'de'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                DE
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
