import { useState } from 'react';
import Hero from './components/Hero';
import Details from './components/Details';
import Outcomes from './components/Outcomes';
import FAQ from './components/FAQ';
import RegistrationForm from './components/RegistrationForm';
import Submissions from './components/Submissions'; 

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'dashboard'>('landing');

  const scrollToRegister = () => {
    document.getElementById('register-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // If the routing state flips, render the submissions panel instead
  if (currentScreen === 'dashboard') {
    return <Submissions onBackToHome={() => setCurrentScreen('landing')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-500 selection:text-white">
      <Hero onEnrollClick={scrollToRegister} />
      <Details />
      <Outcomes />
      <div className="bg-slate-100 py-20 border-t border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <FAQ />
          </div>
          <div id="register-section" className="lg:col-span-5">
            {/* 🔥 THIS LINE WAS MISSING THE PROPERTY PROPERTY LINK: */}
            <RegistrationForm onRoutingSuccess={() => setCurrentScreen('dashboard')} />
          </div>
        </div>
      </div>
    </div>
  );
}