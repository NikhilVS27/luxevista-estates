"use client";

import { motion } from "framer-motion";
import { Bot, TrendingUp, Building2, Sparkles } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Concierge",
    description:
      "Instantly answers buyer queries and schedules luxury property visits.",
  },

  {
    icon: TrendingUp,
    title: "Investor Analytics",
    description:
      "Track projected ROI, rental yield, and long-term property appreciation.",
  },

  {
    icon: Building2,
    title: "Smart Property Matching",
    description:
      "AI recommends properties based on investor preferences and goals.",
  },

  {
    icon: Sparkles,
    title: "Automated Lead Engagement",
    description:
      "Capture and nurture high-value buyers with AI-powered workflows.",
  },
];

export default function AIShowcase() {
  return (
    <section className="relative z-10 py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-4">
            AI-Powered Experience
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Intelligent Real Estate
            <br />
            Built for Modern Investors
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
              >

                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                  <Icon size={30} />
                </div>

                <h3 className="text-3xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-zinc-400 text-lg leading-relaxed">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}