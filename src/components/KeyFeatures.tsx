'use client';

import { motion } from 'framer-motion';
import { Building2, Sparkles, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function KeyFeatures() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Building2,
      titleKey: 'property',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Sparkles,
      titleKey: 'ai',
      color: 'from-purple-400 to-pink-400',
    },
    {
      icon: LayoutDashboard,
      titleKey: 'dashboard',
      color: 'from-indigo-400 to-purple-400',
    },
  ];

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center text-slate-50 mb-16"
        >
          {t.keyFeatures?.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const featureData = t.keyFeatures?.[feature.titleKey];

            return (
              <motion.div
                key={feature.titleKey}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative group"
              >
                <div className="h-full p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl hover:border-white/20 transition-all duration-300">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-50 mb-4">
                    {featureData?.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed">
                    {featureData?.description}
                  </p>

                  {/* Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 -z-10`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
