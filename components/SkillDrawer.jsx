'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SkillDrawer({ items }) {
  const prefersReducedMotion = useReducedMotion();

  const drawerInitial = prefersReducedMotion
    ? { opacity: 0, y: 20 }
    : { y: -120, z: -260, rotateX: 4 };

  const drawerAnimate = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : {
        y: [0, 70, 98],
        z: [-260, 140, 210],
        rotateX: [0, -6, -12],
      };

  const drawerTransition = prefersReducedMotion
    ? { duration: 0.4, ease: 'easeOut' }
    : {
        duration: 1.25,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.2,
        times: [0, 0.6, 1],
      };

  const frontVariants = prefersReducedMotion
    ? {
        closed: { rotateX: 0 },
        open: { rotateX: -4 },
      }
    : {
        closed: { rotateX: 0 },
        open: {
          rotateX: -18,
          transition: { delay: 0.3, duration: 0.65, ease: 'easeInOut' },
        },
      };

  const skillItems = useMemo(() => {
    const normalized = [];

    for (const item of items || []) {
      if (Array.isArray(item?.skills) && item.skills.length) {
        for (const skill of item.skills) {
          const rawImage = skill?.image || item?.image || null;
          const image =
            typeof rawImage === 'string' && rawImage.startsWith('./')
              ? rawImage.slice(1)
              : rawImage;

          normalized.push({
            id: `${item.id ?? item.title ?? 'group'}-${skill.name}`,
            title: skill.name,
            level:
              typeof skill.level === 'number' ? `${skill.level}%` : skill.level,
            group: item.title,
            image,
          });
        }
      } else {
        const rawImage = item?.image || null;
        const image =
          typeof rawImage === 'string' && rawImage.startsWith('./')
            ? rawImage.slice(1)
            : rawImage;

        normalized.push({
          id: item.id ?? item.title ?? `${normalized.length}`,
          title: item.title,
          level: item.level,
          group: item.subtitle,
          image,
        });
      }
    }

    return normalized;
  }, [items]);

  return (
    <div className="drawer-scene">
      <div className="drawer-assembly">
        
        {/* The Desk Housing - remains stationary */}
        <div className="drawer-housing">
          <div className="drawer-desk-top" />
          <div className="drawer-desk-face" />
          <div className="drawer-cavity" aria-hidden="true" />
          <div className="drawer-cavity-edge" aria-hidden="true" />
        </div>

        {/* The sliding desk drawer tray */}
        <motion.div
          className="drawer-tray"
          initial={drawerInitial}
          animate={drawerAnimate}
          transition={drawerTransition}
        >
          {/* Front face of the drawer */}
          <motion.div
            className="drawer-front"
            variants={frontVariants}
            initial="closed"
            animate="open"
          >
            <div className="drawer-handle" />
            <div className="drawer-title">SKILLS</div>
          </motion.div>

          <div className="drawer-inner">
            <div className="drawer-velvet" />
            
            <div className="pokeball-grid">
              {skillItems.map((item, i) => {
                const badgeRollDelay = 0.7 + i * 0.05;
                const badgeRollAnimation = prefersReducedMotion
                  ? undefined
                  : {
                      rotateX: [0, -40, 0],
                      rotateY: [0, 32, 0],
                      y: [0, -18, 0],
                    };

                const badgeRollTransition = prefersReducedMotion
                  ? undefined
                  : {
                      delay: badgeRollDelay,
                      duration: 1.2,
                      ease: [0.22, 1, 0.36, 1],
                    };

                return (
                  <motion.div
                    key={item.id + i}
                    className="pokeball-slot"
                    initial="hidden"
                    animate="show"
                    custom={i}
                    variants={{
                      hidden: () =>
                        prefersReducedMotion
                          ? { opacity: 0, scale: 0.98, y: 10 }
                          : {
                              opacity: 0,
                              scale: 0.7,
                              y: -40,
                              z: -240,
                              rotateX: 70,
                              rotateZ: -160,
                            },
                      show: (index) =>
                        prefersReducedMotion
                          ? {
                              opacity: 1,
                              scale: 1,
                              y: 0,
                              transition: { delay: 0.35 + index * 0.03, duration: 0.3 },
                            }
                          : {
                              opacity: 1,
                              scale: 1,
                              y: [35, -10, 0, 3],
                              z: [-240, 90, 55, 45],
                              rotateX: [70, 12, 2, 0],
                              rotateZ: [-160, 700 + (index % 2 ? 40 : -40), 720, 720],
                              transition: {
                                delay: 0.65 + index * 0.05,
                                duration: 1.1,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                    }}
                  >
                    <motion.div
                      className="pokeball-badge-wrapper"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              rotateZ: [0, -8, 8, -4, 4, 0],
                              rotateX: [0, 5, 0],
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              delay: 1.9 + i * 0.055,
                              duration: 0.55,
                            }
                      }
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div
                        className="pokeball-badge"
                        data-has-logo={Boolean(item.image)}
                        animate={badgeRollAnimation}
                        transition={badgeRollTransition}
                      >
                        {!item.image && (
                          <>
                            <div className="pokeball-surface" />
                            <div className="pokeball-center" />
                          </>
                        )}
                        {item.image && (
                          <div className="pokeball-logo-shell">
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={46}
                              height={46}
                              className="pokeball-logo"
                              priority={i < 3}
                            />
                          </div>
                        )}
                      </motion.div>
                    </motion.div>

                    <div className="">
                      <div className="pokeball-title">{item.title}</div>
                      <div className="pokeball-meta-row">
                        {item.group ? (
                          <span className="pokeball-group-tag">{item.group}</span>
                        ) : null}
                        {/* {item.level ? (
                          <span className="pokeball-level-tag">{item.level}</span>
                        ) : null} */}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
