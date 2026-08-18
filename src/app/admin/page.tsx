"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  BarChart,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Instagram,
  LayoutTemplate,
  LogOut,
  Pencil,
  Plus,
  Save,
  Settings,
  Sliders,
  Trash2,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Flower from "@/components/Flower";

type Tab =
  | "articles"
  | "teachers"
  | "events"
  | "facilities"
  | "extracurriculars"
  | "gallery"
  | "slides"
  | "blocks"
  | "stats"
  | "config"
  | "instagram";

const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "articles", label: "Artikel", icon: FileText },
  { id: "teachers", label: "Guru", icon: Users },
  { id: "events", label: "Agenda", icon: Calendar },
  { id: "facilities", label: "Fasilitas", icon: Building2 },
  { id: "extracurriculars", label: "Ekskul", icon: Activity },
  { id: "gallery", label: "Galeri", icon: ImageIcon },
  { id: "slides", label: "Slide", icon: Sliders },
  { id: "blocks", label: "Halaman", icon: LayoutTemplate },
  { id: "stats", label: "Statistik", icon: BarChart },
  { id: "config", label: "Pengaturan", icon: Settings },
  { id: "instagram", label: "Instagram", icon: Instagram },
];

const inputCls =
  "w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-2.5 text-sm focus:border-leaf focus:outline-none";
const labelCls = "block text-xs font-bold uppercase tracking-wide text-ink-soft mb-1.5";

const CATEGORY_LABELS: Record<string, string> = {
  kegiatan: "Kegiatan",
  siswa: "Siswa",
  Acara: "Acara",
};

const EVENT_TYPE_LABELS: Record<string, string> = {
  academic: "Akademik",
  holiday: "Libur",
  other: "Lainnya",
};

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => (w[0] ? w[0].toUpperCase() : ""))
    .join("");

const formatDate = (d?: string | null) => {
  if (!d) return "";
  const t = new Date(d);
  return isNaN(t.getTime()) ? "" : t.toLocaleDateString("id-ID");
};

const categoryLabel = (c?: string) => (c ? CATEGORY_LABELS[c] || c : "—");

const eventTypeLabel = (t?: string) => (t ? EVENT_TYPE_LABELS[t] || t : "Lainnya");

const typeBadgeClass = (t?: string) =>
  t === "holiday" ? "bg-sun/20 text-ink" : t === "academic" ? "bg-leaf/10 text-leaf" : "bg-sky/20 text-ink-soft";

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
      <Flower className="h-10 w-10 opacity-40" />
      <p className="max-w-xs text-sm text-ink-soft">Belum ada {label}. Klik 'Tambah' untuk membuat.</p>
    </div>
  );
}

