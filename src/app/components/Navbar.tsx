"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <h1 className="text-2xl font-bold tracking-tight">
          LuxeVista
        </h1>

        <div className="hidden md:flex items-center gap-10 text-sm text-zinc-300">
          <a href="#" className="hover:text-white transition">
            Properties
          </a>

          <a href="#" className="hover:text-white transition">
            Investors
          </a>

          <a href="#" className="hover:text-white transition">
            AI Concierge
          </a>

          <a href="#" className="hover:text-white transition">
            Contact
          </a>
        </div>

        <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-medium hover:scale-105 transition">
          Book Visit
        </button>

      </div>
    </motion.nav>
  );
}