"use client";

import { motion } from "framer-motion";
import { Brain, BarChart3, TrendingUp, Activity } from "lucide-react";

const projects = [
  {
    title: "Digital Mental Health & Psychological Support System",
    icon: Brain,
    tags: ["Python", "ML", "AI"],
    description:
      "AI-based support solution for early risk detection. Selected as Top Idea among 200+ teams at Smart India Hackathon 2025.",
    highlight: "SIH 2025 Top Idea",
  },
  {
    title: "IPL Analytics Dashboard",
    icon: BarChart3,
    tags: ["Power BI", "DAX", "Power Query"],
    description:
      "Interactive dashboard analyzing 8+ IPL seasons and 1,000+ matches. Built 10+ DAX measures for runs, wickets, and season trends.",
  },
  {
    title: "Superstore Regional Sales Insights",
    icon: TrendingUp,
    tags: ["Tableau"],
    description:
      "Tableau dashboard analyzing sales and profitability across 4 regions and 15+ product categories to support data-driven insights.",
  },
  {
    title: "Breast Cancer Diagnosis Prediction",
    icon: Activity,
    tags: ["Python", "ML", "AI"],
    description:
      "ML model predicting benign/malignant tumors using 569 patient records and 8 features. Performed preprocessing, scaling, and classification.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-400/50 transition glow"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className="w-10 h-10 text-cyan-400" />
                  {p.highlight && (
                    <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {p.highlight}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition">
                  {p.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                    >
                      {t}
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