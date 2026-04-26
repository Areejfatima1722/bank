"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-700 via-purple-600 to-pink-600 text-white">

      <header className="p-5 bg-white/10 backdrop-blur-md">
        <h1>My Blog</h1>
      </header>

      <section className="p-10 grid grid-cols-2 gap-6">
        {[1,2,3,4].map(i => (
          <motion.div key={i} whileHover={{scale:1.05}} className="bg-white/20 p-4 rounded-xl">
            <img src="/img1.jpg" className="rounded-lg" />
            <h2 className="mt-2">Blog {i}</h2>
          </motion.div>
        ))}
      </section>

    </main>
  );
}