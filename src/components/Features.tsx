'use client';

import { motion, useInView } from 'framer-motion';
import { Building2, Users, DollarSign, Wrench, FileText, BarChart3 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRef, useState } from 'react';

export default function Features() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { icon: Building2, key: 'property', color: 'from-blue-400 to-cyan-400' },
    { icon: Users, key: 'tenant', color: 'from-green-400 to-emerald-400' },
    { icon: DollarSign, key: 'rent', color: 'from-purple-400 to-pink-400' },
    { icon: Wrench, key: 'maintenance', color: 'from-orange-400 to-red-400' },
    { icon: FileText, key: 'documents', color: 'from-indigo-400 to-blue-400' },
    { icon: BarChart3, key: 'analytics', color: 'from-violet-400 to-purple-400' },
  ];

  return (
    <section id="features" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center text-slate-50 mb-16"
        >
          {t.features?.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.key} feature={feature} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
  isInView,
}: {
  feature: any;
  index: number;
  isInView: boolean;
}) {
  const { t } = useLanguage();
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = feature.icon;
  const featureData = t.features?.[feature.key];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="h-64 perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8 flex flex-col items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}
          >
            <Icon className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-50 text-center">{featureData?.title}</h3>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl p-8 flex items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <p className="text-slate-100 text-center text-lg leading-relaxed">{featureData?.benefit}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
