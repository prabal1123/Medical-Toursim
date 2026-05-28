import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SpecialtiesPage from './pages/SpecialtiesPage';
import SpecialtyDetailPage from './pages/SpecialtyDetailPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ScrollToTop from "./ScrollToTop";
import HospitalDetailPage from './pages/HospitalDetailPage';
import DoctorDetailPage from './pages/DoctorDetailPage';

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/specialties" element={<SpecialtiesPage />} />
        <Route path="/specialties/:slug" element={<SpecialtyDetailPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/hospitals/:slug" element={<HospitalDetailPage />} />
        <Route path="/doctors/:slug" element={<DoctorDetailPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;