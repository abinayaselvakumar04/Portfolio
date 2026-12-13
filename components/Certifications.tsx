"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";

const certifications = [
  "Microsoft – Power BI Data Analyst Associate",
  "Coursera – Excel for Data Analysis, Data Visualization, Generative AI",
  "Wadhwani Foundation – IGNITE India, 2026",
  "Smart India Hackathon 2025 – Top Idea Selection",
  "Business English Program – Professional Communication Training",
  "Research Participation – Dr. N.G.P. Arts and Science College National Seminar",
  "NPTEL – Soft Skill Development",
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Certifications & <span className="gradient-text">Achievements</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-400/40 transition"
            >
              <BadgeCheck className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300">{cert}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}