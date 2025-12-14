'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Building2, Users, DollarSign, Wrench } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRef, useEffect } from 'react';

function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

function Sparkline({ color }: { color: string }) {
  const points = [30, 45, 35, 55, 45, 60, 50, 70, 65, 80];
  const width = 100;
  const height = 40;
  const max = Math.max(...points);

  const pathData = points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - (point / max) * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} className="opacity-50">
      <motion.path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 4px currentColor)' }}
      />
    </svg>
  );
}

export default function DashboardPreview() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const kpis = [
    {
      icon: Building2,
      labelKey: 'totalProperties',
      value: 247,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      sparklineColor: '#60a5fa',
    },
    {
      icon: Users,
      labelKey: 'tenants',
      value: 1834,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      sparklineColor: '#4ade80',
    },
    {
      icon: DollarSign,
      labelKey: 'rentDue',
      value: 125000,
      prefix: '$',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      sparklineColor: '#c084fc',
    },
    {
      icon: Wrench,
      labelKey: 'openTickets',
      value: 23,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
      sparklineColor: '#fb923c',
    },
  ];

  return (
    <section id="dashboard" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center text-slate-50 mb-16"
        >
          {t.dashboard?.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <motion.div
                  key={kpi.labelKey}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="relative group"
                >
                  <div className="h-full p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                        <Icon className={`w-6 h-6 ${kpi.color}`} />
                      </div>
                      <Sparkline color={kpi.sparklineColor} />
                    </div>

                    <div className={`text-3xl font-bold ${kpi.color} mb-2`}>
                      {kpi.prefix}
                      <AnimatedCounter value={kpi.value} />
                    </div>

                    <div className="text-sm text-slate-400">
                      {t.dashboard?.[kpi.labelKey]}
                    </div>
                  </div>

                  {/* Glow Effect */}
                  <div
                    className={`absolute inset-0 rounded-xl ${kpi.bgColor} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
