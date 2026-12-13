"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Data Analyst Intern",
    company: "DecodET",
    period: "May 2026 – Jun 2026",
    points: [
      "Cleaned and preprocessed 5,000+ records using Python (Pandas) and Excel, resolving 200+ missing values and 50+ duplicate records.",
      "Wrote 20+ SQL queries for data extraction, joins, and aggregation to support analysis and reporting.",
      "Developed 3 Power BI and Tableau dashboards to visualize key business metrics and performance trends.",
      "Performed EDA and data validation to identify trends, inconsistencies, and anomalies before reporting.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 mb-12"
            >
              <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" />

              <div className="md:text-right md:pr-12">
                <span className="text-cyan-400 font-mono text-sm">
                  {exp.period}
                </span>
                <h3 className="text-2xl font-bold mt-1">{exp.role}</h3>
                <p className="text-gray-400">{exp.company}</p>
              </div>

              <div className="md:pl-12 mt-4 md:mt-0">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <Briefcase className="w-6 h-6 text-purple-400 mb-3" />
                  <ul className="text-gray-300 text-sm space-y-2">
                    {exp.points.map((p, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-cyan-400">▹</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}