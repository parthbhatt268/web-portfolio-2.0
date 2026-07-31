import React, { useEffect, useRef } from 'react';
import {
  SpaceSun,
  Earth,
  Saturn,
  Jupiter,
  Mars,
  Neptune,
  Uranus,
  Moon,
  BlackHole,
  Spaceship,
  TelescopePerson,
  Star,
  ShootingStar,
  OrbitRing,
} from './PaperShapes';
import './OrigamiWorld.css';

/*
 * Space theme — single dark mode.
 * Planets orbit on scroll. Stars twinkle. Black hole spins.
 * Person with telescope sits on Earth at bottom corner.
 * Spaceship flies across.
 */

const ACTORS = [
  // Orbit rings (background)
  { id: 'orbit-1', Shape: OrbitRing, axis: 'pin', top: 10, base: 20, size: 500, color: '#fff', mode: 'spin', speed: 0.02, dir: 1 },
  { id: 'orbit-2', Shape: OrbitRing, axis: 'pin', top: 25, base: 35, size: 350, color: '#fff', mode: 'spin', speed: 0.03, dir: -1 },

  // Sun (center-ish, large, slow spin)
  { id: 'sun', Shape: SpaceSun, axis: 'pin', top: 12, base: 40, size: 120, color: '#FFB300', mode: 'spin', speed: 0.06, dir: 1 },

  // Planets — orbiting on scroll (fly mode = scroll-driven horizontal movement)
  { id: 'mercury', Shape: Moon, axis: 'x', top: 18, base: 55, size: 28, color: '#A0A0A0', mode: 'fly', speed: 0.9, dir: 1, wrap: 160, bob: 6, slant: -0.06 },
  { id: 'earth', Shape: Earth, axis: 'x', top: 30, base: 10, size: 55, color: '#5DA9E9', mode: 'fly', speed: 0.5, dir: 1, wrap: 150, bob: 10, slant: -0.1 },
  { id: 'mars', Shape: Mars, axis: 'x', top: 22, base: 75, size: 40, color: '#E07750', mode: 'fly', speed: 0.65, dir: -1, wrap: 145, bob: 8, slant: 0.08 },
  { id: 'jupiter', Shape: Jupiter, axis: 'x', top: 40, base: 5, size: 75, color: '#C4956A', mode: 'fly', speed: 0.3, dir: -1, wrap: 155, bob: 12, slant: 0.06 },
  { id: 'saturn', Shape: Saturn, axis: 'x', top: 52, base: 60, size: 100, color: '#DAA520', mode: 'fly', speed: 0.25, dir: 1, wrap: 160, bob: 8, slant: -0.04 },
  { id: 'uranus', Shape: Uranus, axis: 'x', top: 36, base: 85, size: 55, color: '#7EC8E3', mode: 'fly', speed: 0.4, dir: -1, wrap: 140, bob: 10, slant: 0.07 },
  { id: 'neptune', Shape: Neptune, axis: 'x', top: 58, base: 20, size: 45, color: '#4A90D9', mode: 'fly', speed: 0.35, dir: 1, wrap: 150, bob: 6, slant: -0.05 },

  // Moon orbiting near Earth area
  { id: 'moon', Shape: Moon, axis: 'x', top: 28, base: 18, size: 22, color: '#C0C0C0', mode: 'fly', speed: 0.7, dir: 1, wrap: 130, bob: 14, slant: -0.12 },

  // Black hole (large, slow spin, mid-screen)
  { id: 'blackhole', Shape: BlackHole, axis: 'pin', top: 46, base: 72, size: 130, color: '#000', mode: 'spin', speed: 0.08, dir: 1 },

  // Spaceship
  { id: 'ship', Shape: Spaceship, axis: 'x', top: 68, base: 0, size: 65, color: '#C0C0C0', mode: 'fly', speed: 0.7, dir: 1, wrap: 160, bob: 6, slant: -0.08 },

  // Shooting stars
  { id: 'shoot-1', Shape: ShootingStar, axis: 'x', top: 8, base: 80, size: 60, color: '#fff', mode: 'fly', speed: 2.5, dir: -1, wrap: 170, bob: 4, slant: 0.3 },
  { id: 'shoot-2', Shape: ShootingStar, axis: 'x', top: 42, base: 10, size: 45, color: '#fff', mode: 'fly', speed: 2.0, dir: 1, wrap: 160, bob: 3, slant: -0.25 },

  // Person with telescope (bottom-left, pinned)
  { id: 'observer', Shape: TelescopePerson, axis: 'pin', top: 76, base: 4, size: 120, color: '#D4A574', mode: 'sway', speed: 0.08 },

  // Static stars scattered across
  { id: 'star-1', Shape: Star, axis: 'pin', top: 5, base: 15, size: 12, color: '#FFFFFF', mode: 'sway', speed: 0.1 },
  { id: 'star-2', Shape: Star, axis: 'pin', top: 8, base: 45, size: 8, color: '#FFD700', mode: 'sway', speed: 0.15 },
  { id: 'star-3', Shape: Star, axis: 'pin', top: 12, base: 72, size: 10, color: '#87CEEB', mode: 'sway', speed: 0.12 },
  { id: 'star-4', Shape: Star, axis: 'pin', top: 20, base: 30, size: 6, color: '#FFFFFF', mode: 'sway', speed: 0.18 },
  { id: 'star-5', Shape: Star, axis: 'pin', top: 25, base: 88, size: 8, color: '#FFD700', mode: 'sway', speed: 0.1 },
  { id: 'star-6', Shape: Star, axis: 'pin', top: 35, base: 5, size: 10, color: '#FFFFFF', mode: 'sway', speed: 0.14 },
  { id: 'star-7', Shape: Star, axis: 'pin', top: 45, base: 50, size: 7, color: '#87CEEB', mode: 'sway', speed: 0.16 },
  { id: 'star-8', Shape: Star, axis: 'pin', top: 55, base: 92, size: 9, color: '#FFFFFF', mode: 'sway', speed: 0.11 },
  { id: 'star-9', Shape: Star, axis: 'pin', top: 62, base: 35, size: 6, color: '#FFD700', mode: 'sway', speed: 0.13 },
  { id: 'star-10', Shape: Star, axis: 'pin', top: 70, base: 60, size: 8, color: '#FFFFFF', mode: 'sway', speed: 0.09 },
  { id: 'star-11', Shape: Star, axis: 'pin', top: 15, base: 58, size: 5, color: '#FFFFFF', mode: 'sway', speed: 0.2 },
  { id: 'star-12', Shape: Star, axis: 'pin', top: 48, base: 18, size: 7, color: '#87CEEB', mode: 'sway', speed: 0.17 },
  { id: 'star-13', Shape: Star, axis: 'pin', top: 75, base: 80, size: 6, color: '#FFD700', mode: 'sway', speed: 0.08 },
  { id: 'star-14', Shape: Star, axis: 'pin', top: 3, base: 95, size: 9, color: '#FFFFFF', mode: 'sway', speed: 0.12 },
  { id: 'star-15', Shape: Star, axis: 'pin', top: 65, base: 12, size: 5, color: '#FFFFFF', mode: 'sway', speed: 0.19 },
];

