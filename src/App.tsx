import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services, type Service } from './components/Services';
import { Footer } from './components/Footer';
import { ContactForm } from './components/ContactForm';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { AnimatedBanner } from './components/AnimatedBanner';

function App() {
  const backgroundImage1 = "/assets/ejecutiveman.jpg";
  const [isContactModalOpen, setContactModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className="bg-slate-900 text-white min-h-screen overflow-x-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage1})` }}
      />
      <div className="fixed inset-0 z-0 bg-slate-900/75" />

      <div className="relative z-10">
        <Header onContactClick={() => setContactModalOpen(true)} />
        <main>
          <Hero />
          <AnimatedBanner onContactClick={() => setContactModalOpen(true)} />
          <Services onServiceClick={setSelectedService} />
        </main>
        <Footer />
      </div>

      <ContactForm 
        isOpen={isContactModalOpen} 
        onClose={() => setContactModalOpen(false)} 
      />
      
      <ServiceDetailModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
      />
    </div>
  );
}

export default App;