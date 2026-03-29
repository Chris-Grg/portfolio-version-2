'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ExperienceTrail({ items }) {
  // Dynamically calculate positions for items
  // Summit (Index 0) gets top priority 
  const points = useMemo(() => {
    if (!items || items.length === 0) return [];
    
    return items.map((item, index) => {
      const isSummit = index === 0;
      // Summit at 50% left. Rest toggle between 30% and 70% to create zig-zag
      const left = isSummit ? 50 : (index % 2 === 1 ? 30 : 70);
      
      // Calculate vertical position (top)
      // Summit is at 15%. Rest are evenly spaced below it.
      const top = isSummit 
        ? 15 
        : 15 + (index * (75 / (items.length - 1 || 1)));
        
      return { ...item, left, top, isSummit, index };
    });
  }, [items]);

  const linePointsStr = points.map(p => `${p.left},${p.top}`).join(' ');

  return (
    <div className="experience-trail-wrapper">
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="trail-svg">
        <defs>
          <linearGradient id="mountain-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0, 112, 210, 0.15)" />
            <stop offset="100%" stopColor="rgba(0, 112, 210, 0)" />
          </linearGradient>
        </defs>
        
        {/* Mountain Silhouette */}
        {/* We use the summit point dynamically if it exists */}
        {points.length > 0 && (
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            d={`M -20 100 L 50 ${points[0].top} L 120 100 Z`} 
            fill="url(#mountain-grad)" 
          />
        )}
        
        {/* Trail dashed line */}
        <motion.polyline 
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          points={linePointsStr} 
          stroke="rgba(0, 112, 210, 0.6)" 
          strokeWidth="0.3" 
          vectorEffect="non-scaling-stroke" 
          fill="none" 
          strokeDasharray="1,1" 
        />
      </svg>

      <div className="trail-nodes-container">
        {points.map((pt, i) => (
          <motion.div 
            key={pt.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + (i * 0.2), duration: 0.4 }}
            className={`trail-node ${pt.isSummit ? 'trail-node-summit' : ''}`}
            style={{ left: `${pt.left}%`, top: `${pt.top}%` }}
          >
            {/* Interactive Marker */}
            {pt.isSummit ? (
              <div className="trail-icon-summit" title="Current Goal">🚩</div>
            ) : (
              <div className="trail-icon-dot" />
            )}

            {/* Default Label (hidden on hover) */}
            <div className={`trail-label ${pt.left < 50 ? 'right' : 'left'}`}>
              <div className="trail-label-title">{pt.title}</div>
              <div className="trail-label-period">{pt.period}</div>
            </div>

            {/* Expanded details (shown on hover) */}
            <div className={`trail-hover-card ${pt.left < 50 ? 'right' : 'left'}`}>
              <div className="trail-card-subtitle">{pt.subtitle}</div>
              <div className="trail-card-desc">{pt.description}</div>
              {pt.tags && (
                <div className="trail-card-tags">
                  {pt.tags.map(tag => (
                    <span key={tag} className="trail-card-tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