export default function OrigamiWorld() {
  const layerRef = useRef(null);
  const actorRefs = useRef({});
  const moversCache = useRef({});

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let raf = null;
    let lastScrollY = window.scrollY;
    let vel = 0;
    let travel = 0;

    const tick = () => {
      const scrollY = window.scrollY;
      const dsy = scrollY - lastScrollY;
      lastScrollY = scrollY;
      vel += (dsy - vel) * 0.18;
      travel += vel;
      const activity = Math.min(1, Math.abs(vel) / 26);

      ACTORS.forEach((actor) => {
        const el = actorRefs.current[actor.id];
        if (!el) return;
        const { axis, base, speed = 1, dir = 1, wrap = 140, bob = 0, slant = 0 } = actor;
        let transform = '';

        if (axis === 'pin') {
          transform = `translate(${base}vw, 0)`;
        } else if (axis === 'y') {
          const raw = travel * 0.06 * speed * dir;
          const p = ((raw % wrap) + wrap) % wrap;
          const wob = Math.sin(travel * 0.02 * speed + base) * bob;
          transform = `translate(calc(${base}vw + ${wob.toFixed(2)}px), ${(-p).toFixed(2)}vh)`;
        } else {
          let x = base + ((travel * 0.06 * speed * dir) % wrap);
          if (x < -25) x += wrap;
          if (x > wrap) x -= wrap;
          const bobv = Math.sin(travel * 0.012 * speed + base) * bob;
          const drift = (x - base) * slant;
          transform = `translate(${x.toFixed(2)}vw, calc(${bobv.toFixed(2)}px + ${drift.toFixed(2)}vh)) rotate(${(slant * 6).toFixed(2)}deg)`;
        }
        el.style.transform = transform;

        const cached = moversCache.current[actor.id];
        if (!cached || cached.node !== el) {
          moversCache.current[actor.id] = {
            node: el,
            list: Array.from(el.querySelectorAll('[data-mover]')),
          };
        }
        moversCache.current[actor.id].list.forEach((mover) => {
          const type = mover.dataset.mover;
          let angle = 0;
          if (type === 'wing') {
            angle = Math.sin(travel * 0.09 * speed) * (4 + activity * 14);
          } else if (type === 'wheel') {
            angle = travel * 0.9 * speed * dir;
          } else if (type === 'spin') {
            angle = travel * 0.4 * speed * dir;
          } else if (type === 'sway') {
            angle = Math.sin(travel * 0.02 * speed + base) * (2 + activity * 9);
          }
          mover.style.transform = `rotate(${angle.toFixed(2)}deg)`;
        });
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => raf && cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="origami-world" ref={layerRef} aria-hidden="true">
      {ACTORS.map((actor) => {
        const { id, Shape, axis, top, size, color, mode } = actor;
        const positional = {
          position: 'absolute',
          left: 0,
          width: size,
          height: size,
          color,
          ...(axis === 'y' ? { bottom: 0 } : { top: `${top}%` }),
        };
        return (
          <div
            key={id}
            className="actor"
            ref={(node) => (actorRefs.current[id] = node)}
            style={positional}
          >
            {mode === 'sway' ? (
              <div data-mover="sway" style={{ transformOrigin: '50% 90%' }}>
                <Shape width="100%" height="100%" />
              </div>
            ) : (
              <Shape width="100%" height="100%" />
            )}
          </div>
        );
      })}
    </div>
  );
}
