"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  FlaskConical,
  Instagram,
  Monitor,
  Moon,
  Music,
  Palette,
  Trees,
  Volleyball,
} from "lucide-react";
import Flower from "@/components/Flower";
import SectionTitle from "@/components/SectionTitle";

/* ------------------------------------------------------------------ */
/* Types (subset of the Prisma shapes used on this page)               */
/* ------------------------------------------------------------------ */

type Config = {
  schoolName?: string | null;
  principalName?: string | null;
  welcomeMsg?: string | null;
};

type Stat = { id: string; label: string; value: string };
type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  image?: string | null;
  createdAt: string | Date;
};
type Teacher = { id: string; name: string; title?: string | null; photo?: string | null };
type Facility = { id: string; name: string; description?: string | null; image?: string | null };
type EventItem = { id: string; title: string; date: string | Date };
type InstagramPost = { id: string; imageUrl: string; caption?: string | null; permalink: string };
type Slide = { id: string; title: string; subtitle?: string | null; image: string; link?: string | null };

interface Props {
  config: Config | null;
  stats: Stat[];
  articles: Article[];
  teachers: Teacher[];
  facilities: Facility[];
  extracurriculars: { id: string; name: string }[];
  events: EventItem[];
  instagram: InstagramPost[];
  slides: Slide[];
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const TEACHER_PALETTE: { bg: string; fg: string }[] = [
  { bg: "#4E7D5C", fg: "#FFFFFF" },
  { bg: "#F0A63B", fg: "#37322B" },
  { bg: "#DE5A4C", fg: "#FFFFFF" },
  { bg: "#8FC1D9", fg: "#37322B" },
  { bg: "#3B6349", fg: "#FFFFFF" },
];

const FACILITY_PALETTE = TEACHER_PALETTE;
const EKSKUL_COLORS = ["#4E7D5C", "#F0A63B", "#DE5A4C", "#8FC1D9"];

function hashOf(text: string) {
  return text.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

function formatDate(value: string | Date, options: Intl.DateTimeFormatOptions) {
  return new Date(value).toLocaleDateString("id-ID", options);
}

function facilityIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("perpustakaan") || lower.includes("buku")) return BookOpen;
  if (lower.includes("lab")) return FlaskConical;
  if (lower.includes("komputer")) return Monitor;
  if (lower.includes("olahraga") || lower.includes("lapangan")) return Volleyball;
  if (lower.includes("seni")) return Palette;
  if (lower.includes("musik")) return Music;
  if (lower.includes("taman")) return Trees;
  if (lower.includes("masjid") || lower.includes("musholla")) return Moon;
  return Building2;
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function EmptyNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 rounded-3xl border-2 border-dashed border-ink/15 bg-white/70 px-6 py-10 text-center">
      <Flower className="mx-auto h-8 w-8 opacity-40" color="#4E7D5C" />
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}

