'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Globe, Lock } from 'lucide-react';

const stats = [
  { label: 'Years Active', value: '12+', icon: Shield },
  { label: 'Clients Protected', value: '500+', icon: Users },
  { label: 'Countries Reached', value: '30+', icon: Globe },
  { label: 'Threats Blocked', value: '1M+', icon: Lock },
];

const timelineEvents = [
  { year: '2012', title: 'Founded', description: 'Started as a boutique research lab.' },
  { year: '2015', title: 'Global Expansion', description: 'Opened offices in London and Singapore.' },
  { year: '2020', title: 'AI Integration', description: 'Launched proprietary AI threat detection.' },
  { year: '2024', title: 'Zero-Day Initiative', description: 'Leading the industry in vulnerability research.' },
];

const AboutSection = () => {
  return (
    <section className="py-24 px-4 bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Text & Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl font-bold mb-6 text-white">About Zerodays</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-12">
              We are a premier cyber security and IT solutions provider, dedicated to protecting your digital assets and building robust infrastructure. From zero-day vulnerability research to custom hardware solutions, we are always open for business.
            </p>

            {/* Timeline */}
            <div className="relative border-l-2 border-gray-800 ml-3 space-y-8">
              {timelineEvents.map((event, index) => (
                <motion.div 
                  key={index}
                  className="relative pl-8"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#F4B000] border-4 border-[#111111]" />
                  <span className="text-[#F4B000] font-mono text-sm font-bold">{event.year}</span>
                  <h3 className="text-white font-bold text-lg">{event.title}</h3>
                  <p className="text-gray-500 text-sm">{event.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Stats Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-800 hover:border-[#F4B000]/50 transition-colors group"
                whileHover={{ y: -5 }}
              >
                <stat.icon className="w-8 h-8 text-gray-600 mb-4 group-hover:text-[#F4B000] transition-colors" />
                <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
