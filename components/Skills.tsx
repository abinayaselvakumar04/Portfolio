"use client";

import { motion } from "framer-motion";
import { Code2, Database, PieChart, Cpu, Wrench, Users } from "lucide-react";

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Python", "SQL"],
  },
  {
    title: "Data Analysis",
    icon: Database,
    skills: ["Pandas", "NumPy", "Excel", "Data Cleaning", "EDA", "Statistical Analysis"],
  },
  {
    title: "Visualization",
    icon: PieChart,
    skills: ["Power BI", "Tableau", "DAX", "Power Query"],
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    skills: ["Machine Learning", "DBMS", "OOP", "Statistical Modeling"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["GitHub", "VS Code"],
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Problem Solving", "Communication", "Team Collaboration"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-400/50 transition"
              >
                <Icon className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-bold mb-4">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}