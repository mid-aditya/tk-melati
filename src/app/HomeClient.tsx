"use client";

import { useState, useEffect } from "react";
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

export default function HomeClient({ config, stats, articles, teachers, facilities, extracurriculars, events, instagram, slides }: Props) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <>
      {/* Hero Slider */}
      <section className="hero-slider">
        {slides.map((s, i) => (
          <div key={i} className={`slider-item ${i === slide ? '' : 'd-none'}`}>
            <img src={s.image || s.img} alt="" />
            <div className="slider-overlay"></div>
            <div className="slider-caption">
              <h3>{s.title}</h3>
              <p>{s.subtitle || s.desc || ""}</p>
              <Link href={s.link || "/informasi"} className="btn-more">
                Selengkapnya <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Welcome + Stats */}
      <section className="welcome-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="welcome-card">
                <h4>Sambutan Kepala Sekolah</h4>
                <p className="fw-semibold" style={{color:'#003D7A',fontSize:'0.85rem'}}>{config?.principalName}</p>
                <div style={{width:'40px',height:'3px',background:'#FFA500',borderRadius:'2px',marginBottom:'14px'}}></div>
                <p style={{fontSize:'0.9rem',color:'#555',lineHeight:1.8}}>{config?.welcomeMsg}</p>
                <Link href="/sambutan-kepala-sekolah" className="btn btn-sm" style={{background:'#003D7A',color:'#fff',borderRadius:'20px',padding:'6px 20px'}}>
                  Selengkapnya <i className="fas fa-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="welcome-card">
                <h4>Statistik Data Sekolah</h4>
                <div style={{width:'40px',height:'3px',background:'#FFA500',borderRadius:'2px',marginBottom:'14px'}}></div>
                <div className="row g-0">
                  {stats.map((s) => (
                    <div key={s.id} className="col-4 stat-box">
                      <div className="stat-num">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section className="bg-section py-4">
        <div className="container">
          <div className="section-header">
            <div>
              <h3 className="section-title">Agenda</h3>
              <p className="section-subtitle">Agenda kegiatan dan aktifitas sesuai dengan kalender pendidikan</p>
            </div>
            <Link href="/agenda-kami" className="btn-link">Selengkapnya <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="row g-2">
            {events.slice(0, 6).map((e) => (
              <div key={e.id} className="col-md-6 col-lg-4">
                <div className="agenda-item">
                  <i className="fas fa-calendar-alt date-icon"></i>
                  <div>
                    <div style={{fontSize:'0.78rem',color:'#adb5bd'}}>
                      {new Date(e.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </div>
                    <div style={{fontSize:'0.85rem',fontWeight:500,color:'#333'}}>{e.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-5">
        <div className="container">
          <div className="section-header">
            <div>
              <h3 className="section-title">Berita, Artikel & Informasi</h3>
              <p className="section-subtitle">Berita, artikel & informasi sekolah kami</p>
            </div>
            <Link href="/informasi" className="btn-link">Selengkapnya <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="row g-3">
            {articles.map((a) => (
              <div key={a.id} className="col-md-6 col-lg-4">
                <Link href={`/berita/${a.slug}`} style={{textDecoration:'none',color:'inherit'}}>
                  <div className="news-card">
                    <img src={a.image} alt={a.title} loading="lazy" />
                    <div className="card-body">
                      <div className="card-date">{new Date(a.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</div>
                      <h6 style={{fontWeight:600,color:'#333',marginTop:4,fontSize:'0.92rem'}}>{a.title}</h6>
                      <p style={{fontSize:'0.82rem',color:'#6c757d',marginTop:4}}>{a.excerpt}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="bg-section py-5">
        <div className="container">
          <div className="section-header">
            <div>
              <h3 className="section-title">Staf Pengajar</h3>
              <p className="section-subtitle">Staf tenaga pengajar pada sekolah kami</p>
            </div>
            <Link href="/staf-pengajar" className="btn-link">Selengkapnya <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="row g-3">
            {teachers.map((t) => (
              <div key={t.id} className="col-6 col-md-4 col-lg-3">
                <div className="item-card">
                  <div className="icon-circle"><i className="fas fa-user"></i></div>
                  <h5>{t.name}</h5>
                  <p>{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h3 className="section-title">Fasilitas Sekolah</h3>
            <p className="section-subtitle">Fasilitas sekolah yang kami miliki</p>
          </div>
          <div className="row g-3">
            {facilities.map((f) => (
              <div key={f.id} className="col-6 col-md-4 col-lg-2">
                <div className="item-card">
                  <div className="icon-circle"><i className="fas fa-building"></i></div>
                  <h5>{f.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurriculars */}
      <section className="bg-section py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h3 className="section-title">Ekstrakurikuler</h3>
            <p className="section-subtitle">Ekstrakurikuler yang ada di Sekolah kami</p>
          </div>
          <div className="row g-3">
            {extracurriculars.map((e) => (
              <div key={e.id} className="col-6 col-md-4 col-lg-2">
                <div className="item-card">
                  <div className="icon-circle"><i className="fas fa-futbol"></i></div>
                  <h5>{e.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      {instagram.length > 0 && (
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-4">
              <h3 className="section-title">Instagram</h3>
              <p className="section-subtitle">Ikuti kami di Instagram @tk_melati_cipayunggirang</p>
            </div>
            <div className="row g-2">
              {instagram.map((post) => (
                <div key={post.id} className="col-4 col-md-3">
                  <a href={post.permalink} target="_blank" rel="noopener" className="d-block" style={{borderRadius:'8px',overflow:'hidden',position:'relative',aspectRatio:'1/1'}}>
                    <img src={post.imageUrl} alt="" style={{width:'100%',height:'100%',objectFit:'cover',transition:'transform 0.3s'}} className="hover-scale" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
