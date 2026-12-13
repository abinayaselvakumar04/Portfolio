"use client";

import { motion } from "framer-motion";
// import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Github, Linkedin } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Let's <span className="gradient-text">Connect</span>
        </motion.h2>

        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Open to data analytics internships, collaborations, and
          opportunities. Feel free to reach out!
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            {
              icon: Mail,
              label: "Email",
              href: "mailto:abinayaselvakumar04@gmail.com",
              value: "abinayaselvakumar04@gmail.com",
            },
            {
              icon: Phone,
              label: "Phone",
              href: "tel:7418073732",
              value: "+91 7418073732",
            },
            {
              icon: Linkedin,
              label: "LinkedIn",
              href: "https://linkedin.com/in/abinaya-s-3697a7387",
              value: "abinaya-s",
            },
            {
              icon: Github,
              label: "GitHub",
              href: "https://github.com/abinayaselvakumar04",
              value: "abinayaselvakumar04",
            },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-400/50 transition flex flex-col items-center"
              >
                <Icon className="w-6 h-6 text-cyan-400 mb-3" />
                <span className="text-xs text-gray-500 mb-1">{c.label}</span>
                <span className="text-sm text-gray-300 break-all">
                  {c.value}
                </span>
              </motion.a>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <MapPin size={16} /> Coimbatore, Tamil Nadu
        </div>
      </div>
    </section>
  );
}