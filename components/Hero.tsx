"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowDown } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative pt-20"
    >
      <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE: Text Content */}
        <div className="text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cyan-400 font-mono mb-4"
          >
            &lt; Hello World / &gt;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            I'm <span className="gradient-text">Abinaya S</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-6"
          >
            Data Science Student & Data Analyst
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 max-w-lg mb-8"
          >
            Transforming raw data into actionable insights with Python, SQL,
            Power BI & Tableau. Passionate about data analytics and business
            intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href="mailto:abinayaselvakumar04@gmail.com"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-medium hover:opacity-90 transition"
            >
              Get In Touch
            </a>
            <a
              href="https://github.com/abinayaselvakumar04"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/20 rounded-full font-medium hover:bg-white/5 transition flex items-center gap-2"
            >
              <Github size={18} /> GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-6 text-sm text-gray-400"
          >
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-cyan-400" /> Coimbatore, TN
            </span>
            <span className="flex items-center gap-2">
              <Phone size={16} className="text-cyan-400" /> 7418073732
            </span>
            <a
              href="https://linkedin.com/in/abinaya-s-3697a7387"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cyan-400"
            >
              <Linkedin size={16} className="text-cyan-400" /> LinkedIn
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Your Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative flex justify-center items-center"
        >
          {/* Glow effect behind the image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 blur-3xl rounded-full" />
          
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/10 glow">
            <Image
              src="public/Abinaya.webp"
              alt="Abinaya S"
              fill
              className="object-cover"
              priority
              unoptimized={true}
            />
          </div>
        </motion.div>

      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-400"
        aria-label="Scroll down"
      >
        <ArrowDown />
      </motion.a>
    </section>
  );
}
