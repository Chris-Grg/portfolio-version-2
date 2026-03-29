'use client';

import { useState, useCallback } from 'react';
import StartScreen from '@/components/StartScreen';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [started, setStarted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const handleStart = useCallback(() => {
    if (transitioning) return;
    setTransitioning(true);
    // Let the start screen animate out, then show dashboard
    setTimeout(() => {
      setStarted(true);
    }, 800);
  }, [transitioning]);

  return (
    <>
      {!started && (
        <StartScreen onStart={handleStart} transitioning={transitioning} />
      )}
      <Dashboard active={started} />
    </>
  );
}
