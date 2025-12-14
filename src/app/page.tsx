'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import KeyFeatures from '@/components/KeyFeatures';
import DashboardPreview from '@/components/DashboardPreview';
import StatisticsStrip from '@/components/StatisticsStrip';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900">
      <Navbar />
      <Hero />
      <KeyFeatures />
      <DashboardPreview />
      <StatisticsStrip />
      <Features />
      <HowItWorks />
      <About />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
}
