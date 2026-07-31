"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogOut, Plus, Edit3, Trash2, Save, FileText, Users, Calendar, Building2, Activity, Image as ImageIcon, Settings, BarChart, Sliders } from "lucide-react";

type Tab = "articles" | "teachers" | "events" | "facilities" | "extracurriculars" | "gallery" | "slides" | "config" | "stats" | "instagram";

export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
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
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("tk-admin-auth");
      if (stored === "true") setAuthed(true);
    }
  }, []);

  const handleLogin = async () => {
    setError("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      localStorage.setItem("tk-admin-auth", "true");
      setAuthed(true);
    } else {
      setError("Username atau password salah");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tk-admin-auth");
    setAuthed(false);
  };

  const api = (res: string) => `/api/bot?type=${res}`;

  const refreshData = async () => {
    const [a, t, e, f, ex, g, s, c, st] = await Promise.all([
      fetch("/api/articles").then((r) => r.json()),
      fetch(api("teachers")).then((r) => r.json()).catch(() => []),
      fetch(api("events")).then((r) => r.json()).catch(() => []),
      fetch(api("facilities")).then((r) => r.json()).catch(() => []),
      fetch(api("extracurriculars")).then((r) => r.json()).catch(() => []),
      fetch(api("galleryItems")).then((r) => r.json()).catch(() => []),
      fetch(api("slides")).then((r) => r.json()).catch(() => []),
      fetch("/api/config").then((r) => r.json()).catch(() => ({})),
      fetch(api("stats")).then((r) => r.json()).catch(() => []),
    ]);
    setArticles(a);
    setTeachers(t);
    setEvents(e);
    setFacilities(f);
    setExtracurriculars(ex);
    setGallery(g);
    setSlides(s);
    setConfig(c);
    setStats(st);
  };

  useEffect(() => {
    if (authed) refreshData();
  }, [authed]);

  const handleSave = async (resource: string, data: any) => {
    const method = data.id ? "PUT" : "POST";
    const res = await fetch(data.id ? `${api(resource)}` : `${api(resource)}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) { setEditId(null); setEditForm({}); refreshData(); }
  };

  const handleDelete = async (resource: string, id: string) => {
    if (!confirm("Hapus?")) return;
    await fetch(`${api(resource)}?id=${id}`, { method: "DELETE" });
    refreshData();
  };

  const startEdit = (data: any) => {
    setEditId(data.id || "new");
    setEditForm({ ...data });
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditForm({});
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background:'linear-gradient(135deg, #0B2E5E 0%, #14508C 100%)'}}>
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
          <div className="flex items-center justify-center w-14 h-14 bg-navy rounded-full mx-auto mb-4">
            <Lock size={24} className="text-white" />
          </div>
          <h1 className="text-center text-navy font-bold text-xl mb-1">Admin TK Melati</h1>
          <p className="text-center text-gray-400 text-xs mb-6">Masuk ke panel administrasi</p>
          {error && <p className="text-red text-sm mb-3 text-center">{error}</p>}
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20" autoComplete="username" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20" autoComplete="current-password" />
            <button type="submit" className="w-full bg-navy text-white py-2.5 rounded-lg font-semibold hover:bg-navy-dark transition-all">Masuk</button>
          </form>
          <p className="text-xs text-center text-gray-400 mt-4">Default: admin / admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-navy text-white px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">Admin TK Melati</h1>
        <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"><LogOut size={16} /> Logout</button>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { id: "articles" as Tab, label: "Artikel", icon: <FileText size={16} /> },
            { id: "teachers" as Tab, label: "Guru", icon: <Users size={16} /> },
            { id: "events" as Tab, label: "Agenda", icon: <Calendar size={16} /> },
            { id: "facilities" as Tab, label: "Fasilitas", icon: <Building2 size={16} /> },
            { id: "extracurriculars" as Tab, label: "Ekskul", icon: <Activity size={16} /> },
            { id: "gallery" as Tab, label: "Galeri", icon: <ImageIcon size={16} /> },
            { id: "slides" as Tab, label: "Slide", icon: <Sliders size={16} /> },
            { id: "config" as Tab, label: "Pengaturan", icon: <Settings size={16} /> },
            { id: "stats" as Tab, label: "Statistik", icon: <BarChart size={16} /> },
          ].map((t) => (
            <button key={t.id} onClick={() => { setTab(t.id); cancelEdit(); }} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? "bg-navy text-white" : "bg-white text-gray-600 hover:bg-gray-50 shadow-sm"}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Articles */}
        {tab === "articles" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Daftar Artikel</h2>
              <button onClick={() => startEdit({ title: "", slug: "", excerpt: "", content: "", image: "", published: true })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid gap-4 mb-4">
                  <input placeholder="Judul" value={editForm.title || ""} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input placeholder="Slug (otomatis)" value={editForm.slug || ""} onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                    <input placeholder="URL Gambar" value={editForm.image || ""} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  </div>
                  <input placeholder="Ringkasan" value={editForm.excerpt || ""} onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <textarea placeholder="Konten" value={editForm.content || ""} onChange={(e) => setEditForm({ ...editForm, content: e.target.value })} rows={8} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={editForm.published ?? true} onChange={(e) => setEditForm({ ...editForm, published: e.target.checked })} />
                    Publikasikan
                  </label>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave("articles", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="space-y-2">
              {articles.map((a) => (
                <div key={a.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-sm text-gray-800">{a.title}</p>
                    <p className="text-xs text-gray-400">{new Date(a.createdAt).toLocaleDateString("id-ID")}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(a)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Edit3 size={16} className="text-navy" /></button>
                    <button onClick={() => handleDelete("articles", a.id)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Trash2 size={16} className="text-red" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Teachers */}
        {tab === "teachers" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Daftar Guru</h2>
              <button onClick={() => startEdit({ name: "", title: "" })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input placeholder="Nama" value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Jabatan" value={editForm.title || ""} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave("teachers", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {teachers.map((t) => (
                <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm text-center">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.title}</p>
                  <div className="flex gap-2 justify-center mt-2">
                    <button onClick={() => startEdit(t)} className="text-navy text-xs hover:underline">Edit</button>
                    <button onClick={() => handleDelete("teachers", t.id)} className="text-red text-xs hover:underline">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events */}
        {tab === "events" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Daftar Agenda</h2>
              <button onClick={() => startEdit({ title: "", date: "", type: "academic" })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid gap-4 mb-4">
                  <input placeholder="Judul" value={editForm.title || ""} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="date" value={editForm.date ? editForm.date.toString().split("T")[0] : ""} onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                    <select value={editForm.type || "academic"} onChange={(e) => setEditForm({ ...editForm, type: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                      <option value="academic">Akademik</option>
                      <option value="holiday">Libur</option>
                      <option value="other">Lainnya</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave("events", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="space-y-1">
              {events.map((e) => (
                <div key={e.id} className="bg-white p-3 rounded-lg shadow-sm flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString("id-ID")}</span>
                    <span className="text-sm font-medium">{e.title}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit({ ...e, date: e.date.toString().split("T")[0] })} className="text-navy text-xs hover:underline">Edit</button>
                    <button onClick={() => handleDelete("events", e.id)} className="text-red text-xs hover:underline">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Facilities */}
        {tab === "facilities" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Daftar Fasilitas</h2>
              <button onClick={() => startEdit({ name: "", slug: "", description: "" })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input placeholder="Nama" value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Slug" value={editForm.slug || ""} onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <input placeholder="Deskripsi" value={editForm.description || ""} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-full mb-4" />
                <div className="flex gap-2">
                  <button onClick={() => handleSave("facilities", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {facilities.map((f) => (
                <div key={f.id} className="bg-white p-4 rounded-xl shadow-sm text-center">
                  <Building2 size={20} className="text-navy mx-auto mb-2" />
                  <p className="font-semibold text-sm">{f.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{f.description}</p>
                  <div className="flex gap-2 justify-center mt-2">
                    <button onClick={() => startEdit(f)} className="text-navy text-xs hover:underline">Edit</button>
                    <button onClick={() => handleDelete("facilities", f.id)} className="text-red text-xs hover:underline">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Extracurriculars */}
        {tab === "extracurriculars" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Daftar Ekstrakurikuler</h2>
              <button onClick={() => startEdit({ name: "", slug: "", description: "" })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input placeholder="Nama" value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Slug" value={editForm.slug || ""} onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <input placeholder="Deskripsi" value={editForm.description || ""} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-full mb-4" />
                <div className="flex gap-2">
                  <button onClick={() => handleSave("extracurriculars", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {extracurriculars.map((e) => (
                <div key={e.id} className="bg-white p-4 rounded-xl shadow-sm text-center">
                  <Activity size={20} className="text-red mx-auto mb-2" />
                  <p className="font-semibold text-sm">{e.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{e.description}</p>
                  <div className="flex gap-2 justify-center mt-2">
                    <button onClick={() => startEdit(e)} className="text-navy text-xs hover:underline">Edit</button>
                    <button onClick={() => handleDelete("extracurriculars", e.id)} className="text-red text-xs hover:underline">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        {tab === "gallery" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Galeri Foto</h2>
              <button onClick={() => startEdit({ image: "", caption: "", category: "kegiatan" })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid gap-4 mb-4">
                  <input placeholder="URL Gambar" value={editForm.image || ""} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Keterangan" value={editForm.caption || ""} onChange={(e) => setEditForm({ ...editForm, caption: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <select value={editForm.category || "kegiatan"} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                    <option value="kegiatan">Kegiatan</option>
                    <option value="siswa">Siswa</option>
                    <option value="Acara">Acara</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave("galleryItems", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {gallery.map((g) => (
                <div key={g.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <img src={g.image} alt={g.caption || ""} className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <p className="text-xs font-medium text-gray-700 truncate">{g.caption || "—"}</p>
                    <p className="text-xs text-gray-400 mt-1">{g.category}</p>
                    <button onClick={() => handleDelete("galleryItems", g.id)} className="text-red text-xs mt-2 hover:underline">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Slides */}
        {tab === "slides" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">Hero Slide</h2>
              <button onClick={() => startEdit({ title: "", subtitle: "", image: "", link: "", sortOrder: slides.length, active: true })} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Plus size={16} /> Tambah</button>
            </div>
            {editId && (
              <div className="bg-white p-6 rounded-xl shadow-sm mb-4">
                <div className="grid gap-4 mb-4">
                  <input placeholder="Judul" value={editForm.title || ""} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Subjudul" value={editForm.subtitle || ""} onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="URL Gambar" value={editForm.image || ""} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Link (opsional)" value={editForm.link || ""} onChange={(e) => setEditForm({ ...editForm, link: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="number" placeholder="Urutan" value={editForm.sortOrder ?? 0} onChange={(e) => setEditForm({ ...editForm, sortOrder: parseInt(e.target.value) || 0 })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={editForm.active ?? true} onChange={(e) => setEditForm({ ...editForm, active: e.target.checked })} />
                      Aktif
                    </label>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleSave("slides", editForm)} className="flex items-center gap-1 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold"><Save size={16} /> Simpan</button>
                  <button onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">Batal</button>
                </div>
              </div>
            )}
            <div className="space-y-2">
              {slides.map((s) => (
                <div key={s.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
                  <img src={s.image} alt={s.title} className="w-20 h-14 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800 truncate">{s.title}</p>
                    {s.subtitle && <p className="text-xs text-gray-400 truncate">{s.subtitle}</p>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => startEdit(s)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Edit3 size={16} className="text-navy" /></button>
                    <button onClick={() => handleDelete("slides", s.id)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Trash2 size={16} className="text-red" /></button>
                  </div>
                </div>
              ))}
              {slides.length === 0 && <p className="text-sm text-gray-400 text-center py-8">Belum ada slide. Tambahkan slide baru.</p>}
            </div>
          </div>
        )}

        {/* Config */}
        {tab === "config" && (
          <div>
            <h2 className="font-semibold text-gray-800 mb-4">Pengaturan Website</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="grid gap-4 mb-4">
                <input placeholder="Nama Sekolah" value={config.schoolName || ""} onChange={(e) => setConfig({ ...config, schoolName: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                <textarea placeholder="Alamat" value={config.address || ""} onChange={(e) => setConfig({ ...config, address: e.target.value })} rows={2} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                <div className="grid md:grid-cols-2 gap-4">
                  <input placeholder="Telepon" value={config.phone || ""} onChange={(e) => setConfig({ ...config, phone: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="Email" value={config.email || ""} onChange={(e) => setConfig({ ...config, email: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="WhatsApp" value={config.whatsapp || ""} onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <input placeholder="URL Instagram" value={config.instagramUrl || ""} onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="URL YouTube" value={config.youtubeUrl || ""} onChange={(e) => setConfig({ ...config, youtubeUrl: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                  <input placeholder="URL TikTok" value={config.tiktokUrl || ""} onChange={(e) => setConfig({ ...config, tiktokUrl: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <input placeholder="Nama Kepala Sekolah" value={config.principalName || ""} onChange={(e) => setConfig({ ...config, principalName: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                <input placeholder="URL Foto Kepala Sekolah" value={config.principalPhoto || ""} onChange={(e) => setConfig({ ...config, principalPhoto: e.target.value })} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
                {config.principalPhoto && (
                  <div className="flex items-center gap-3 mt-1">
                    <img src={config.principalPhoto} alt="Foto Kepsek" className="w-16 h-16 rounded-full object-cover border-2 border-gray-200" />
                    <span className="text-xs text-gray-400">Preview foto kepala sekolah</span>
                  </div>
                )}
                <textarea placeholder="Sambutan / Welcome Message" value={config.welcomeMsg || ""} onChange={(e) => setConfig({ ...config, welcomeMsg: e.target.value })} rows={4} className="px-4 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <button onClick={async () => {
                const res = await fetch("/api/config", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(config),
                });
                if (res.ok) alert("Pengaturan berhasil disimpan!");
              }} className="flex items-center gap-1 bg-navy text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Save size={16} /> Simpan Pengaturan</button>
            </div>
          </div>
        )}

        {/* Stats */}
        {tab === "stats" && (
          <div>
            <h2 className="font-semibold text-gray-800 mb-4">Statistik Sekolah</h2>
            <p className="text-sm text-gray-500 mb-4">Edit nilai statistik yang ditampilkan di halaman depan.</p>
            <div className="grid md:grid-cols-2 gap-4 max-w-lg">
              {stats.map((s) => (
                <div key={s.id} className="bg-white p-4 rounded-xl shadow-sm">
                  <p className="text-xs text-gray-400 mb-1">{s.label}</p>
                  <input value={s.value} onChange={(e) => {
                    setStats(stats.map((st) => st.id === s.id ? { ...st, value: e.target.value } : st));
                  }} className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-full" />
                </div>
              ))}
            </div>
            <button onClick={async () => {
              await Promise.all(stats.map((s) =>
                fetch(`/api/bot/stats`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ id: s.id, value: s.value, label: s.label }),
                })
              ));
              alert("Statistik berhasil disimpan!");
            }} className="mt-4 flex items-center gap-1 bg-navy text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-navy-dark transition-all"><Save size={16} /> Simpan Statistik</button>
          </div>
        )}
      </div>
    </div>
  );
}
