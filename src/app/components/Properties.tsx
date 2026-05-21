"use client";

import { motion } from "framer-motion";

const properties = [
  {
    title: "Skyline Villas",
    location: "Bangalore, India",
    price: "Starting ₹2.5 Cr",
    roi: "18% ROI",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop",
  },

  {
    title: "Oceanview Residences",
    location: "Goa, India",
    price: "Starting ₹4.2 Cr",
    roi: "22% ROI",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070&auto=format&fit=crop",
  },

  {
    title: "Aura Heights",
    location: "Dubai, UAE",
    price: "Starting $1.2M",
    roi: "27% ROI",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Properties() {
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
            Featured Properties
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Curated Luxury Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {properties.map((property, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              <div className="overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-[400px] w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-semibold">
                    {property.title}
                  </h3>

                  <span className="text-green-400 text-sm">
                    {property.roi}
                  </span>
                </div>

                <p className="text-zinc-400 mb-3">
                  {property.location}
                </p>

                <p className="text-lg font-medium">
                  {property.price}
                </p>

                <button className="mt-6 w-full py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition duration-300">
                  View Project
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}