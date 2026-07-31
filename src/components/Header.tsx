"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil-kami", label: "Profil Kami" },
  { href: "/sambutan-kepala-sekolah", label: "Sambutan Kepsek" },
  { href: "/agenda-kami", label: "Agenda" },
  { href: "/informasi", label: "Informasi" },
  { href: "/staf-pengajar", label: "Staf Pengajar" },
  { href: "/fasilitas-sekolah", label: "Fasilitas" },
  { href: "/ekstrakurikuler", label: "Ekstrakurikuler" },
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
    <>
      <div className="top-bar d-none d-lg-block">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-4">
            <span><i className="fas fa-phone-alt me-1"></i> 089673348218</span>
            <span><i className="fas fa-envelope me-1"></i> tk.melati1978@gmail.com</span>
          </div>
          <div className="social-icons d-flex align-items-center gap-3">
            <a href="https://wa.me/6289673348218" target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            <a href="https://www.instagram.com/tk_melati_cipayunggirang" target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://www.youtube.com/@tkmelati1978" target="_blank" rel="noopener" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            <a href="https://www.tiktok.com/@tkmelati.cipayunggirang" target="_blank" rel="noopener" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
          </div>
        </div>
      </div>

      <nav className="main-nav navbar navbar-expand-lg navbar-light">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
            <span className="fw-bold" style={{color:'#0B2E5E',fontSize:'1.15rem'}}>TK Melati</span>
          </Link>

          <button className="navbar-toggler border-0" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            <i className={`fas ${open ? 'fa-times' : 'fa-bars'} fs-5`} style={{color:'#0B2E5E'}}></i>
          </button>

          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
            <ul className="navbar-nav mx-auto">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.href}>
                  <Link className={`nav-link ${isActive(link.href) ? "active" : ""}`} href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/ppdb" className="btn-psb" onClick={() => setOpen(false)}>
              PSB 2025
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
