import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import AdminLayout from './components/layout/AdminLayout'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Programs from './pages/Programs'
import Gallery from './pages/Gallery'
import News from './pages/News'
import Calendar from './pages/Calendar'
import Achievements from './pages/Achievements'
import PPDB from './pages/PPDB'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Downloads from './pages/Downloads'
import Testimonials from './pages/Testimonials'
import VirtualTour from './pages/VirtualTour'
import DailyActivity from './pages/DailyActivity'
import FoodMenu from './pages/FoodMenu'
import AdminDashboard from './pages/admin/Dashboard'
import PrivacyPolicy from './pages/PrivacyPolicy'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/program" element={<Programs />} />
        <Route path="/galeri" element={<Gallery />} />
        <Route path="/berita" element={<News />} />
        <Route path="/kalender" element={<Calendar />} />
        <Route path="/prestasi" element={<Achievements />} />
        <Route path="/ppdb" element={<PPDB />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/kontak" element={<Contact />} />
        <Route path="/download" element={<Downloads />} />
        <Route path="/testimoni" element={<Testimonials />} />
        <Route path="/virtual-tour" element={<VirtualTour />} />
        <Route path="/daily-activity" element={<DailyActivity />} />
        <Route path="/menu-makanan" element={<FoodMenu />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}
