"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative z-10 py-40 px-6 overflow-hidden">

      {/* Glow Effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[700px] h-[700px] bg-white/10 blur-[180px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative max-w-5xl mx-auto text-center"
      >

        <p className="uppercase tracking-[0.4em] text-zinc-500 text-sm mb-6">
          Elevate Your Real Estate Brand
        </p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Transform Luxury
          <br />
          Into Digital Excellence
        </h2>

        <p className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto mt-8 leading-relaxed">
          AI-powered real estate experiences designed to attract premium buyers,
          investors, and modern property seekers through immersive digital engagement.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">

          <button className="px-10 py-5 bg-white text-black rounded-full font-semibold hover:scale-105 transition duration-300">
            Schedule Consultation
          </button>

          <button className="px-10 py-5 border border-white/20 rounded-full hover:bg-white/10 transition duration-300">
            Explore Platform
          </button>

        </div>

      </motion.div>

    </section>
  );
}