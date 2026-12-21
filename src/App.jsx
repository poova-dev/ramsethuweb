import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import ItineraryPage from './pages/ItineraryPage';
import StaysPage from './pages/StaysPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Ram Setu Boating Tour');
  const [selectedHotel, setSelectedHotel] = useState('No hotel needed');

  const handleOpenBooking = (pkgTitle) => {
    if (pkgTitle) setSelectedPackage(pkgTitle);
    setSelectedHotel('No hotel needed');
    setBookingOpen(true);
  };

  const handleBookWithHotel = (hotelName) => {
    setSelectedPackage('Ram Setu Boating Tour');
    setSelectedHotel(hotelName);
    setBookingOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] overflow-x-hidden">
        <Navbar onOpenBooking={handleOpenBooking} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} onBookWithHotel={handleBookWithHotel} />} />
            <Route path="/tours" element={<ToursPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/itinerary" element={<ItineraryPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/stays" element={<StaysPage onBookWithHotel={handleBookWithHotel} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer onOpenBooking={handleOpenBooking} />
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialPackage={selectedPackage}
          initialHotel={selectedHotel}
        />
      </div>
    </BrowserRouter>
  );
}
