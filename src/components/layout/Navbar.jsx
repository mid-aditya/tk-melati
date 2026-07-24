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
    const onScroll = () => setScrolled(window.scrollY > 40);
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
          ? 'bg-white border-b border-gray-200'
          : isHome
            ? 'bg-transparent'
            : 'bg-white border-b border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="TK Melati - Beranda">
            <div className={`w-8 h-8 flex items-center justify-center transition-colors ${
              scrolled || !isHome ? 'text-primary' : 'text-white'
            }`}>
              <FaLeaf className="text-xl" />
            </div>
            <span className={`text-lg font-semibold tracking-tight transition-colors ${
              scrolled || !isHome ? 'text-gray-900' : 'text-white'
            }`}>
              TK Melati
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.filter(n => n.name !== 'PPDB').map((item) => {
              const dropdown = dropdowns.find(d => d.key === item.name.toLowerCase());
              if (dropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(dropdown.key)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      aria-expanded={activeDropdown === dropdown.key}
                      aria-haspopup="true"
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        scrolled || !isHome
                          ? 'text-gray-600 hover:text-gray-900'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.name}
                      <FaChevronDown className={`inline ml-1 text-[9px] transition-transform duration-200 ${
                        activeDropdown === dropdown.key ? 'rotate-180' : ''
                      }`} />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === dropdown.key && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.12 }}
                          className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 py-1"
                        >
                          {dropdown.items.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              className="block px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? scrolled || !isHome ? 'text-gray-900' : 'text-white'
                      : scrolled || !isHome
                        ? 'text-gray-600 hover:text-gray-900'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              to="/ppdb"
              className="ml-4 px-5 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors"
            >
              Daftar PPDB
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 transition-colors ${
              scrolled || !isHome ? 'text-gray-600' : 'text-white'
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-0.5 max-h-[70vh] overflow-y-auto">
              {navigation.filter(n => n.name !== 'PPDB').map((item) => {
                const dropdown = dropdowns.find(d => d.key === item.name.toLowerCase());
                if (dropdown) {
                  return <MobileDropdown key={item.name} label={item.name} items={dropdown.items} />;
                }
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block px-3 py-2.5 text-sm font-medium ${
                      isActive(item.path) ? 'text-primary bg-primary/5' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-gray-100">
                <Link
                  to="/ppdb"
                  className="block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors"
                >
                  Daftar PPDB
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
        className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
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
            <div className="ml-3 pl-3 border-l border-gray-100 py-1 space-y-0.5">
              {items.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-3 py-2 rounded text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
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
