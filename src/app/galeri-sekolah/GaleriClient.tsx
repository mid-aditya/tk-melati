"use client";

import { useState } from "react";

export default function GaleriClient({ items }: { items: any[] }) {
  const categories = ["Semua", ...new Set(items.map((i: any) => i.category || "kegiatan"))];
  const [active, setActive] = useState("Semua");
  const filtered = active === "Semua" ? items : items.filter((i: any) => i.category === active);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-navy font-bold text-3xl md:text-4xl mb-6">Galeri Sekolah</h1>
        <div className="w-20 h-1 bg-red rounded mb-4" />
        <p className="text-gray-500 mb-6">Dokumentasi kegiatan dan momen di TK Melati</p>
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map((c) => (
            <button key={c as string} onClick={() => setActive(c as string)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${active === c ? "bg-navy text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {c as string}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item: any) => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer">
              <img src={item.image || item.src} alt={item.caption || ""} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white text-sm font-medium">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
