"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Flower from "./Flower";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil-kami", label: "Profil Kami" },
  { href: "/informasi", label: "Informasi" },
  { href: "/agenda-kami", label: "Agenda" },
  { href: "/galeri-sekolah", label: "Galeri" },
  { href: "/kelulusan", label: "Kelulusan" },
  { href: "/kontak", label: "Kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker">
            <Flower className="h-6 w-6" color="#4E7D5C" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-bold text-ink">TK Melati</span>
            <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Cipayung Girang
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-[0.9rem] font-semibold transition-colors ${
                isActive(link.href)
                  ? "bg-leaf/15 text-leaf-dark"
                  : "text-ink-soft hover:bg-ink/5 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/ppdb"
            className="sticker-btn hidden rounded-2xl bg-berry px-5 py-2.5 text-white hover:bg-berry lg:inline-flex"
          >
            PSB 2025
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink/15 bg-white lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav
          className="border-t-2 border-ink/10 bg-paper px-4 pb-5 pt-3 lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-[0.95rem] font-semibold ${
                  isActive(link.href)
                    ? "bg-leaf/15 text-leaf-dark"
                    : "text-ink-soft hover:bg-ink/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/ppdb"
              onClick={() => setOpen(false)}
              className="sticker-btn mt-2 rounded-2xl bg-berry px-5 py-3 text-white"
            >
              PSB 2025
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
