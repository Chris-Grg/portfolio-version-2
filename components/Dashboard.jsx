'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from './TopBar';
import CardRow from './CardRow';
import DetailPanel from './DetailPanel';
import ExperienceTrail from './ExperienceTrail';
import SkillDrawer from './SkillDrawer';
import {
  SECTIONS,
  sectionIcons,
  aboutData,
  projectsData,
  skillsData,
  experienceData,
} from '@/data/seedData';

function getSectionItems(section) {
  switch (section) {
    case 'About':
      return [
        {
          id: 'about-main',
          title: 'About Me',
          subtitle: 'Who I am',
          color: '#1a1a2e',
        },
        ...aboutData.stack.map((tech, i) => ({
          id: `tech-${i}`,
          title: tech.title,
          subtitle: tech.subtitle || 'Tech Stack',
          color: `hsl(${230 + i * 8}, 25%, ${12 + i}%)`,
          backgroundImage: tech.image ? `url(${tech.image})` : "",
        })),
      ];
    case 'Projects':
      return projectsData;
    case 'Skills':
      return skillsData;
    case 'Experience':
      return experienceData;
    case 'Contact':
      return [
        { id: 'contact-email', title: 'Email', subtitle: 'Get in touch', color: '#1a1a2e' },
        { id: 'contact-github', title: 'GitHub', subtitle: 'View my code', color: '#162447' },
        { id: 'contact-linkedin', title: 'LinkedIn', subtitle: 'Connect', color: '#1f1f38' },
        { id: 'contact-twitter', title: 'Twitter', subtitle: 'Follow me', color: '#1a1a30' },
      ];
    default:
      return [];
  }
}

export default function Dashboard({ active }) {
  const [activeSection, setActiveSection] = useState('About');
  const [selectedItem, setSelectedItem] = useState(0);

  const items = useMemo(
    () => getSectionItems(activeSection),
    [activeSection]
  );

  const handleSectionChange = useCallback((section) => {
    setActiveSection(section);
    setSelectedItem(0);
  }, []);

  const handleCardSelect = useCallback((index) => {
    setSelectedItem(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setSelectedItem((prev) => Math.min(prev + 1, items.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setSelectedItem((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const currentIdx = SECTIONS.indexOf(activeSection);
        const nextIdx = e.shiftKey
          ? (currentIdx - 1 + SECTIONS.length) % SECTIONS.length
          : (currentIdx + 1) % SECTIONS.length;
        handleSectionChange(SECTIONS[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, items.length, activeSection, handleSectionChange]);

  return (
    <div className={`dashboard ${active ? 'active' : ''}`}>
      {/* Background */}
      <div
        className="dashboard-bg"
        style={{ backgroundImage: `url('/hero-placeholder.svg')` }}
      />
      <div className="dashboard-bg-overlay" />

      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={active ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
      >
        <TopBar
          sections={SECTIONS}
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />
      </motion.div>

      {/* Content */}
      <div className="content-area">
        <motion.div
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="section-label">
            {/* {sectionIcons[activeSection]} */}
             {activeSection}
          </div>
        </motion.div>

        {activeSection === 'Experience' ? (
          <AnimatePresence mode="wait">
            <motion.div
              key="experience-trail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
            >
              <ExperienceTrail items={items} />
            </motion.div>
          </AnimatePresence>
        ) : activeSection === 'Skills' ? (
          <AnimatePresence mode="wait">
            <motion.div
              key="skill-drawer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
            >
              <SkillDrawer items={items} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <CardRow
                  items={items}
                  selectedIndex={selectedItem}
                  onSelect={handleCardSelect}
                />
              </motion.div>
            </AnimatePresence>

            {/* Selected item info */}
            {items[selectedItem] && (
              <motion.div
                className="selected-item-label"
                initial={{ opacity: 0 }}
                animate={active ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {/* <div className="selected-item-icon">
                  {sectionIcons[activeSection]}
                </div> */}
                <span className="selected-item-name">
                  {items[selectedItem].title}
                </span>
                <span className="selected-item-type">{activeSection}</span>
              </motion.div>
            )}

            {/* Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSection}-${selectedItem}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
              >
                <DetailPanel
                  section={activeSection}
                  item={items[selectedItem]}
                  itemIndex={selectedItem}
                />
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}
