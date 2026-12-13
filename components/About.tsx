"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Target } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-400/50 transition"
          >
            <GraduationCap className="w-12 h-12 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Education</h3>
            <p className="text-gray-300 font-medium">
              B.Sc. Data Science
            </p>
            <p className="text-gray-400 text-sm mt-1">
              PSGR Krishnammal College for Women
            </p>
            <p className="text-gray-400 text-sm">2024 – 2027</p>
            <p className="text-cyan-400 text-sm mt-2 font-mono">
              CGPA: 7.71 / 10
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-400/50 transition"
          >
            <Target className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Focus Areas</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Data Analytics & BI</li>
              <li>• Machine Learning</li>
              <li>• Dashboard Development</li>
              <li>• Statistical Analysis</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-400/50 transition"
          >
            <Award className="w-12 h-12 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">Highlight</h3>
            <p className="text-gray-300 text-sm">
              Top Idea Selection among 200+ teams at Smart India Hackathon
              2025 for an AI-based mental health support system.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}