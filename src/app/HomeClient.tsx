"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface Props {
  config: any;
  stats: any[];
  articles: any[];
  teachers: any[];
  facilities: any[];
  extracurriculars: any[];
  events: any[];
  instagram: any[];
  slides: any[];
}

/* ============ SCROLL REVEAL HOOK ============ */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-scale, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ============ ANIMATED COUNTER ============ */
function AnimatedCounter({ target, label, icon }: { target: number; label: string; icon: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counted.current) {
          counted.current = true;
          const duration = 1800;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="stat-box">
      <div className="stat-icon">
        <i className={icon}></i>
      </div>
      <div className="stat-num">{count}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ============ FACILITY DUMMY DATA ============ */
const facilityImages: Record<string, string> = {};
const facilityDesc: Record<string, string> = {};
const facilityIcons: Record<string, string> = {};

function getFacilityImage(name: string, idx: number) {
  if (facilityImages[name]) return facilityImages[name];
  const seeds = ["classroom", "playground", "library", "lab", "canteen", "mosque", "pool", "garden", "theater", "field", "computer", "artroom"];
  facilityImages[name] = `https://picsum.photos/seed/${seeds[idx % seeds.length]}-${idx}/600/400`;
  return facilityImages[name];
}
function getFacilityDesc(name: string) {
  if (facilityDesc[name]) return facilityDesc[name];
  const descs = [
    "Ruang belajar yang nyaman dan menyenangkan",
    "Area bermain yang aman dan edukatif",
    "Koleksi buku bacaan lengkap",
    "Laboratorium sains untuk eksplorasi",
    "Tempat makan sehat dan bersih",
    "Tempat ibadah yang tenang",
    "Kolam renang untuk aktivitas air",
    "Taman hijau yang asri",
    "Ruang seni dan pertunjukan",
    "Lapangan olahraga terbuka",
    "Lab komputer modern",
    "Ruang kreativitas anak",
  ];
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  facilityDesc[name] = descs[hash % descs.length];
  return facilityDesc[name];
}
function getFacilityIcon(name: string) {
  if (facilityIcons[name]) return facilityIcons[name];
  const lower = name.toLowerCase();
  if (lower.includes("kelas") || lower.includes("ruang")) return "fas fa-chalkboard-teacher";
  if (lower.includes("bermain") || lower.includes("play")) return "fas fa-child";
  if (lower.includes("perpustakaan") || lower.includes("buku")) return "fas fa-book-open";
  if (lower.includes("lab")) return "fas fa-flask";
  if (lower.includes("kantin") || lower.includes("makan")) return "fas fa-utensils";
  if (lower.includes("masjid") || lower.includes("musholla")) return "fas fa-mosque";
  if (lower.includes("renang") || lower.includes("kolam")) return "fas fa-swimmer";
  if (lower.includes("taman") || lower.includes("hijau")) return "fas fa-seedling";
  if (lower.includes("seni") || lower.includes("teater")) return "fas fa-music";
  if (lower.includes("olahraga") || lower.includes("lapangan")) return "fas fa-futbol";
  if (lower.includes("komputer")) return "fas fa-laptop";
  return "fas fa-building";
}
function getFacilityIdx(name: string, facilities: any[]) {
  return facilities.findIndex((f: any) => f.name === name);
}

/* ============ EKSKUL DUMMY DATA ============ */
function getEkskulImage(name: string, idx: number) {
  const seeds = ["soccer", "dance", "swimming", "painting", "music", "martial", "chess", "robotics", "coding", "cooking"];
  return `https://picsum.photos/seed/ekskul-${seeds[idx % seeds.length]}-${idx}/600/500`;
}
function getEkskulIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("sepak") || lower.includes("bola")) return "fas fa-futbol";
  if (lower.includes("tari") || lower.includes("dance")) return "fas fa-music";
  if (lower.includes("renang")) return "fas fa-swimmer";
  if (lower.includes("melukis") || lower.includes("gambar")) return "fas fa-palette";
  if (lower.includes("musik") || lower.includes("vocal")) return "fas fa-guitar";
  if (lower.includes("beladiri") || lower.includes("pencak")) return "fas fa-hand-fist";
  if (lower.includes("catur")) return "fas fa-chess";
  if (lower.includes("robot")) return "fas fa-robot";
  return "fas fa-star";
}

