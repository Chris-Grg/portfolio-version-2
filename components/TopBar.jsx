'use client';

import { useState, useEffect } from 'react';

export default function TopBar({ sections, activeSection, onSectionChange }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="topbar">
      <div className="topbar-tabs">
        {sections.map((section) => (
          <button
            key={section}
            className={`topbar-tab ${activeSection === section ? 'active' : ''}`}
            onClick={() => onSectionChange(section)}
          >
            {section}
          </button>
        ))}
      </div>

      <div className="topbar-right">
        <button className="topbar-icon" title="Search" aria-label="Search">
          🔍
        </button>
        <button className="topbar-icon" title="Settings" aria-label="Settings">
          ⚙️
        </button>
        <div
          className="topbar-icon profile"
          title="Chris Gurung"
          style={{
            backgroundImage: `url('/hero-placeholder.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="topbar-clock">{time}</div>
      </div>
    </div>
  );
}
