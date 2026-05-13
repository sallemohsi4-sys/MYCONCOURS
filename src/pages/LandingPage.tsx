import { useState, useCallback } from 'react';
import BootScreen from '../components/landing/BootScreen';
import HeroSection from '../components/landing/HeroSection';
import ConcoursWorlds from '../components/landing/ConcoursWorlds';
import TrainingMode from '../components/landing/TrainingMode';
import SchoolMap from '../components/landing/SchoolMap';
import ProgressionSystem from '../components/landing/ProgressionSystem';
import AIMentor from '../components/landing/AIMentor';
import PremiumSection from '../components/landing/PremiumSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  const [bootComplete, setBootComplete] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  return (
    <div className="relative">
      {!bootComplete && <BootScreen onComplete={handleBootComplete} />}

      <main>
        <HeroSection />
        <ConcoursWorlds />
        <TrainingMode />
        <SchoolMap />
        <ProgressionSystem />
        <AIMentor />
        <PremiumSection />
        <Footer />
      </main>
    </div>
  );
}