function TabHeader({ eyebrow, title, onAdd }: { eyebrow: string; title: string; onAdd?: () => void }) {
  return (
    <div className="mb-5">
      <span className="eyebrow">{eyebrow}</span>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl">{title}</h2>
        {onAdd && (
          <button onClick={onAdd} className="sticker-btn bg-leaf text-white rounded-xl px-4 py-2 text-sm hover:bg-leaf-dark">
            <Plus size={16} /> Tambah
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("articles");
  const [articles, setArticles] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [facilities, setFacilities] = useState<any[]>([]);
  const [extracurriculars, setExtracurriculars] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [slides, setSlides] = useState<any[]>([]);
  const [config, setConfig] = useState<any>({});
  const [stats, setStats] = useState<any[]>([]);
  const [blocks, setBlocks] = useState<any[]>([]);
  const [instagram, setInstagram] = useState<any[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>({});
  const [savedMsg, setSavedMsg] = useState("");
  const [saveError, setSaveError] = useState("");

  // Cek sesi lewat cookie httpOnly (pengganti localStorage).
  useEffect(() => {
    fetch("/api/session")
      .then((r) => r.json())
      .then((d) => setAuthed(Boolean(d && d.authed)))
      .catch(() => setAuthed(false));
  }, []);

  // Umpan balik "Tersimpan ✓" hilang otomatis.
  useEffect(() => {
    if (!savedMsg) return;
    const t = setTimeout(() => setSavedMsg(""), 2500);
    return () => clearTimeout(t);
  }, [savedMsg]);

  const api = (resource: string) => `/api/bot?type=${resource}`;

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        setAuthed(true);
        setUsername("");
        setPassword("");
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Username atau password salah");
      }
    } catch {
      setError("Gagal terhubung ke server. Coba lagi.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // tetap log out dari sisi client walau server tidak merespons
    }
    setAuthed(false);
    setTab("articles");
    cancelEdit();
  };

  const refreshData = async () => {
    const [a, t, e, f, ex, g, s, c, st, b, ig] = await Promise.all([
      fetch("/api/articles").then((r) => r.json()).catch(() => []),
      fetch(api("teachers")).then((r) => r.json()).catch(() => []),
      fetch(api("events")).then((r) => r.json()).catch(() => []),
      fetch(api("facilities")).then((r) => r.json()).catch(() => []),
      fetch(api("extracurriculars")).then((r) => r.json()).catch(() => []),
      fetch(api("galleryItems")).then((r) => r.json()).catch(() => []),
      fetch(api("slides")).then((r) => r.json()).catch(() => []),
      fetch("/api/config").then((r) => r.json()).catch(() => ({})),
      fetch(api("stats")).then((r) => r.json()).catch(() => []),
      fetch(api("contentBlocks")).then((r) => r.json()).catch(() => []),
      fetch(api("instagramPosts")).then((r) => r.json()).catch(() => []),
    ]);
    setArticles(Array.isArray(a) ? a : []);
    setTeachers(Array.isArray(t) ? t : []);
    setEvents(Array.isArray(e) ? e : []);
    setFacilities(Array.isArray(f) ? f : []);
    setExtracurriculars(Array.isArray(ex) ? ex : []);
    setGallery(Array.isArray(g) ? g : []);
    setSlides(Array.isArray(s) ? s : []);
    setConfig(Array.isArray(c) ? {} : c);
    setStats(Array.isArray(st) ? st : []);
    setBlocks(Array.isArray(b) ? b : []);
    setInstagram(Array.isArray(ig) ? ig : []);
  };

  useEffect(() => {
    if (authed) refreshData();
  }, [authed]);

  const handleSave = async (resource: string, data: any) => {
    const method = data.id ? "PUT" : "POST";
    const url = resource === "articles" ? "/api/articles" : `/api/bot?type=${resource}`;
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setSaveError(d.error || "Gagal menyimpan. Coba lagi.");
        return;
      }
      setEditId(null);
      setEditForm({});
      setSavedMsg("Tersimpan ✓");
      refreshData();
    } catch {
      setSaveError("Gagal terhubung ke server. Coba lagi.");
    }
  };

  const handleDelete = async (resource: string, id: string) => {
    if (!confirm("Hapus data ini?")) return;
    const url = resource === "articles" ? `/api/articles?id=${id}` : `/api/bot?type=${resource}&id=${id}`;
    try {
      const res = await fetch(url, { method: "DELETE" });
      if (!res.ok) {
        setSaveError("Gagal menghapus data. Coba lagi.");
        return;
      }
      setSaveError("");
      refreshData();
    } catch {
      setSaveError("Gagal terhubung ke server. Coba lagi.");
    }
  };

  const handleSaveStats = async () => {
    setSaveError("");
    try {
      const results = await Promise.all(
        stats.map((s) =>
          fetch("/api/bot?type=stats", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: s.id, value: s.value, label: s.label }),
          })
        )
      );
      if (results.some((r) => !r.ok)) {
        setSaveError("Gagal menyimpan statistik. Coba lagi.");
        return;
      }
      setSavedMsg("Tersimpan ✓");
    } catch {
      setSaveError("Gagal terhubung ke server. Coba lagi.");
    }
  };

  const handleSaveConfig = async () => {
    setSaveError("");
    try {
      const res = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setSaveError(d.error || "Gagal menyimpan pengaturan. Coba lagi.");
        return;
      }
      setSavedMsg("Tersimpan ✓");
    } catch {
      setSaveError("Gagal terhubung ke server. Coba lagi.");
    }
  };

  const startEdit = (data: any) => {
    setEditId(data.id || "new");
    setEditForm({ ...data });
    setSavedMsg("");
    setSaveError("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditForm({});
    setSavedMsg("");
    setSaveError("");
  };

  const formButtons = (onSave: () => void) => (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={onSave} className="sticker-btn bg-leaf text-white rounded-xl px-4 py-2 text-sm hover:bg-leaf-dark">
        <Save size={16} /> Simpan
      </button>
      <button onClick={cancelEdit} className="sticker-btn bg-white text-ink rounded-xl px-4 py-2 text-sm">
        Batal
      </button>
      {savedMsg && <span className="ml-1 text-sm font-semibold text-leaf">{savedMsg}</span>}
    </div>
  );

  // ---------- Layar muat sesi ----------
  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-4">
        <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border-2 border-ink/10 bg-white p-8 text-center shadow-paper">
          <Flower className="h-12 w-12 animate-float" />
          <p className="text-sm text-ink-soft">Memeriksa sesi…</p>
        </div>
      </div>
    );
  }

  // ---------- Layar masuk ----------
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-4">
        <div className="w-full max-w-sm rounded-3xl border-2 border-ink/10 bg-white p-8 shadow-paper">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-paper shadow-sticker">
            <Flower className="h-9 w-9" />
          </div>
          <h1 className="mb-1 text-center font-display text-2xl">Admin TK Melati</h1>
          <p className="mb-6 text-center text-sm text-ink-soft">Masuk untuk mengelola website</p>
          {error && <p className="mb-3 text-center text-sm font-semibold text-berry">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block">
              <span className={labelCls}>Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className={labelCls}>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className={inputCls}
              />
            </label>
            <button type="submit" className="sticker-btn w-full bg-leaf text-white rounded-xl px-4 py-2.5 hover:bg-leaf-dark">
              Masuk
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ---------- Panel admin ----------
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b-2 border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker">
              <Flower className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg leading-tight">Admin TK Melati</h1>
              <p className="hidden text-xs text-ink-soft sm:block">Panel administrasi</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/" className="sticker-btn bg-white text-ink rounded-xl px-3.5 py-2 text-sm">
              <ExternalLink size={15} /> Lihat Situs
            </Link>
            <button onClick={handleLogout} className="sticker-btn bg-white text-berry rounded-xl px-3.5 py-2 text-sm">
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <nav className="mb-6 flex flex-wrap gap-2" aria-label="Navigasi admin">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                cancelEdit();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t.id ? "border-leaf bg-leaf text-white" : "border-ink bg-white text-ink-soft hover:bg-ink/5"
              }`}
            >
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </nav>

        {saveError && (
          <div className="mb-5 rounded-xl border-2 border-berry/30 bg-berry/10 px-4 py-3 text-sm font-semibold text-berry">
            {saveError}
          </div>
        )}

        {/* ---------- Artikel ---------- */}
        {tab === "articles" && (
          <div>
            <TabHeader
              eyebrow="Kelola artikel"
              title="Daftar artikel"
              onAdd={() => startEdit({ title: "", slug: "", excerpt: "", content: "", image: "", published: true })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <label className="block">
                    <span className={labelCls}>Judul</span>
                    <input
                      className={inputCls}
                      value={editForm.title || ""}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Slug</span>
                      <input
                        className={inputCls}
                        value={editForm.slug || ""}
                        onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                      />
                      <span className="mt-1 block text-xs text-ink-soft">Kosongkan untuk otomatis</span>
                    </label>
                    <label className="block">
                      <span className={labelCls}>URL gambar</span>
                      <input
                        className={inputCls}
                        value={editForm.image || ""}
                        onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className={labelCls}>Ringkasan</span>
                    <input
                      className={inputCls}
                      value={editForm.excerpt || ""}
                      onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Konten</span>
                    <textarea
                      rows={8}
                      className={inputCls}
                      value={editForm.content || ""}
                      onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                    />
                  </label>
                  <label className="flex cursor-pointer select-none items-center gap-2 text-sm font-semibold">
                    <input
                      type="checkbox"
                      checked={editForm.published ?? true}
                      onChange={(e) => setEditForm({ ...editForm, published: e.target.checked })}
                      className="h-4 w-4 accent-leaf"
                    />
                    Publikasikan
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("articles", editForm))}</div>
              </div>
            )}
            <div className="space-y-2">
              {articles.map((a) => (
                <div key={a.id} className="paper-card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{a.title}</p>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {a.published ? "Terbit" : "Draf"} · {formatDate(a.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => startEdit(a)}
                      className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-leaf"
                      aria-label="Edit artikel"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete("articles", a.id)}
                      className="rounded-lg p-2 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                      aria-label="Hapus artikel"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {articles.length === 0 && <EmptyState label="artikel" />}
            </div>
          </div>
        )}

        {/* ---------- Guru ---------- */}
        {tab === "teachers" && (
          <div>
            <TabHeader
              eyebrow="Kelola guru"
              title="Daftar guru"
              onAdd={() => startEdit({ name: "", title: "", photo: "", bio: "" })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Nama</span>
                      <input
                        className={inputCls}
                        value={editForm.name || ""}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Jabatan</span>
                      <input
                        className={inputCls}
                        value={editForm.title || ""}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Foto (URL)</span>
                      <input
                        className={inputCls}
                        value={editForm.photo || ""}
                        onChange={(e) => setEditForm({ ...editForm, photo: e.target.value })}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className={labelCls}>Bio</span>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={editForm.bio || ""}
                      onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    />
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("teachers", editForm))}</div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {teachers.map((t) => (
                <div key={t.id} className="paper-card flex flex-col items-center gap-2 p-5 text-center">
                  {t.photo ? (
                    <img src={t.photo} alt={t.name || ""} className="h-16 w-16 rounded-full border-2 border-ink/10 object-cover" />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-leaf/30 bg-leaf/10 font-display text-lg font-bold text-leaf">
                      {initials(t.name)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.name}</p>
                    <p className="truncate text-xs text-ink-soft">{t.title}</p>
                  </div>
                  <div className="mt-auto flex gap-1 pt-1">
                    <button
                      onClick={() => startEdit(t)}
                      className="rounded-lg p-1.5 text-ink-soft transition-colors hover:text-leaf"
                      aria-label="Edit guru"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete("teachers", t.id)}
                      className="rounded-lg p-1.5 text-berry/70 transition-colors hover:text-berry"
                      aria-label="Hapus guru"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {teachers.length === 0 && <EmptyState label="guru" />}
            </div>
          </div>
        )}

        {/* ---------- Agenda ---------- */}
        {tab === "events" && (
          <div>
            <TabHeader
              eyebrow="Kelola agenda"
              title="Daftar agenda"
              onAdd={() => startEdit({ title: "", date: "", type: "academic" })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <label className="block">
                    <span className={labelCls}>Judul</span>
                    <input
                      className={inputCls}
                      value={editForm.title || ""}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Tanggal</span>
                      <input
                        type="date"
                        className={inputCls}
                        value={editForm.date ? editForm.date.toString().split("T")[0] : ""}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Tipe</span>
                      <select
                        className={inputCls}
                        value={editForm.type || "academic"}
                        onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                      >
                        <option value="academic">Akademik</option>
                        <option value="holiday">Libur</option>
                        <option value="other">Lainnya</option>
                      </select>
                    </label>
                  </div>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("events", editForm))}</div>
              </div>
            )}
            <div className="space-y-2">
              {events.map((e) => (
                <div key={e.id} className="paper-card flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 rounded-lg border-2 border-ink/10 bg-paper/70 px-2.5 py-1 text-xs font-bold text-ink-soft">
                      {formatDate(e.date) || "Tanpa tanggal"}
                    </span>
                    <p className="truncate text-sm font-semibold">{e.title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className={`hidden rounded-full px-2.5 py-0.5 text-xs font-semibold sm:inline ${typeBadgeClass(e.type)}`}>
                      {eventTypeLabel(e.type)}
                    </span>
                    <button
                      onClick={() => startEdit({ ...e, date: e.date ? e.date.toString().split("T")[0] : "" })}
                      className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-leaf"
                      aria-label="Edit agenda"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete("events", e.id)}
                      className="rounded-lg p-2 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                      aria-label="Hapus agenda"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {events.length === 0 && <EmptyState label="agenda" />}
            </div>
          </div>
        )}

        {/* ---------- Fasilitas ---------- */}
        {tab === "facilities" && (
          <div>
            <TabHeader
              eyebrow="Kelola fasilitas"
              title="Daftar fasilitas"
              onAdd={() => startEdit({ name: "", slug: "", description: "", icon: "", image: "" })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Nama</span>
                      <input
                        className={inputCls}
                        value={editForm.name || ""}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Slug</span>
                      <input
                        className={inputCls}
                        value={editForm.slug || ""}
                        onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Ikon (opsional)</span>
                      <input
                        className={inputCls}
                        value={editForm.icon || ""}
                        onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Gambar (URL)</span>
                      <input
                        className={inputCls}
                        value={editForm.image || ""}
                        onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className={labelCls}>Deskripsi</span>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={editForm.description || ""}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    />
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("facilities", editForm))}</div>
              </div>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((f) => (
                <div key={f.id} className="paper-card flex flex-col gap-2 p-4">
                  {f.image ? (
                    <img src={f.image} alt={f.name || ""} className="h-28 w-full rounded-xl border-2 border-ink/10 object-cover" />
                  ) : (
                    <div className="flex h-28 w-full items-center justify-center rounded-xl border-2 border-ink/5 bg-paper/70">
                      <Building2 size={28} className="text-leaf" />
                    </div>
                  )}
                  <p className="text-sm font-semibold">{f.name}</p>
                  <p className="truncate text-xs text-ink-soft">{f.description}</p>
                  <div className="mt-auto flex gap-1 pt-1">
                    <button
                      onClick={() => startEdit(f)}
                      className="rounded-lg p-1.5 text-ink-soft transition-colors hover:text-leaf"
                      aria-label="Edit fasilitas"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete("facilities", f.id)}
                      className="rounded-lg p-1.5 text-berry/70 transition-colors hover:text-berry"
                      aria-label="Hapus fasilitas"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {facilities.length === 0 && <EmptyState label="fasilitas" />}
            </div>
          </div>
        )}

        {/* ---------- Ekskul ---------- */}
        {tab === "extracurriculars" && (
          <div>
            <TabHeader
              eyebrow="Kelola ekskul"
              title="Daftar ekstrakurikuler"
              onAdd={() => startEdit({ name: "", slug: "", description: "", icon: "", image: "" })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Nama</span>
                      <input
                        className={inputCls}
                        value={editForm.name || ""}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Slug</span>
                      <input
                        className={inputCls}
                        value={editForm.slug || ""}
                        onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Ikon (opsional)</span>
                      <input
                        className={inputCls}
                        value={editForm.icon || ""}
                        onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Gambar (URL)</span>
                      <input
                        className={inputCls}
                        value={editForm.image || ""}
                        onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className={labelCls}>Deskripsi</span>
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={editForm.description || ""}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    />
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("extracurriculars", editForm))}</div>
              </div>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {extracurriculars.map((e) => (
                <div key={e.id} className="paper-card flex flex-col gap-2 p-4">
                  {e.image ? (
                    <img src={e.image} alt={e.name || ""} className="h-28 w-full rounded-xl border-2 border-ink/10 object-cover" />
                  ) : (
                    <div className="flex h-28 w-full items-center justify-center rounded-xl border-2 border-ink/5 bg-paper/70">
                      <Activity size={28} className="text-leaf" />
                    </div>
                  )}
                  <p className="text-sm font-semibold">{e.name}</p>
                  <p className="truncate text-xs text-ink-soft">{e.description}</p>
                  <div className="mt-auto flex gap-1 pt-1">
                    <button
                      onClick={() => startEdit(e)}
                      className="rounded-lg p-1.5 text-ink-soft transition-colors hover:text-leaf"
                      aria-label="Edit ekskul"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete("extracurriculars", e.id)}
                      className="rounded-lg p-1.5 text-berry/70 transition-colors hover:text-berry"
                      aria-label="Hapus ekskul"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
              {extracurriculars.length === 0 && <EmptyState label="ekskul" />}
            </div>
          </div>
        )}

        {/* ---------- Galeri ---------- */}
        {tab === "gallery" && (
          <div>
            <TabHeader
              eyebrow="Kelola galeri"
              title="Galeri foto"
              onAdd={() => startEdit({ image: "", caption: "", category: "kegiatan" })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <label className="block">
                    <span className={labelCls}>URL gambar</span>
                    <input
                      className={inputCls}
                      value={editForm.image || ""}
                      onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Keterangan</span>
                    <input
                      className={inputCls}
                      value={editForm.caption || ""}
                      onChange={(e) => setEditForm({ ...editForm, caption: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Kategori</span>
                    <select
                      className={inputCls}
                      value={editForm.category || "kegiatan"}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    >
                      <option value="kegiatan">Kegiatan</option>
                      <option value="siswa">Siswa</option>
                      <option value="Acara">Acara</option>
                    </select>
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("galleryItems", editForm))}</div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {gallery.map((g) => (
                <div key={g.id} className="paper-card flex flex-col overflow-hidden">
                  <img src={g.image} alt={g.caption || "Foto galeri"} className="h-36 w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-1 p-3">
                    <p className="truncate text-sm font-semibold">{g.caption || "—"}</p>
                    <p className="text-xs text-ink-soft">{categoryLabel(g.category)}</p>
                    <div className="mt-auto flex gap-1 pt-2">
                      <button
                        onClick={() => startEdit(g)}
                        className="rounded-lg p-1.5 text-ink-soft transition-colors hover:bg-ink/5 hover:text-leaf"
                        aria-label="Edit foto"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete("galleryItems", g.id)}
                        className="rounded-lg p-1.5 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                        aria-label="Hapus foto"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {gallery.length === 0 && <EmptyState label="foto galeri" />}
            </div>
          </div>
        )}

        {/* ---------- Slide ---------- */}
        {tab === "slides" && (
          <div>
            <TabHeader
              eyebrow="Kelola slide"
              title="Hero slide"
              onAdd={() => startEdit({ title: "", subtitle: "", image: "", link: "", sortOrder: slides.length, active: true })}
            />
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Judul</span>
                      <input
                        className={inputCls}
                        value={editForm.title || ""}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Subjudul</span>
                      <input
                        className={inputCls}
                        value={editForm.subtitle || ""}
                        onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>URL gambar</span>
                      <input
                        className={inputCls}
                        value={editForm.image || ""}
                        onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Link (opsional)</span>
                      <input
                        className={inputCls}
                        value={editForm.link || ""}
                        onChange={(e) => setEditForm({ ...editForm, link: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Urutan</span>
                      <input
                        type="number"
                        className={inputCls}
                        value={editForm.sortOrder ?? 0}
                        onChange={(e) => setEditForm({ ...editForm, sortOrder: parseInt(e.target.value) || 0 })}
                      />
                    </label>
                    <label className="flex cursor-pointer select-none items-end gap-2 pb-2.5 text-sm font-semibold">
                      <input
                        type="checkbox"
                        checked={editForm.active ?? true}
                        onChange={(e) => setEditForm({ ...editForm, active: e.target.checked })}
                        className="h-4 w-4 accent-leaf"
                      />
                      Aktif
                    </label>
                  </div>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("slides", editForm))}</div>
              </div>
            )}
            <div className="space-y-2">
              {slides.map((s) => (
                <div key={s.id} className="paper-card flex items-center gap-3 p-3">
                  {s.image ? (
                    <img src={s.image} alt={s.title || ""} className="h-14 w-20 shrink-0 rounded-lg border-2 border-ink/10 object-cover" />
                  ) : (
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border-2 border-ink/5 bg-paper/70">
                      <ImageIcon size={18} className="text-ink-soft/60" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{s.title}</p>
                    {s.subtitle && <p className="truncate text-xs text-ink-soft">{s.subtitle}</p>}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => startEdit(s)}
                      className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-leaf"
                      aria-label="Edit slide"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete("slides", s.id)}
                      className="rounded-lg p-2 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                      aria-label="Hapus slide"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {slides.length === 0 && <EmptyState label="slide" />}
            </div>
          </div>
        )}

        {/* ---------- Halaman / Konten ---------- */}
        {tab === "blocks" && (
          <div>
            <TabHeader
              eyebrow="Kelola konten"
              title="Konten halaman"
              onAdd={() => startEdit({ key: "", title: "", body: "" })}
            />
            <p className="mb-5 text-sm text-ink-soft">
              Konten halaman Profil, PSB, Kelulusan, dan Sambutan Kepsek diambil dari sini.
            </p>
            {editId && (
              <div className="paper-card mb-6 p-6">
                <div className="grid gap-4">
                  <label className="block">
                    <span className={labelCls}>Key</span>
                    <input
                      className={`${inputCls} ${editId !== "new" ? "bg-paper/60 text-ink-soft" : ""}`}
                      value={editForm.key || ""}
                      readOnly={editId !== "new"}
                      onChange={(e) => setEditForm({ ...editForm, key: e.target.value })}
                    />
                    {editId !== "new" && (
                      <span className="mt-1 block text-xs text-ink-soft">Key tidak dapat diubah setelah dibuat.</span>
                    )}
                  </label>
                  <label className="block">
                    <span className={labelCls}>Judul</span>
                    <input
                      className={inputCls}
                      value={editForm.title || ""}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Isi</span>
                    <textarea
                      rows={10}
                      className={inputCls}
                      value={editForm.body || ""}
                      onChange={(e) => setEditForm({ ...editForm, body: e.target.value })}
                    />
                  </label>
                </div>
                <div className="mt-5">{formButtons(() => handleSave("contentBlocks", editForm))}</div>
              </div>
            )}
            <div className="space-y-2">
              {blocks.map((b) => (
                <div key={b.id} className="paper-card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{b.title}</p>
                    <p className="truncate font-mono text-xs text-ink-soft">{b.key}</p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => startEdit(b)}
                      className="rounded-lg p-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-leaf"
                      aria-label="Edit konten"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete("contentBlocks", b.id)}
                      className="rounded-lg p-2 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                      aria-label="Hapus konten"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {blocks.length === 0 && <EmptyState label="konten halaman" />}
            </div>
          </div>
        )}

        {/* ---------- Statistik ---------- */}
        {tab === "stats" && (
          <div className="max-w-lg">
            <div className="mb-5">
              <span className="eyebrow">Angka sekolah</span>
              <h2 className="mt-1.5 font-display text-2xl">Statistik sekolah</h2>
            </div>
            <p className="mb-5 text-sm text-ink-soft">Nilai statistik ditampilkan di halaman depan.</p>
            <div className="grid gap-4">
              {stats.map((s) => (
                <div key={s.id} className="paper-card p-4">
                  <span className={labelCls}>{s.label}</span>
                  <input
                    className={inputCls}
                    value={s.value}
                    onChange={(e) => setStats(stats.map((st) => (st.id === s.id ? { ...st, value: e.target.value } : st)))}
                  />
                </div>
              ))}
              {stats.length === 0 && <EmptyState label="statistik" />}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button onClick={handleSaveStats} className="sticker-btn bg-leaf text-white rounded-xl px-4 py-2 text-sm hover:bg-leaf-dark">
                <Save size={16} /> Simpan statistik
              </button>
              {savedMsg && <span className="ml-1 text-sm font-semibold text-leaf">{savedMsg}</span>}
            </div>
          </div>
        )}

        {/* ---------- Pengaturan ---------- */}
        {tab === "config" && (
          <div className="max-w-3xl">
            <div className="mb-5">
              <span className="eyebrow">Identitas website</span>
              <h2 className="mt-1.5 font-display text-2xl">Pengaturan website</h2>
            </div>
            <p className="mb-5 text-sm text-ink-soft">Informasi umum sekolah yang tampil di seluruh halaman.</p>
            <div className="paper-card p-6">
              <div className="grid gap-4">
                <label className="block">
                  <span className={labelCls}>Nama sekolah</span>
                  <input
                    className={inputCls}
                    value={config.schoolName || ""}
                    onChange={(e) => setConfig({ ...config, schoolName: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className={labelCls}>Alamat</span>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={config.address || ""}
                    onChange={(e) => setConfig({ ...config, address: e.target.value })}
                  />
                </label>
                <div className="grid gap-4 md:grid-cols-3">
                  <label className="block">
                    <span className={labelCls}>Telepon</span>
                    <input
                      className={inputCls}
                      value={config.phone || ""}
                      onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Email</span>
                    <input
                      className={inputCls}
                      value={config.email || ""}
                      onChange={(e) => setConfig({ ...config, email: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>WhatsApp</span>
                    <input
                      className={inputCls}
                      value={config.whatsapp || ""}
                      onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                    />
                  </label>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <label className="block">
                    <span className={labelCls}>URL Instagram</span>
                    <input
                      className={inputCls}
                      value={config.instagramUrl || ""}
                      onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>URL YouTube</span>
                    <input
                      className={inputCls}
                      value={config.youtubeUrl || ""}
                      onChange={(e) => setConfig({ ...config, youtubeUrl: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>URL TikTok</span>
                    <input
                      className={inputCls}
                      value={config.tiktokUrl || ""}
                      onChange={(e) => setConfig({ ...config, tiktokUrl: e.target.value })}
                    />
                  </label>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className={labelCls}>Nama kepala sekolah</span>
                    <input
                      className={inputCls}
                      value={config.principalName || ""}
                      onChange={(e) => setConfig({ ...config, principalName: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className={labelCls}>URL foto kepala sekolah</span>
                    <input
                      className={inputCls}
                      value={config.principalPhoto || ""}
                      onChange={(e) => setConfig({ ...config, principalPhoto: e.target.value })}
                    />
                  </label>
                </div>
                {config.principalPhoto && (
                  <div className="flex items-center gap-3">
                    <img
                      src={config.principalPhoto}
                      alt="Foto kepala sekolah"
                      className="h-16 w-16 rounded-full border-2 border-ink/10 object-cover"
                    />
                    <span className="text-xs text-ink-soft">Preview foto kepala sekolah</span>
                  </div>
                )}
                <label className="block">
                  <span className={labelCls}>Sambutan / pesan selamat datang</span>
                  <textarea
                    rows={4}
                    className={inputCls}
                    value={config.welcomeMsg || ""}
                    onChange={(e) => setConfig({ ...config, welcomeMsg: e.target.value })}
                  />
                </label>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button onClick={handleSaveConfig} className="sticker-btn bg-leaf text-white rounded-xl px-4 py-2 text-sm hover:bg-leaf-dark">
                  <Save size={16} /> Simpan pengaturan
                </button>
                {savedMsg && <span className="ml-1 text-sm font-semibold text-leaf">{savedMsg}</span>}
              </div>
            </div>
          </div>
        )}

        {/* ---------- Instagram ---------- */}
        {tab === "instagram" && (
          <div>
            <div className="mb-5">
              <span className="eyebrow">Media sosial</span>
              <h2 className="mt-1.5 font-display text-2xl">Instagram</h2>
            </div>
            <p className="mb-5 text-sm text-ink-soft">
              Postingan Instagram diambil otomatis bila token API dikonfigurasi. Kelola unggahan manual di sini.
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {instagram.map((p) => (
                <div key={p.id} className="paper-card flex flex-col overflow-hidden">
                  {p.image || p.imageUrl ? (
                    <img
                      src={p.image || p.imageUrl}
                      alt={p.caption || "Postingan Instagram"}
                      className="h-36 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-36 w-full items-center justify-center bg-paper/70">
                      <Instagram size={28} className="text-ink-soft/50" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-1 p-3">
                    <p className="truncate text-sm text-ink-soft">{p.caption || "—"}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <span className="text-xs text-ink-soft">{formatDate(p.timestamp || p.createdAt)}</span>
                      <button
                        onClick={() => handleDelete("instagramPosts", p.id)}
                        className="rounded-lg p-1.5 text-berry/70 transition-colors hover:bg-berry/10 hover:text-berry"
                        aria-label="Hapus postingan"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {instagram.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <Flower className="h-10 w-10 opacity-40" />
                <p className="max-w-xs text-sm text-ink-soft">Belum ada unggahan Instagram.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