function MoreLink({ href, center = false, children }: { href: string; center?: boolean; children: ReactNode }) {
  return (
    <div className={`mt-8 ${center ? "text-center" : ""}`}>
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 font-display text-sm font-bold text-berry transition-colors hover:text-leaf-dark"
      >
        {children}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

function Cloud({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden="true" style={style} className={`pointer-events-none select-none ${className}`}>
      <div className="relative h-10 w-28 rounded-full bg-white">
        <div className="absolute -left-5 top-2 h-10 w-10 rounded-full bg-white" />
        <div className="absolute -right-4 top-3 h-8 w-8 rounded-full bg-white" />
        <div className="absolute left-7 -top-4 h-9 w-9 rounded-full bg-white" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

function IllustratedHero({ config }: { config: Config | null }) {
  const schoolName = config?.schoolName?.trim() || "TK Melati";
  return (
    <section className="relative overflow-hidden">
      {/* sky */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-sky/40 via-sky/15 to-paper" />
      {/* sun */}
      <div
        aria-hidden="true"
        className="absolute right-8 top-10 h-16 w-16 animate-float rounded-full bg-sun sm:right-16 sm:top-14 sm:h-24 sm:w-24"
        style={{ boxShadow: "0 0 0 14px rgba(240, 166, 59, 0.18)" }}
      />
      {/* clouds */}
      <Cloud className="absolute left-[6%] top-16 animate-float sm:left-[12%] sm:top-24" />
      <Cloud className="absolute right-[22%] top-44 hidden animate-float sm:block" style={{ animationDelay: "1.4s" }} />
      {/* jasmine motifs */}
      <Flower aria-hidden="true" className="absolute bottom-48 left-[10%] h-10 w-10 animate-float opacity-60" color="#DE5A4C" />
      <Flower aria-hidden="true" className="absolute bottom-64 right-[12%] h-7 w-7 animate-float opacity-50" color="#4E7D5C" />
      {/* hills */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-44 w-full sm:h-60"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path d="M0 240 L0 160 C 220 70 480 80 740 150 C 980 214 1220 170 1440 120 L1440 240 Z" fill="#C8DBB2" />
        <path d="M0 240 L0 195 C 320 130 640 160 940 210 C 1160 246 1320 232 1440 205 L1440 240 Z" fill="#4E7D5C" fillOpacity="0.85" />
      </svg>
      {/* content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-56 pt-14 sm:pb-72 md:pt-20">
        <span className="wobbly inline-block border-2 border-ink bg-white px-3 py-1 font-display text-xs font-bold tracking-wide text-ink shadow-sticker">
          TK Melati · sejak 1978
        </span>
        <h1 className="crayon-underline mt-6 max-w-2xl text-4xl font-bold leading-[1.1] text-ink sm:text-5xl md:text-6xl">
          Tempat bermain &amp; belajar yang menyenangkan
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          Di {schoolName}, anak-anak belajar sambil bermain, bernyanyi, dan berkarya dalam suasana yang hangat, aman,
          dan penuh semangat.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/ppdb" className="sticker-btn rounded-full bg-berry px-7 py-3.5 text-white">
            PSB 2025
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/profil-kami" className="sticker-btn rounded-full bg-white px-7 py-3.5 text-ink">
            Profil Kami
          </Link>
        </div>
      </div>
    </section>
  );
}

function Hero({ slides, config }: { slides: Slide[]; config: Config | null }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return <IllustratedHero config={config} />;

  const slide = slides[current] ?? slides[0];

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 md:pt-14">
      <div className="relative">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border-2 border-ink/10 shadow-paper sm:aspect-[21/9]">
          {slides.map((s, i) => (
            <img
              key={s.id}
              src={s.image}
              alt={s.title}
              aria-hidden={i !== current}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <span className="wobbly absolute left-4 top-4 z-10 inline-block border-2 border-ink bg-sun px-3 py-1 font-display text-xs font-bold tracking-wide text-ink shadow-sticker">
            TK Melati · sejak 1978
          </span>
        </div>

        <div className="relative z-10 -mt-12 rounded-blob border-2 border-ink/10 bg-white p-5 shadow-paper sm:-mt-16 sm:p-7 md:-mt-20 md:p-8 lg:mx-8">
          <div aria-live="polite">
            <h1 className="text-3xl font-bold text-ink md:text-4xl">{slide.title}</h1>
            {slide.subtitle ? <p className="mt-2 leading-relaxed text-ink-soft md:text-lg">{slide.subtitle}</p> : null}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href={slide.link || "/informasi"} className="sticker-btn rounded-full bg-berry px-6 py-3 text-white">
              Selengkapnya
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/ppdb" className="sticker-btn rounded-full bg-white px-6 py-3 text-ink">
              PSB 2025
            </Link>
          </div>
          <div className="mt-5 flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Tampilkan slide ${i + 1}`}
                aria-current={i === current}
                className={`h-3 w-3 rounded-full border-2 border-ink transition-colors ${
                  i === current ? "bg-leaf" : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Sambutan                                                         */
/* ------------------------------------------------------------------ */

function SambutanSection({ config, stats }: { config: Config | null; stats: Stat[] }) {
  const welcome =
    config?.welcomeMsg && !config.welcomeMsg.toLowerCase().includes("lorem ipsum")
      ? config.welcomeMsg
      : "Selamat datang di TK Melati. Kami mendampingi anak-anak tumbuh dan belajar dengan gembira dalam suasana yang hangat dan menyenangkan.";

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {/* Sambutan */}
        <div className="paper-card relative overflow-hidden p-7 md:p-9">
          <Flower
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 opacity-[0.07]"
            color="#4E7D5C"
          />
          <p className="eyebrow">
            <Flower className="h-4 w-4" color="#DE5A4C" />
            Sambutan
          </p>
          <h2 className="crayon-underline mt-3 text-3xl font-bold text-ink md:text-4xl">
            {config?.principalName?.trim() || "Kepala Sekolah"}
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft line-clamp-4 md:line-clamp-3">{welcome}</p>
          <div className="mt-7">
            <Link href="/sambutan-kepala-sekolah" className="sticker-btn rounded-full bg-white px-6 py-3 text-ink">
              Baca sambutan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Data sekolah */}
        <div className="paper-card p-7 md:p-9">
          <p className="eyebrow">
            <Flower className="h-4 w-4" color="#DE5A4C" />
            Sekilas
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ink md:text-3xl">Data Sekolah</h2>
          {stats.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.id} className="rounded-2xl border-2 border-ink/10 bg-paper px-3 py-5 text-center">
                  <div className="font-display text-3xl font-bold text-leaf md:text-4xl">{stat.value}</div>
                  <div className="mt-1.5 text-[0.7rem] font-semibold uppercase tracking-wide text-ink-soft">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-2xl border-2 border-dashed border-ink/15 bg-paper px-4 py-6 text-center text-sm text-ink-soft">
              Data sekolah segera diperbarui
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Agenda                                                           */
/* ------------------------------------------------------------------ */

function AgendaSection({ events }: { events: EventItem[] }) {
  const upcoming = events.slice(0, 6);
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle eyebrow="Agenda" title="Kegiatan & Aktivitas" description="Jadwal sesuai kalender pendidikan" />
      {upcoming.length > 0 ? (
        <>
          <div className="paper-card mt-10 divide-y divide-ink/5 px-2 sm:px-4">
            {upcoming.map((event) => (
              <div key={event.id} className="flex items-center gap-4 px-3 py-4 sm:px-5 sm:py-5">
                <div className="wobbly flex h-16 w-16 shrink-0 flex-col items-center justify-center border-2 border-ink bg-sun shadow-sticker">
                  <span className="font-display text-2xl font-bold leading-none text-ink">
                    {formatDate(event.date, { day: "2-digit" })}
                  </span>
                  <span className="mt-1 text-[0.65rem] font-bold uppercase tracking-wide text-ink/70">
                    {formatDate(event.date, { month: "short" })}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-bold text-ink">{event.title}</h3>
                  <p className="mt-0.5 text-sm text-ink-soft">
                    {formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <MoreLink href="/agenda-kami">Lihat semua agenda</MoreLink>
        </>
      ) : (
        <EmptyNote>Belum ada agenda. Jadwal kegiatan segera diperbarui.</EmptyNote>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Berita                                                           */
/* ------------------------------------------------------------------ */

function BeritaSection({ articles }: { articles: Article[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle eyebrow="Informasi" title="Berita & Artikel Terbaru" />
      {articles.length > 0 ? (
        <>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/berita/${article.slug}`}
                className="paper-card group block overflow-hidden transition-transform duration-200 hover:-translate-y-1"
              >
                {article.image ? (
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-leaf/30 to-sky/30">
                    <Flower className="h-14 w-14 opacity-70" color="#4E7D5C" />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    {formatDate(article.createdAt, { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  <h3 className="mt-2 line-clamp-2 font-display text-lg font-bold text-ink transition-colors group-hover:text-leaf">
                    {article.title}
                  </h3>
                  {article.excerpt ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                  ) : null}
                  <span className="mt-4 inline-flex items-center gap-1 font-display text-sm font-bold text-berry">
                    Baca selengkapnya
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <MoreLink href="/informasi">Lihat semua berita</MoreLink>
        </>
      ) : (
        <EmptyNote>Belum ada berita. Artikel terbaru akan segera hadir.</EmptyNote>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Staf                                                             */
/* ------------------------------------------------------------------ */

function StafSection({ teachers }: { teachers: Teacher[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle eyebrow="Tim Kami" title="Staf Pengajar" />
      {teachers.length > 0 ? (
        <>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
            {teachers.map((teacher) => {
              const palette = TEACHER_PALETTE[hashOf(teacher.name) % TEACHER_PALETTE.length];
              return (
                <div key={teacher.id} className="paper-card p-5 text-center sm:p-6">
                  <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-ink/10 shadow-paper sm:h-24 sm:w-24">
                    {teacher.photo ? (
                      <img src={teacher.photo} alt={teacher.name} className="h-full w-full object-cover" />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center font-display text-xl font-bold sm:text-2xl"
                        style={{ backgroundColor: palette.bg, color: palette.fg }}
                      >
                        {initialsOf(teacher.name)}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">{teacher.name}</h3>
                  {teacher.title ? <p className="mt-1 text-sm text-ink-soft">{teacher.title}</p> : null}
                </div>
              );
            })}
          </div>
          <MoreLink href="/staf-pengajar">Lihat semua staf</MoreLink>
        </>
      ) : (
        <EmptyNote>Belum ada data staf pengajar. Tim kami akan segera diperkenalkan.</EmptyNote>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Fasilitas                                                        */
/* ------------------------------------------------------------------ */

function FasilitasSection({ facilities }: { facilities: Facility[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle align="center" eyebrow="Fasilitas" title="Fasilitas Sekolah" />
      {facilities.length > 0 ? (
        <>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, i) => {
              const palette = FACILITY_PALETTE[i % FACILITY_PALETTE.length];
              const Icon = facilityIcon(facility.name);
              return (
                <div key={facility.id} className="paper-card overflow-hidden">
                  {facility.image ? (
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={facility.image} alt={facility.name} className="h-full w-full object-cover" />
                    </div>
                  ) : null}
                  <div className="p-6">
                    {!facility.image ? (
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink/10 shadow-paper"
                        style={{ backgroundColor: palette.bg, color: palette.fg }}
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                    ) : null}
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">{facility.name}</h3>
                    {facility.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{facility.description}</p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
          <MoreLink href="/fasilitas-sekolah" center>
            Lihat semua fasilitas
          </MoreLink>
        </>
      ) : (
        <EmptyNote>Belum ada data fasilitas. Daftar fasilitas akan segera dilengkapi.</EmptyNote>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Ekstrakurikuler                                                  */
/* ------------------------------------------------------------------ */

function EkstrakurikulerSection({ extracurriculars }: { extracurriculars: { id: string; name: string }[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle align="center" eyebrow="Kegiatan" title="Ekstrakurikuler" />
      {extracurriculars.length > 0 ? (
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {extracurriculars.map((item, i) => (
            <Link
              key={item.id}
              href="/ekstrakurikuler"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white px-5 py-2.5 font-display text-sm font-bold text-ink shadow-sticker transition-transform hover:-translate-y-0.5"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: EKSKUL_COLORS[i % EKSKUL_COLORS.length] }}
              />
              {item.name}
            </Link>
          ))}
        </div>
      ) : (
        <EmptyNote>Belum ada data ekstrakurikuler. Daftar kegiatan akan segera diperbarui.</EmptyNote>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Instagram                                                        */
/* ------------------------------------------------------------------ */

function InstagramSection({ posts }: { posts: InstagramPost[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <SectionTitle align="center" eyebrow="Sosial Media" title="Ikuti Instagram Kami" />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden rounded-3xl border-2 border-ink/10 shadow-paper"
          >
            <img
              src={post.imageUrl}
              alt={post.caption || "Postingan Instagram TK Melati"}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-ink/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Instagram className="h-8 w-8 text-white" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. CTA                                                              */
/* ------------------------------------------------------------------ */

function CtaSection() {
  return (
    <section className="border-y-2 border-ink/10 bg-paperDark py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <Flower className="mx-auto h-10 w-10" color="#DE5A4C" />
        <h2 className="crayon-underline mt-4 text-3xl font-bold text-ink md:text-4xl">
          Siap bergabung dengan TK Melati?
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
          Penerimaan siswa baru tahun ajaran 2025/2026 sudah dibuka. Yuk daftarkan si kecil untuk memulai pengalaman
          belajar yang menyenangkan.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/ppdb" className="sticker-btn rounded-full bg-berry px-7 py-3.5 text-white">
            Daftar PSB 2025
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/kontak" className="sticker-btn rounded-full bg-white px-7 py-3.5 text-ink">
            Hubungi Kami
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomeClient({
  config,
  stats,
  articles,
  teachers,
  facilities,
  extracurriculars,
  events,
  instagram,
  slides,
}: Props) {
  return (
    <>
      <Hero slides={slides} config={config} />
      <SambutanSection config={config} stats={stats} />
      <AgendaSection events={events} />
      <BeritaSection articles={articles} />
      <StafSection teachers={teachers} />
      <FasilitasSection facilities={facilities} />
      <EkstrakurikulerSection extracurriculars={extracurriculars} />
      <InstagramSection posts={instagram} />
      <CtaSection />
    </>
  );
}
