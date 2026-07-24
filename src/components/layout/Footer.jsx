import { Link } from 'react-router-dom';
import { FaLeaf, FaFacebook, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';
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
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <FaLeaf className="text-xl text-primary-light" />
              <span className="text-lg font-semibold text-white">TK Melati</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FaFacebook, href: siteConfig.socialMedia.facebook },
                { icon: FaInstagram, href: siteConfig.socialMedia.instagram },
                { icon: FaYoutube, href: siteConfig.socialMedia.youtube },
                { icon: FaTiktok, href: siteConfig.socialMedia.tiktok },
              ].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-primary-light transition-colors">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-4">{section.title}</h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-500 hover:text-white transition-colors"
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
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {currentYear} TK Melati. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-gray-600">
            <Link to="/faq" className="hover:text-gray-400 transition-colors">FAQ</Link>
            <Link to="/privacy-policy" className="hover:text-gray-400 transition-colors">Kebijakan Privasi</Link>
            <Link to="/kontak" className="hover:text-gray-400 transition-colors">Kontak</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
