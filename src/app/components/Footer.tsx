export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 px-6">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <div>
          <h3 className="text-2xl font-bold">
            LuxeVista Estates
          </h3>

          <p className="text-zinc-500 mt-2">
            AI-Powered Luxury Real Estate Experiences
          </p>
        </div>

        <div className="flex items-center gap-8 text-zinc-400">

          <a href="#" className="hover:text-white transition">
            Instagram
          </a>

          <a href="#" className="hover:text-white transition">
            LinkedIn
          </a>

          <a href="#" className="hover:text-white transition">
            Contact
          </a>

        </div>

      </div>

    </footer>
  );
}