'use client';

import { useRef, useEffect } from 'react';

export default function CardRow({ items, selectedIndex, onSelect }) {
  const rowRef = useRef(null);

  // Scroll selected card into view
  useEffect(() => {
    if (!rowRef.current) return;
    const cards = rowRef.current.children;
    if (cards[selectedIndex]) {
      cards[selectedIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [selectedIndex]);
  const consolelogger=(msg)=>{
    console.log(msg)
  }
  return (
    <div className="card-row" ref={rowRef}>
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`card ${index === selectedIndex ? 'selected' : ''}`}
          onClick={() => onSelect(index)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSelect(index);
          }}
        >
          <div
            className="card-thumb"
            style={{
              // backgroundColor: item.color || '#1a1a2e',
              backgroundColor: item.color || '#ffff',

              ...(item.image ? {
                backgroundImage: `url('${item.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              } : {})
              
            }}
          />
          {consolelogger(item.image)}
          <span className="card-title">{item.title}</span>
          {item.subtitle && <span className="card-meta">{item.subtitle}</span>}
        </div>
      ))}
    </div>
  );
}
