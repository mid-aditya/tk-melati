"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import Flower from "@/components/Flower";

type GalleryItem = {
  id: string;
  image: string;
  caption?: string | null;
  category?: string | null;
};

const categoryColors: Record<string, string> = {
  kegiatan: "#4E7D5C",
  fasilitas: "#8FC1D9",
  siswa: "#F0A63B",
};

export default function GaleriClient({ items }: { items: GalleryItem[] }) {
  const categories = ["Semua", ...new Set(items.map((i) => i.category || "kegiatan"))];
  const [active, setActive] = useState("Semua");
  const filtered =
    active === "Semua" ? items : items.filter((i) => (i.category || "kegiatan") === active);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="Galeri"
        title="Galeri Sekolah"
        description="Dokumentasi kegiatan dan momen-momen berharga di TK Melati"
      />
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition-colors ${
              active === c
                ? "border-leaf bg-leaf text-white"
                : "bg-white text-ink-soft hover:bg-ink/5"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => {
          const color = categoryColors[item.category || "kegiatan"] || "#F0A63B";
          return (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-ink/10"
            >
              {item.image ? (
                <img src={item.image} alt={item.caption || ""} className="h-full w-full object-cover" />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{ backgroundColor: `${color}1F` }}
                >
                  <Flower className="h-12 w-12" color={color} />
                </div>
              )}
              {item.caption && (
                <div className="absolute inset-0 flex items-end bg-ink/40 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white">{item.caption}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
