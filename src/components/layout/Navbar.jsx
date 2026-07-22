import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaChevronDown, FaLeaf } from 'react-icons/fa';
import { navigation, navDropdowns } from '../../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const dropdowns = [
    { key: 'profil', label: 'Profil', items: navDropdowns.profil },
    { key: 'informasi', label: 'Informasi', items: navDropdowns.informasi },
    { key: 'layanan', label: 'Layanan', items: navDropdowns.layanan },
  ];

  const isHome = location.pathname === '/';
  const isActive = (path) => location.pathname === path;

  return (
    <nav
      role="navigation"
      aria-label="Navigasi utama"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-100/80 shadow-sm'
          : isHome
            ? 'bg-transparent'
            : 'bg-white border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="TK Melati - Beranda">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center group-hover:bg-primary-dark transition-colors">
              <FaLeaf className="text-base text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className={`text-base font-bold font-display transition-colors ${
                scrolled || !isHome ? 'text-gray-900' : 'text-white'
              }`}>
                TK Melati
              </span>
              <span className={`text-[10px] font-medium tracking-wider transition-colors ${
                scrolled || !isHome ? 'text-gray-400' : 'text-white/70'
              }`}>
                PAUD BERKUALITAS
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {/* Beranda */}
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/')
                  ? scrolled || !isHome ? 'text-primary bg-primary/5' : 'text-white bg-white/10'
                  : scrolled || !isHome ? 'text-gray-600 hover:text-primary hover:bg-gray-50' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Beranda
            </Link>

            {/* Dropdowns */}
            {dropdowns.map(({ key, label, items }) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  aria-expanded={activeDropdown === key}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    scrolled || !isHome ? 'text-gray-600 hover:text-primary hover:bg-gray-50' : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {label}
                  <FaChevronDown className={`text-[10px] transition-transform duration-200 ${activeDropdown === key ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeDropdown === key && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 overflow-hidden"
                    >
                      {items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-4 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Direct link */}
            <Link
              to="/berita"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/berita')
                  ? scrolled || !isHome ? 'text-primary bg-primary/5' : 'text-white bg-white/10'
                  : scrolled || !isHome ? 'text-gray-600 hover:text-primary hover:bg-gray-50' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Berita
            </Link>

            {/* PPDB CTA */}
            <Link
              to="/ppdb"
              className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-primary-dark shadow-sm hover:shadow transition-all duration-200"
            >
              Daftar PPDB
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled || !isHome ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-0.5 max-h-[70vh] overflow-y-auto">
              <Link
                to="/"
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive('/') ? 'text-primary bg-primary/5' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Beranda
              </Link>
              {dropdowns.map(({ key, label, items }) => (
                <MobileDropdown key={key} label={label} items={items} />
              ))}
              <Link
                to="/berita"
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive('/berita') ? 'text-primary bg-primary/5' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Berita
              </Link>
              <Link
                to="/kontak"
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                  isActive('/kontak') ? 'text-primary bg-primary/5' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Kontak
              </Link>
              <div className="pt-3 mt-3 border-t border-gray-100">
                <Link
                  to="/ppdb"
                  className="block w-full text-center px-4 py-3 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors"
                >
                  Daftar PPDB Online
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function MobileDropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        {label}
        <FaChevronDown className={`text-[10px] text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="ml-4 pl-3 border-l-2 border-gray-100 py-1 space-y-0.5">
              {items.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-4 py-2 rounded-lg text-sm text-gray-500 hover:text-primary hover:bg-gray-50 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
