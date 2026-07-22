import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLeaf, FaTachometerAlt, FaImages, FaSchool, FaChalkboardTeacher, FaBook, FaNewspaper, FaCamera, FaCalendarAlt, FaTrophy, FaUserGraduate, FaQuestionCircle, FaDownload, FaStar, FaUsers, FaShieldAlt, FaCog, FaChevronLeft, FaChevronRight, FaSignOutAlt, FaBell, FaSearch, FaBars } from 'react-icons/fa';
import { adminMenuItems } from '../../data';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileSidebar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebar(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 72 }}
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-50 shadow-sm ${
          mobileSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } transition-all duration-300`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className={`flex items-center h-16 border-b border-gray-100 px-4 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
            {sidebarOpen ? (
              <Link to="/admin" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <FaLeaf className="text-sm text-white" />
                </div>
                <span className="font-bold text-gray-800 font-display">Admin Panel</span>
              </Link>
            ) : (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <FaLeaf className="text-sm text-white" />
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex w-6 h-6 rounded-full bg-gray-100 items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
            >
              {sidebarOpen ? <FaChevronLeft className="text-xs" /> : <FaChevronRight className="text-xs" />}
            </button>
          </div>

          {/* Menu */}
          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            {adminMenuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileSidebar(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(item.path) ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`}
                title={!sidebarOpen ? item.name : undefined}
              >
                <span className="text-lg">{(() => {
                  const icons = { FaTachometerAlt, FaImages, FaSchool, FaChalkboardTeacher, FaBook, FaNewspaper, FaCamera, FaCalendarAlt, FaTrophy, FaUserGraduate, FaQuestionCircle, FaDownload, FaStar, FaUsers, FaShieldAlt, FaCog };
                  const Icon = icons[item.icon];
                  return Icon ? <Icon /> : null;
                })()}</span>
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className={`border-t border-gray-100 p-3 ${sidebarOpen ? '' : 'text-center'}`}>
            <Link to="/" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all duration-200 ${sidebarOpen ? '' : 'justify-center'}`}>
              <FaSignOutAlt className="text-gray-400" />
              {sidebarOpen && <span>Kembali ke Website</span>}
            </Link>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-65' : 'lg:ml-18'}`}>
        {/* Top bar */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-30">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileSidebar(true)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                <FaBars />
              </button>
              <div className="relative hidden sm:block">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Cari..."
                  className="pl-9 pr-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 w-64"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors">
                <FaBell />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-semibold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
