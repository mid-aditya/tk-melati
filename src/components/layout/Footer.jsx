import { Link } from 'react-router-dom';
import { FaLeaf, FaFacebook, FaInstagram, FaYoutube, FaTiktok, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaHeart } from 'react-icons/fa';
import { siteConfig } from '../../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    profil: {
      title: 'Profil',
      links: [
        { name: 'Sejarah & Visi Misi', path: '/profil#sejarah' },
        { name: 'Sambutan Kepala Sekolah', path: '/profil#sambutan' },
        { name: 'Guru & Tenaga Pendidik', path: '/profil#guru' },
        { name: 'Fasilitas', path: '/profil#fasilitas' },
      ],
    },
    program: {
      title: 'Program',
      links: [
        { name: 'Kelompok Bermain', path: '/program#kelompok-bermain' },
        { name: 'TK A', path: '/program#tk-a' },
        { name: 'TK B', path: '/program#tk-b' },
        { name: 'Daily Activity', path: '/daily-activity' },
      ],
    },
    informasi: {
      title: 'Informasi',
      links: [
        { name: 'Berita & Artikel', path: '/berita' },
        { name: 'Kalender Akademik', path: '/kalender' },
        { name: 'Prestasi', path: '/prestasi' },
        { name: 'FAQ', path: '/faq' },
      ],
    },
    layanan: {
      title: 'Layanan',
      links: [
        { name: 'PPDB Online', path: '/ppdb' },
        { name: 'Download Center', path: '/download' },
        { name: 'Virtual Tour', path: '/virtual-tour' },
        { name: 'Testimoni', path: '/testimoni' },
      ],
    },
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                <FaLeaf className="text-2xl text-white" />
              </div>
              <div>
                <span className="text-xl font-bold font-display">TK Melati</span>
                <p className="text-xs text-gray-400">Pendidikan Anak Usia Dini</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              {siteConfig.description}
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-primary-light shrink-0" />
                <span>{siteConfig.address}<br />{siteConfig.city}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-primary-light shrink-0" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary-light shrink-0" />
                <span>{siteConfig.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaClock className="text-primary-light shrink-0" />
                <span>{siteConfig.operatingHours.seninJumat}</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              <a href={siteConfig.socialMedia.facebook} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary/20 flex items-center justify-center text-gray-400 hover:text-primary-light transition-all duration-300 hover:-translate-y-1">
                <FaFacebook />
              </a>
              <a href={siteConfig.socialMedia.instagram} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-warm/20 flex items-center justify-center text-gray-400 hover:text-warm transition-all duration-300 hover:-translate-y-1">
                <FaInstagram />
              </a>
              <a href={siteConfig.socialMedia.youtube} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-red-500/20 flex items-center justify-center text-gray-400 hover:text-red-400 transition-all duration-300 hover:-translate-y-1">
                <FaYoutube />
              </a>
              <a href={siteConfig.socialMedia.tiktok} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:-translate-y-1">
                <FaTiktok />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white mb-4 font-display">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-primary-light transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            &copy; {currentYear} TK Melati. All rights reserved. Made with
            <FaHeart className="text-red-400 text-xs mx-0.5" />
            for early childhood education.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="/faq" className="hover:text-primary-light transition-colors">FAQ</Link>
            <Link to="/privacy-policy" className="hover:text-primary-light transition-colors">Kebijakan Privasi</Link>
            <Link to="/kontak" className="hover:text-primary-light transition-colors">Kontak</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
