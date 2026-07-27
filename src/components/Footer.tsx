import Link from "next/link";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5>TK Melati</h5>
            <p style={{fontSize:'0.82rem',lineHeight:1.8}}>
              Taman Kanak-kanak Melati — lembaga pendidikan anak usia dini yang berkomitmen mencetak generasi cerdas, kreatif, dan berakhlak mulia.
            </p>
            <div className="footer-social mt-3">
              <a href="https://www.instagram.com/tk_melati_cipayunggirang" target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://www.youtube.com/@tkmelati1978" target="_blank" rel="noopener" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="https://www.tiktok.com/@tkmelati.cipayunggirang" target="_blank" rel="noopener" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h5>Profil</h5>
            <div className="d-flex flex-column gap-1">
              <Link href="/profil-kami">Profil Sekolah</Link>
              <Link href="/sambutan-kepala-sekolah">Sambutan Kepsek</Link>
              <Link href="/staf-pengajar">Staf Pengajar</Link>
              <Link href="/fasilitas-sekolah">Fasilitas</Link>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h5>Informasi</h5>
            <div className="d-flex flex-column gap-1">
              <Link href="/informasi">Berita & Artikel</Link>
              <Link href="/agenda-kami">Agenda</Link>
              <Link href="/ekstrakurikuler">Ekstrakurikuler</Link>
              <Link href="/galeri-sekolah">Galeri</Link>
            </div>
          </div>
          <div className="col-lg-4">
            <h5>Kontak</h5>
            <div style={{fontSize:'0.82rem',lineHeight:1.9}}>
              <div><i className="fas fa-map-marker-alt me-2" style={{color:'#FFA500'}}></i>Kp. Cipayung Girang RT 002 RW 006</div>
              <div className="ms-4">Ds. Cipayung, Kec. Megamendung, Kab. Bogor</div>
              <div><i className="fas fa-phone-alt me-2" style={{color:'#FFA500'}}></i><a href="tel:089673348218">089673348218</a></div>
              <div><i className="fas fa-envelope me-2" style={{color:'#FFA500'}}></i><a href="mailto:tk.melati1978@gmail.com">tk.melati1978@gmail.com</a></div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>© {new Date().getFullYear()} TK Melati. All rights reserved.</span>
          <span>Dibuat dengan <i className="fas fa-heart text-danger"></i> untuk pendidikan</span>
        </div>
      </div>
    </footer>
  );
}
