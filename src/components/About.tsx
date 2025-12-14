"use client";

import { motion, useInView } from "framer-motion";
import { AlertCircle, CheckCircle, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRef } from "react";
import Image from "next/image";
export default function About() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sections = [
    {
      icon: AlertCircle,
      titleKey: "problem",
      textKey: "problemText",
      color: "from-red-400 to-orange-400",
    },
    {
      icon: CheckCircle,
      titleKey: "solution",
      textKey: "solutionText",
      color: "from-green-400 to-emerald-400",
    },
    {
      icon: Target,
      titleKey: "vision",
      textKey: "visionText",
      color: "from-indigo-400 to-purple-400",
    },
  ];

  const stats = [
    { labelKey: "stat1", value: "10,000+" },
    { labelKey: "stat2", value: "500+" },
    { labelKey: "stat3", value: "98%" },
  ];

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center text-slate-50 mb-16"
        >
          {t.about?.title}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Text Content */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.titleKey}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex gap-4"
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-50 mb-2">
                      {t.about?.[section.titleKey]}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {t.about?.[section.textKey]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Animated Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full h-96 rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
              {/* FULL BACKGROUND IMAGE */}
              <Image
                src="https://tse1.mm.bing.net/th/id/OIP.6n2sHoiwLIkvCliQ4YWsMAHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Background"
                fill
                className="object-cover"
                priority
              />

              {/* GLASS OVERLAY */}
            

              {/* Animated Gradient Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Floating Elements */}
              <motion.div
                className="absolute top-1/4 left-1/4 w-24 h-24 bg-indigo-500/30 rounded-full blur-2xl"
                animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl"
                animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.labelKey} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-300">{t.about?.[stat.labelKey]}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
