import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const [selectedService, setSelectedService] = useState('Security & Safety');

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#202A36] overflow-x-hidden">
          <Navbar onQuoteClick={() => setSelectedService('Security & Safety')} />

          <main className="flex-1">
            <Routes>
              <Route
                path="/"
                element={<HomePage onSelectService={setSelectedService} />}
              />
              <Route
                path="/services"
                element={<ServicesPage onSelectService={setSelectedService} />}
              />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/our-work" element={<OurWorkPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route
                path="/contact"
                element={
                  <ContactPage
                    selectedService={selectedService}
                    onServiceChange={setSelectedService}
                  />
                }
              />
              <Route
                path="/privacy-policy"
                element={<LegalPage type="privacy" />}
              />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer onSelectService={setSelectedService} />
          <BackToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
