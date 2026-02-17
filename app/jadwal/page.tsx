"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Jadwal() {
  const [city, setCity] = useState("Jakarta");
  const [timings, setTimings] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const fetchJadwal = async () => {
      const res = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Indonesia&method=11`
      );
      const data = await res.json();
      setTimings(data.data.timings);
    };

    fetchJadwal();
  }, [city]);

  useEffect(() => {
    if (!timings?.Maghrib) return;

    const interval = setInterval(() => {
      const now = new Date();
      const [hour, minute] = timings.Maghrib.split(":");

      const maghrib = new Date();
      maghrib.setHours(parseInt(hour), parseInt(minute), 0);

      if (now > maghrib) {
        maghrib.setDate(maghrib.getDate() + 1);
      }

      const diff = maghrib.getTime() - now.getTime();

      const hours = Math.floor(diff / 1000 / 60 / 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft(`${hours}j ${minutes}m ${seconds}d`);
    }, 1000);

    return () => clearInterval(interval);
  }, [timings]);

  const prayerList = [
    { label: "Subuh", key: "Fajr" },
    { label: "Dzuhur", key: "Dhuhr" },
    { label: "Ashar", key: "Asr" },
    { label: "Maghrib", key: "Maghrib" },
    { label: "Isya", key: "Isha" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6 py-10"
    >
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          Jadwal Sholat
        </h1>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-black/40 border border-emerald-500/30 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="Jakarta">Jakarta</option>
          <option value="Bandung">Bandung</option>
          <option value="Surabaya">Surabaya</option>
          <option value="Yogyakarta">Yogyakarta</option>
        </select>
      </div>

      <div className="mb-12 bg-gradient-to-r from-emerald-600/20 to-emerald-400/10 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 text-center shadow-lg">
        <p className="text-sm text-emerald-300 mb-2 tracking-wide">
          Countdown Menuju Maghrib
        </p>
        <h2 className="text-5xl font-bold tracking-tight">
          {timeLeft || "--"}
        </h2>
      </div>

      {timings && (
        <div className="grid gap-6 md:grid-cols-3">
          {prayerList.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-black/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 shadow-md hover:shadow-emerald-500/10 transition"
            >
              <p className="text-sm text-emerald-300 mb-2 tracking-wide">
                {item.label}
              </p>
              <h3 className="text-3xl font-semibold">
                {timings[item.key]}
              </h3>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
