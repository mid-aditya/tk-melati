import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaChevronDown, FaLeaf, FaGraduationCap, FaInfoCircle, FaNewspaper, FaPhoneAlt } from 'react-icons/fa';
import { navigation, navDropdowns } from '../../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const dropdowns = [
    { key: 'profil', label: 'Profil', items: navDropdowns.profil, icon: FaInfoCircle },
    { key: 'informasi', label: 'Informasi', items: navDropdowns.informasi, icon: FaNewspaper },
    { key: 'layanan', label: 'Layanan', items: navDropdowns.layanan, icon: FaGraduationCap },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                scrolled ? 'bg-gradient-to-br from-primary to-secondary shadow-lg' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <FaLeaf className="text-2xl text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold leading-tight transition-colors font-display ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}>
                TK Melati
              </span>
              <span className={`text-xs leading-tight transition-colors ${
                scrolled ? 'text-gray-500' : 'text-white/80'
              }`}>
                PAUD Berkualitas
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Beranda */}
            <Link
              to="/"
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                isActive('/')
                  ? scrolled ? 'bg-primary/10 text-primary' : 'bg-white/20 text-white'
                  : scrolled ? 'text-gray-600 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              Beranda
            </Link>

            {/* Dropdowns */}
            {dropdowns.map(({ key, label, items, icon: Icon }) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setActiveDropdown(key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    scrolled ? 'text-gray-600 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="text-xs" />
                  {label}
                  <FaChevronDown className={`text-xs transition-transform duration-300 ${activeDropdown === key ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeDropdown === key && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                    >
                      {items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-5 py-3 text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-200"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Direct links */}
            {navigation.filter(n => !n.highlight && !['Beranda'].includes(n.name)).slice(0, 1).map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? scrolled ? 'bg-primary/10 text-primary' : 'bg-white/20 text-white'
                    : scrolled ? 'text-gray-600 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* PPDB Button */}
            <Link
              to="/ppdb"
              className="ml-3 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              PPDB Online
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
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
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1 max-h-[80vh] overflow-y-auto">
              <MobileNavItem to="/" label="Beranda" icon={FaLeaf} isActive={isActive('/')} />
              {dropdowns.map(({ key, label, items, icon: Icon }) => (
                <MobileDropdown key={key} label={label} icon={Icon} items={items} isActive={isActive} />
              ))}
              <MobileNavItem to="/berita" label="Berita" icon={FaNewspaper} isActive={isActive('/berita')} />
              <MobileNavItem to="/kontak" label="Kontak" icon={FaPhoneAlt} isActive={isActive('/kontak')} />
              <div className="pt-4">
                <Link
                  to="/ppdb"
                  className="block w-full text-center px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark transition-all duration-300 shadow-lg"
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

function MobileNavItem({ to, label, icon: Icon, isActive }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
      }`}
    >
      <Icon className="text-base" />
      {label}
    </Link>
  );
}

function MobileDropdown({ label, icon: Icon, items }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-all duration-200"
      >
        <span className="flex items-center gap-3">
          <Icon className="text-base" />
          {label}
        </span>
        <FaChevronDown className={`text-xs transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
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
            <div className="ml-8 pl-4 border-l-2 border-primary/20 mt-1 space-y-1 pb-2">
              {items.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block px-4 py-2.5 rounded-lg text-sm text-gray-600 hover:text-primary hover:bg-primary/5 transition-all duration-200"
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
