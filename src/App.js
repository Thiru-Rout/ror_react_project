import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Header from './components/Header';
import './App.css';
import HeroSection from './components/HeroSection';
import TrustedBusinesses from './components/TrustedBusinesses';
import ServicesSection from './components/ServicesSection';
import ClientTestimonials from './components/ClientTestimonials';
import EngagementModels from './components/EngagementModels';
import Footer from './components/Footer';
import RequestCallback from './components/RequestCallback';


function App() {
  return (
    <div className='wrapper'>
      <Header />
      <HeroSection />
      <TrustedBusinesses />
      <ServicesSection />
      <ClientTestimonials />
      <EngagementModels />
      <Footer />
      <RequestCallback />
    </div>
  );
}

export default App;
