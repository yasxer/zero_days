'use client';

import Hero from '../components/Hero';
import DepartmentCard from '../components/DepartmentCard';
import Link from 'next/link';
import { departments } from '../lib/data';
import GlobeSection from '../components/GlobeSection';
import AboutSection from '../components/AboutSection';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#111111]">
      <Hero />

      <AboutSection />

      <GlobeSection />

      {/* Departments Section */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold mb-16 text-center text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Departments
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
          >
            {departments.map((dept) => (
              <DepartmentCard
                key={dept.id}
                id={dept.id}
                title={dept.title}
                description={dept.description}
                icon={dept.icon}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Preview Section */}
      <section className="py-24 px-4 bg-[#111111] text-center">
        <motion.div 
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Secure Your Future?</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Get in touch with our experts today. We are ready to tackle your toughest challenges.
          </p>
          <Link href="/contact" className="inline-block bg-[#F4B000] text-black font-bold py-4 px-10 rounded hover:bg-[#D72638] hover:text-white transition-colors duration-300 interactive text-lg">
            Contact Us
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
