import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoTicker from './components/LogoTicker';
import FeaturesShowcase from './components/FeaturesShowcase';
import Glance from './components/Glance';
import AzureSecurity from './components/AzureSecurity';
import SavingsCalculator from './components/SavingsCalculator';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen w-full flex flex-col font-sans select-none overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoTicker />
        <FeaturesShowcase />
        <Glance />
        <AzureSecurity />
        <SavingsCalculator />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
