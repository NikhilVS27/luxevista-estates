"use client";

import { motion } from "framer-motion";

import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Properties from "./components/Properties";
import AIShowcase from "./components/AIShowcase";
import Metrics from "./components/Metrics";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden relative">

      {/* Smooth Scroll */}
      <SmoothScroll />

      {/* Navbar */}
      <Navbar />

      {/* Glowing Background */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/10 blur-[180px] rounded-full" />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-5xl"
        >

          <p className="uppercase tracking-[0.4em] text-zinc-500 mb-6 text-sm">
            AI-Powered Luxury Real Estate
          </p>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none">
            Intelligent
            <br />
            Luxury Living
          </h1>

          <p className="text-zinc-400 mt-8 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Premium real estate experiences designed to help developers attract
            high-value buyers, investors, and modern property seekers through AI-driven engagement.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">

            <button className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition duration-300">
              Explore Properties
            </button>

            <button className="px-8 py-4 border border-white/20 rounded-full font-semibold hover:bg-white/10 transition duration-300">
              Book Site Visit
            </button>

          </div>

        </motion.div>

      </section>

      {/* Properties Section */}
      <Properties />

      {/* AI Showcase Section */}
      <AIShowcase />

      {/* Metrics Section */}
      <Metrics />

      {/* CTA Section */}
      <CTA />

      {/* Footer */}
      <Footer />

    </main>
  );
}