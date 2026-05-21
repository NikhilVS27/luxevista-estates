"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "18%",
    label: "Average Annual ROI",
  },

  {
    number: "250+",
    label: "Luxury Properties Listed",
  },

  {
    number: "92%",
    label: "Investor Satisfaction",
  },

  {
    number: "3x",
    label: "Faster Buyer Engagement",
  },
];

export default function Metrics() {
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
            Investor Insights
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Data-Driven Luxury Investing
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl text-center"
            >

              <h3 className="text-5xl font-bold mb-4">
                {stat.number}
              </h3>

              <p className="text-zinc-400 text-lg">
                {stat.label}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}