/* ============ TEACHER DUMMY DATA ============ */
function getTeacherImage(_name: string, idx: number) {
  return `https://i.pravatar.cc/400?img=${idx + 10}`;
}

/* ============ MAIN COMPONENT ============ */
export default function HomeClient({ config, stats, articles, teachers, facilities, extracurriculars, events, instagram, slides }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideKey, setSlideKey] = useState(0);

  useScrollReveal();

  /* Auto-play slider */
  useEffect(() => {
    const t = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % slides.length);
      setSlideKey((k) => k + 1);
    }, 5500);
    return () => clearInterval(t);
  }, [slides.length]);

  /* Default stats if empty */
  const displayStats =
    stats.length > 0
      ? stats
      : [
          { id: "1", value: "250", label: "Siswa Aktif" },
          { id: "2", value: "32", label: "Tenaga Pengajar" },
          { id: "3", value: "15", label: "Ruang Kelas" },
          { id: "4", value: "46", label: "Tahun Berdiri" },
        ];

  return (
    <>
      {/* ========== HERO SLIDER ========== */}
      <section className="hero-slider" style={{ height: "clamp(420px, 65vh, 620px)" }}>
        {slides.map((s: any, i: number) => (
          <div key={i} className={`slider-item ${i === currentSlide ? "active" : ""}`}>
            <img src={s.image || s.img || `https://picsum.photos/seed/tk-hero-${i}/1600/900`} alt="" />
            <div className="slider-overlay"></div>
            <div className="slider-caption" key={i === currentSlide ? `caption-${slideKey}` : undefined}>
              <div className="hero-badge">
                <i className="fas fa-graduation-cap"></i>
                Taman Kanak-kanak Melati
              </div>
              <h3>{s.title}</h3>
              <p>{s.subtitle || s.desc || ""}</p>
              <Link href={s.link || "/informasi"} className="hero-btn">
                Selengkapnya <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        ))}

        {/* Dots */}
        <div className="hero-dots">
          {slides.map((_: any, i: number) => (
            <button
              key={i}
              className={`dot ${i === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* ========== WELCOME + STATS ========== */}
      <section className="welcome-section">
        <div className="container">
          <div className="row g-4">
            {/* Principal Welcome */}
            <div className="col-lg-7 reveal reveal-left">
              <div className="welcome-card">
                <div className="card-label">
                  <i className="fas fa-quote-left"></i> Sambutan
                </div>
                <h4>Sambutan Kepala Sekolah</h4>
                {config?.principalName && <div className="principal-name">{config.principalName}</div>}
                <div className="divider"></div>
                <p className="welcome-text">{config?.welcomeMsg || "Selamat datang di Taman Kanak-kanak Melati. Kami berkomitmen memberikan pendidikan terbaik bagi putra-putri Anda dengan lingkungan belajar yang aman, menyenangkan, dan penuh kasih sayang."}</p>
                <Link href="/sambutan-kepala-sekolah" className="btn-detail">
                  Selengkapnya <i className="fas fa-arrow-right" style={{ fontSize: "0.75rem" }}></i>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="col-lg-5 reveal reveal-right">
              <div className="welcome-card">
                <div className="card-label">
                  <i className="fas fa-chart-line"></i> Statistik
                </div>
                <h4>Data Sekolah</h4>
                <div className="divider"></div>
                <div className="row g-0 mt-2">
                  {displayStats.map((s: any, i: number) => {
                    const icons = ["fas fa-user-graduate", "fas fa-chalkboard-teacher", "fas fa-door-open", "fas fa-calendar-alt"];
                    return (
                      <div key={s.id} className="col-4">
                        <AnimatedCounter target={parseInt(s.value) || 0} label={s.label} icon={icons[i % icons.length]} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== AGENDA ========== */}
      <section className="agenda-section py-5">
        <div className="container">
          <div className="reveal">
            <div className="section-header">
              <div>
                <div className="section-label">
                  <i className="fas fa-calendar-check"></i> Agenda
                </div>
                <h3 className="section-title">Kegiatan & Aktivitas</h3>
                <p className="section-subtitle">Jadwal kegiatan sesuai kalender pendidikan</p>
              </div>
              <Link href="/agenda-kami" className="btn-link">
                Lihat Semua <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="row g-3">
            {events.slice(0, 6).map((e: any, i: number) => {
              const date = new Date(e.date);
              const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
              return (
                <div key={e.id} className={`col-md-6 col-lg-4 reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="agenda-item">
                    <div className="agenda-date">
                      <span className="day">{date.getDate()}</span>
                      <span className="month">{months[date.getMonth()]}</span>
                    </div>
                    <div className="agenda-info">
                      <div className="agenda-title">{e.title}</div>
                      <div className="agenda-full-date">
                        {date.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== NEWS ========== */}
      <section className="py-5">
        <div className="container">
          <div className="reveal">
            <div className="section-header">
              <div>
                <div className="section-label">
                  <i className="fas fa-newspaper"></i> Informasi
                </div>
                <h3 className="section-title">Berita & Artikel Terbaru</h3>
                <p className="section-subtitle">Ikuti perkembangan dan kabar terkini dari sekolah kami</p>
              </div>
              <Link href="/informasi" className="btn-link">
                Lihat Semua <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="row g-4">
            {articles.map((a: any, i: number) => (
              <div key={a.id} className={`col-md-6 col-lg-4 reveal reveal-delay-${(i % 3) + 1}`}>
                <Link href={`/berita/${a.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="news-card">
                    <div className="news-img-wrap">
                      <img src={a.image || `https://picsum.photos/seed/news-${a.id}/600/400`} alt={a.title} loading="lazy" />
                      <div className="news-category">Artikel</div>
                    </div>
                    <div className="card-body">
                      <div className="card-date">
                        <i className="fas fa-clock"></i>
                        {new Date(a.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                      </div>
                      <div className="card-title">{a.title}</div>
                      <p className="card-excerpt">{a.excerpt}</p>
                      <span className="card-link">
                        Baca Selengkapnya <i className="fas fa-arrow-right"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TEACHERS ========== */}
      <section className="py-5" style={{ background: "linear-gradient(180deg, #F1F5F9 0%, #F8FAFC 100%)" }}>
        <div className="container">
          <div className="reveal">
            <div className="section-header">
              <div>
                <div className="section-label">
                  <i className="fas fa-users"></i> Tim Kami
                </div>
                <h3 className="section-title">Staf Pengajar Profesional</h3>
                <p className="section-subtitle">Tenaga pendidik berpengalaman dan berkualitas</p>
              </div>
              <Link href="/staf-pengajar" className="btn-link">
                Lihat Semua <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="row g-4">
            {teachers.map((t: any, i: number) => (
              <div key={t.id} className={`col-6 col-md-4 col-lg-3 reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="teacher-card">
                  <div className="teacher-img-wrap">
                    <img src={t.image || getTeacherImage(t.name, i)} alt={t.name} loading="lazy" />
                    <div className="teacher-overlay">
                      <a href="#" aria-label="Profil"><i className="fas fa-user"></i></a>
                      <a href="#" aria-label="Email"><i className="fas fa-envelope"></i></a>
                    </div>
                  </div>
                  <div className="teacher-info">
                    <h5>{t.name}</h5>
                    <p>{t.title || "Guru"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FACILITIES ========== */}
      <section className="py-5">
        <div className="container">
          <div className="reveal">
            <div className="text-center mb-5">
              <div className="section-label justify-content-center">
                <i className="fas fa-building"></i> Fasilitas
              </div>
              <h3 className="section-title">Fasilitas Sekolah Unggulan</h3>
              <p className="section-subtitle" style={{ maxWidth: 520, margin: "8px auto 0" }}>
                Fasilitas modern dan lengkap untuk mendukung proses belajar mengajar yang optimal
              </p>
            </div>
          </div>
          <div className="row g-3">
            {facilities.map((f: any, i: number) => {
              const idx = getFacilityIdx(f.name, facilities);
              return (
                <div key={f.id} className={`col-6 col-md-4 col-lg-${facilities.length <= 4 ? "3" : "4"} reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="facility-card">
                    <img src={f.image || getFacilityImage(f.name, idx >= 0 ? idx : i)} alt={f.name} loading="lazy" />
                    <div className="facility-overlay">
                      <div className="fac-icon">
                        <i className={getFacilityIcon(f.name)}></i>
                      </div>
                      <h5>{f.name}</h5>
                      <p>{f.description || getFacilityDesc(f.name)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-4 reveal">
            <Link
              href="/fasilitas-sekolah"
              className="btn-link"
              style={{ border: "2px solid #0B2E5E", padding: "10px 28px", borderRadius: "50px", fontWeight: 600, fontSize: "0.85rem" }}
            >
              Lihat Semua Fasilitas <i className="fas fa-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== EXTRACURRICULARS ========== */}
      <section className="py-5" style={{ background: "linear-gradient(180deg, #F1F5F9 0%, #F8FAFC 100%)" }}>
        <div className="container">
          <div className="reveal">
            <div className="text-center mb-5">
              <div className="section-label justify-content-center">
                <i className="fas fa-star"></i> Kegiatan
              </div>
              <h3 className="section-title">Ekstrakurikuler Pilihan</h3>
              <p className="section-subtitle" style={{ maxWidth: 520, margin: "8px auto 0" }}>
                Kembangkan bakat dan minat anak melalui beragam kegiatan ekstrakurikuler
              </p>
            </div>
          </div>
          <div className="row g-3">
            {extracurriculars.map((e: any, i: number) => (
              <div key={e.id} className={`col-6 col-md-4 col-lg-${extracurriculars.length <= 4 ? "3" : "3"} reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="ekskul-card">
                  <img src={e.image || getEkskulImage(e.name, i)} alt={e.name} loading="lazy" />
                  <div className="ekskul-overlay">
                    <div className="ekskul-icon">
                      <i className={getEkskulIcon(e.name)}></i>
                    </div>
                    <h5>{e.name}</h5>
                    <p>{e.description || "Kembangkan potensi anak"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INSTAGRAM ========== */}
      {instagram.length > 0 && (
        <section className="py-5">
          <div className="container">
            <div className="reveal">
              <div className="text-center mb-4">
                <div className="section-label justify-content-center">
                  <i className="fab fa-instagram"></i> Social Media
                </div>
                <h3 className="section-title">Ikuti Instagram Kami</h3>
                <p className="section-subtitle">@tk_melati_cipayunggirang</p>
              </div>
            </div>
            <div className="instagram-grid">
              {instagram.map((post: any) => (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="instagram-item reveal-scale"
                >
                  <img src={post.imageUrl} alt="" loading="lazy" />
                  <div className="ig-overlay">
                    <i className="fab fa-instagram"></i>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== CTA SECTION ========== */}
      <section className="cta-section py-5" style={{ position: "relative", zIndex: 1 }}>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="text-center reveal">
            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)", marginBottom: 12 }}>
              Siap Bergabung dengan Kami?
            </h3>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.92rem", maxWidth: 480, margin: "0 auto 24px", lineHeight: 1.7 }}>
              Daftarkan putra-putri Anda sekarang dan berikan pendidikan terbaik untuk masa depan mereka
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/ppdb"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "linear-gradient(135deg, #F59E0B, #FBBF24)",
                  color: "#0B2E5E",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  padding: "12px 30px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
                  transition: "all 0.25s",
                }}
              >
                Daftar PPDB 2025 <i className="fas fa-arrow-right"></i>
              </Link>
              <Link
                href="/kontak"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "transparent",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  padding: "12px 30px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  border: "2px solid rgba(255,255,255,0.3)",
                  transition: "all 0.25s",
                }}
              >
                Hubungi Kami <i className="fas fa-phone"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
