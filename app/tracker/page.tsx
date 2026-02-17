"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const totalDays = 30;

export default function Tracker() {
  const [members, setMembers] = useState<string[]>([]);
  const [newMember, setNewMember] = useState("");
  const [data, setData] = useState<any>({});

  useEffect(() => {
    const saved = localStorage.getItem("ramadhan-tracker");
    if (saved) {
      const parsed = JSON.parse(saved);
      setMembers(parsed.members || []);
      setData(parsed.data || {});
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "ramadhan-tracker",
      JSON.stringify({ members, data })
    );
  }, [members, data]);

  const addMember = () => {
    if (!newMember.trim()) return;

    setMembers([...members, newMember]);
    setData({
      ...data,
      [newMember]: Array.from({ length: totalDays }, () => ({
        puasa: false,
        alasan: "",
      })),
    });
    setNewMember("");
  };

  const deleteMember = (member: string) => {
    const updatedMembers = members.filter((m) => m !== member);
    const updatedData = { ...data };
    delete updatedData[member];

    setMembers(updatedMembers);
    setData(updatedData);
  };

  const togglePuasa = (member: string, day: number) => {
    const updated = [...data[member]];
    updated[day] = {
      ...updated[day],
      puasa: !updated[day].puasa,
    };
    setData({ ...data, [member]: updated });
  };

  const updateAlasan = (member: string, day: number, value: string) => {
    const updated = [...data[member]];
    updated[day] = {
      ...updated[day],
      alasan: value,
    };
    setData({ ...data, [member]: updated });
  };

  const getTotalPuasa = (member: string) => {
    return data[member]?.filter((d: any) => d.puasa).length || 0;
  };

  const getStreak = (member: string) => {
    let max = 0;
    let current = 0;

    data[member]?.forEach((d: any) => {
      if (d.puasa) {
        current++;
        if (current > max) max = current;
      } else {
        current = 0;
      }
    });

    return max;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">Tracker Puasa Ramadhan</h1>

      <div className="flex gap-3 mb-10">
        <input
          value={newMember}
          onChange={(e) => setNewMember(e.target.value)}
          placeholder="Tambah anggota keluarga"
          className="bg-black/40 border border-emerald-500/30 px-4 py-2 rounded-lg flex-1 text-white outline-none focus:border-emerald-500"
        />
        <button
          onClick={addMember}
          className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors font-semibold"
        >
          Tambah
        </button>
      </div>

      <div className="space-y-12">
        {members.map((member, idx) => {
          const total = getTotalPuasa(member);
          const percent = Math.round((total / totalDays) * 100);
          const streak = getStreak(member);

          return (
            <motion.div
              key={member}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-black/40 border border-emerald-500/20 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">{member}</h2>
                <button
                  onClick={() => deleteMember(member)}
                  className="text-red-400 hover:text-red-300 text-sm transition-colors"
                >
                  Hapus
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm mb-1 text-emerald-100/70">
                  {total} / {totalDays} hari • {percent}% • Streak {streak} hari
                </p>
                <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    className="h-3 bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="grid grid-cols-15 gap-2 min-w-[900px]">
                  {data[member]?.map((dayData: any, day: number) => {
                    // LOGIKA WARNA DISINI
                    let statusClass = "bg-neutral-800 hover:bg-neutral-700"; // Default
                    if (dayData.puasa) {
                      statusClass = "bg-emerald-500"; // Hijau jika puasa
                    } else if (dayData.alasan.trim() !== "") {
                      statusClass = "bg-red-500 hover:bg-red-600"; // Merah jika ada alasan
                    }

                    return (
                      <div
                        key={day}
                        onClick={() => togglePuasa(member, day)}
                        className={`w-10 h-10 rounded-md flex items-center justify-center text-xs cursor-pointer transition-all duration-300 ${statusClass}`}
                        title={
                          dayData.puasa
                            ? `Hari ${day + 1} - Puasa`
                            : `Hari ${day + 1} - ${dayData.alasan || "Tidak puasa"}`
                        }
                      >
                        {day + 1}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-2">
                {data[member]?.map((dayData: any, day: number) =>
                  !dayData.puasa ? (
                    <motion.div 
                      key={day}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <input
                        type="text"
                        placeholder={`Alasan hari ${day + 1}`}
                        value={dayData.alasan}
                        onChange={(e) =>
                          updateAlasan(member, day, e.target.value)
                        }
                        className="w-full text-sm bg-black/40 border border-emerald-500/10 px-3 py-2 rounded-lg outline-none focus:border-red-500/50 transition-colors"
                      />
                    </motion.div>
                  ) : null
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}