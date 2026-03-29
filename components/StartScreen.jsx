'use client';

import { useEffect, useRef } from 'react';
import ParticleCanvas from './ParticleCanvas';

export default function StartScreen({ onStart, transitioning }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const lineRef = useRef(null);
  const promptRef = useRef(null);

  useEffect(() => {
    // Animate entrance
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const line = lineRef.current;
    const prompt = promptRef.current;

    const timers = [];

    timers.push(setTimeout(() => {
      if (title) {
        title.style.transition = 'opacity 1s ease, transform 1s ease';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
      }
    }, 400));

    timers.push(setTimeout(() => {
      if (subtitle) {
        subtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
      }
    }, 900));

    timers.push(setTimeout(() => {
      if (line) {
        line.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        line.style.opacity = '1';
        line.style.transform = 'scaleX(1)';
      }
    }, 1200));

    timers.push(setTimeout(() => {
      if (prompt) {
        prompt.style.opacity = '0.3';
      }
    }, 1600));

    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart]);

  // Animate out
  useEffect(() => {
    if (transitioning && containerRef.current) {
      containerRef.current.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      containerRef.current.style.opacity = '0';
      containerRef.current.style.transform = 'scale(1.05)';
    }
  }, [transitioning]);

  return (
    <div
      ref={containerRef}
      className="start-screen"
      onClick={onStart}
      role="button"
      tabIndex={0}
    >
      <div
        className="start-bg"
        style={{
          backgroundImage: `url('/hero-placeholder.svg')`,
        }}
      />
      <ParticleCanvas />
      <div className="start-content">
        <h1 ref={titleRef} className="start-title text-red-600">
          CHRIS GURUNG
        </h1>
        <p ref={subtitleRef} className="start-subtitle">
          Full-Stack Developer
        </p>
        <div ref={lineRef} className="start-line" />
        <p ref={promptRef} className="start-prompt">
          PRESS ENTER OR CLICK TO START
        </p>
      </div>
    </div>
  );
}
