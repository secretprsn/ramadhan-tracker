"use client";

import { motion } from "framer-motion";
import Link from "next/link"; // Gunakan Link untuk navigasi Next.js

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] text-center px-4 overflow-hidden">

      {/* Glow Background */}
      {/* Ditambahkan pointer-events-none agar tidak menghalangi klik pada tombol */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute w-[700px] h-[700px] bg-emerald-500/20 blur-3xl rounded-full top-[-250px] animate-pulse pointer-events-none"
      />

      {/* Konten Utama dibungkus z-10 agar pasti berada di atas layer background */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mb-6"
        >
          Ramadhan Tracker
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-2xl text-emerald-300 max-w-2xl"
        >
          Catat pencapaian ibadah harian dengan lebih terstruktur dan mudah.
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-10 flex gap-4"
        >
          {/* Menggunakan <Link> agar navigasi berfungsi dengan benar di Next.js */}
          <Link
            href="/jadwal"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-semibold transition hover:scale-105 inline-block"
          >
            Jadwal
          </Link>
          <Link
            href="/tracker"
            className="px-6 py-3 border border-emerald-500 rounded-xl hover:bg-emerald-700/30 transition hover:scale-105 inline-block"
          >
            Tracker
          </Link>
        </motion.div>
      </div>

      {/* Copyright Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 text-sm text-emerald-100/50 tracking-wide z-10"
      >
        <p>© {new Date().getFullYear()} Ramadhan Tracker. Build by Raditya Akmal</p>
      </motion.div>

    </div>
  );
}