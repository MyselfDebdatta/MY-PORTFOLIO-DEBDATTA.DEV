import { useState, useCallback, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import IntroScene from '@/components/IntroScene';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import InterestsMarquee from '@/components/InterestsMarquee';
import AboutSection from '@/components/AboutSection';
import JourneySection from '@/components/JourneySection';
import TechStackSection from '@/components/TechStackSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import AchievementsWall from '@/components/AchievementsWall';
import ConnectSection from '@/components/ConnectSection';
import Footer from '@/components/Footer';
import { CanvasBackground } from '@/components/CanvasBackground';
import CommandPalette from '@/components/CommandPalette';

const Index = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const reduceMotion = useReducedMotion();

  // Skip the boot gate for visitors who prefer reduced motion.
  useEffect(() => {
    if (reduceMotion) setIntroComplete(true);
  }, [reduceMotion]);

  // Support deep links (#projects, #connect, ...) after the intro unlocks.
  useEffect(() => {
    if (!introComplete) return;
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }, 80);
    return () => clearTimeout(timer);
  }, [introComplete, reduceMotion]);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  // Listen for a global event from the navbar's "Replay Intro" button
  useEffect(() => {
    const replay = () => {
      setIntroComplete(false);
      setIntroKey((k) => k + 1);
    };
    window.addEventListener('replay-intro', replay);
    return () => window.removeEventListener('replay-intro', replay);
  }, []);

  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden">
      {!introComplete && <IntroScene key={introKey} onComplete={handleIntroComplete} />}

      {introComplete && (
        <>
          <CanvasBackground />
          <div className="relative" style={{ zIndex: 10 }}>
            <Navbar />
            <HeroSection />
            <InterestsMarquee />
            <AboutSection />
            <JourneySection />
            <TechStackSection />
            <ExperienceSection />
            <ProjectsSection />
            <AchievementsWall />
            <ConnectSection />
            <Footer />
            <CommandPalette />
          </div>
        </>
      )}
    </div>
  );
};

export default Index;
