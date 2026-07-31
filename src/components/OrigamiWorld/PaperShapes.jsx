import React from 'react';

/*
 * Space-themed cartoon illustration SVGs.
 * Rich, colorful planets with proper gradients and detail.
 * Animated via data-mover by the motion engine in OrigamiWorld.jsx.
 */

/* ═══════════════ CELESTIAL BODIES ═══════════════ */

export function SpaceSun(props) {
  return (
    <svg viewBox="0 0 140 140" {...props}>
      <defs>
        <radialGradient id="sunG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9C4" />
          <stop offset="30%" stopColor="#FFE082" />
          <stop offset="70%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FF8F00" />
        </radialGradient>
      </defs>
      {/* Corona glow */}
      <circle cx="70" cy="70" r="65" fill="none" stroke="rgba(255,183,0,0.08)" strokeWidth="12" />
      <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,183,0,0.12)" strokeWidth="6" />
      {/* Solar flares */}
      <ellipse cx="70" cy="10" rx="4" ry="10" fill="rgba(255,200,0,0.3)" />
      <ellipse cx="120" cy="40" rx="10" ry="4" fill="rgba(255,160,0,0.25)" />
      <ellipse cx="70" cy="130" rx="5" ry="8" fill="rgba(255,200,0,0.2)" />
      {/* Sun body */}
      <circle cx="70" cy="70" r="42" fill="url(#sunG)" />
      {/* Sunspots */}
      <circle cx="58" cy="60" r="5" fill="rgba(200,100,0,0.3)" />
      <circle cx="78" cy="72" r="3" fill="rgba(200,100,0,0.2)" />
      {/* Highlight */}
      <circle cx="58" cy="56" r="10" fill="rgba(255,255,255,0.15)" />
    </svg>
  );
}

export function Earth(props) {
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <defs>
        <radialGradient id="earthG" cx="40%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#5DA9E9" />
          <stop offset="100%" stopColor="#1A5276" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="40" fill="url(#earthG)" />
      {/* Continents */}
      <path d="M32,30 Q38,26 44,28 Q48,32 46,38 Q42,42 36,40 Q30,36 32,30 Z" fill="#2E8B57" opacity="0.8" />
      <path d="M52,35 Q58,30 66,34 Q70,40 68,48 Q62,52 56,48 Q50,42 52,35 Z" fill="#228B22" opacity="0.7" />
      <path d="M38,54 Q44,50 52,54 Q56,60 52,66 Q46,68 40,64 Q36,58 38,54 Z" fill="#2E8B57" opacity="0.75" />
      <path d="M60,56 Q66,52 72,56 Q74,62 70,66 Q64,68 60,64 Z" fill="#228B22" opacity="0.65" />
      {/* Clouds */}
      <ellipse cx="42" cy="36" rx="10" ry="3" fill="rgba(255,255,255,0.35)" />
      <ellipse cx="62" cy="52" rx="8" ry="2.5" fill="rgba(255,255,255,0.3)" />
      {/* Atmosphere glow */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(100,180,255,0.2)" strokeWidth="3" />
      {/* Highlight */}
      <circle cx="40" cy="38" r="8" fill="rgba(255,255,255,0.12)" />
    </svg>
  );
}

export function Saturn(props) {
  return (
    <svg viewBox="0 0 160 100" {...props}>
      <defs>
        <radialGradient id="saturnG" cx="45%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#F5DEB3" />
          <stop offset="50%" stopColor="#DAA520" />
          <stop offset="100%" stopColor="#B8860B" />
        </radialGradient>
      </defs>
      {/* Ring (behind planet) */}
      <ellipse cx="80" cy="50" rx="70" ry="14" fill="none" stroke="rgba(210,180,140,0.4)" strokeWidth="6" />
      <ellipse cx="80" cy="50" rx="62" ry="11" fill="none" stroke="rgba(210,180,140,0.25)" strokeWidth="4" />
      {/* Planet body */}
      <circle cx="80" cy="50" r="30" fill="url(#saturnG)" />
      {/* Bands */}
      <ellipse cx="80" cy="42" rx="28" ry="4" fill="rgba(180,140,80,0.3)" />
      <ellipse cx="80" cy="54" rx="28" ry="3" fill="rgba(160,120,60,0.25)" />
      {/* Ring (in front) */}
      <path d="M10,50 Q40,64 80,64 Q120,64 150,50" fill="none" stroke="rgba(210,180,140,0.5)" strokeWidth="5" />
      <path d="M18,50 Q45,60 80,60 Q115,60 142,50" fill="none" stroke="rgba(210,180,140,0.3)" strokeWidth="3" />
      {/* Moon */}
      <circle cx="140" cy="30" r="5" fill="#C0C0C0" />
      <circle cx="138" cy="29" r="1.5" fill="rgba(255,255,255,0.2)" />
      {/* Highlight */}
      <circle cx="70" cy="42" r="8" fill="rgba(255,255,255,0.1)" />
    </svg>
  );
}

export function Jupiter(props) {
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <defs>
        <radialGradient id="jupiterG" cx="42%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#E8C98A" />
          <stop offset="50%" stopColor="#C4956A" />
          <stop offset="100%" stopColor="#8B6914" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill="url(#jupiterG)" />
      {/* Bands */}
      <ellipse cx="50" cy="32" rx="40" ry="5" fill="rgba(180,120,60,0.35)" />
      <ellipse cx="50" cy="44" rx="40" ry="4" fill="rgba(200,150,80,0.3)" />
      <ellipse cx="50" cy="58" rx="40" ry="5" fill="rgba(160,100,50,0.3)" />
      <ellipse cx="50" cy="70" rx="38" ry="4" fill="rgba(180,120,60,0.25)" />
      {/* Great Red Spot */}
      <ellipse cx="62" cy="52" rx="8" ry="5" fill="rgba(180,60,30,0.5)" />
      <ellipse cx="62" cy="51" rx="5" ry="3" fill="rgba(200,80,40,0.4)" />
      {/* Highlight */}
      <circle cx="40" cy="38" r="10" fill="rgba(255,255,255,0.1)" />
    </svg>
  );
}

export function Mars(props) {
  return (
    <svg viewBox="0 0 80 80" {...props}>
      <defs>
        <radialGradient id="marsG" cx="40%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#E07750" />
          <stop offset="100%" stopColor="#8B3A1A" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="32" fill="url(#marsG)" />
      {/* Surface features */}
      <circle cx="34" cy="35" r="6" fill="rgba(0,0,0,0.1)" />
      <circle cx="48" cy="42" r="4" fill="rgba(0,0,0,0.08)" />
      {/* Ice cap */}
      <ellipse cx="40" cy="12" rx="14" ry="5" fill="rgba(255,255,255,0.2)" />
      {/* Highlight */}
      <circle cx="34" cy="32" r="6" fill="rgba(255,255,255,0.1)" />
    </svg>
  );
}

export function Neptune(props) {
  return (
    <svg viewBox="0 0 80 80" {...props}>
      <defs>
        <radialGradient id="neptuneG" cx="40%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#4A90D9" />
          <stop offset="100%" stopColor="#1A3A6A" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="32" fill="url(#neptuneG)" />
      {/* Bands */}
      <ellipse cx="40" cy="34" rx="30" ry="3" fill="rgba(100,160,220,0.3)" />
      <ellipse cx="40" cy="48" rx="30" ry="3" fill="rgba(80,140,200,0.25)" />
      {/* Storm */}
      <ellipse cx="48" cy="40" rx="5" ry="3" fill="rgba(100,180,240,0.4)" />
      {/* Highlight */}
      <circle cx="34" cy="32" r="6" fill="rgba(255,255,255,0.1)" />
    </svg>
  );
}

export function Uranus(props) {
  return (
    <svg viewBox="0 0 120 80" {...props}>
      <defs>
        <radialGradient id="uranusG" cx="42%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#7EC8E3" />
          <stop offset="100%" stopColor="#3A7CA5" />
        </radialGradient>
      </defs>
      {/* Vertical ring (Uranus is tilted) */}
      <ellipse cx="60" cy="40" rx="8" ry="38" fill="none" stroke="rgba(160,220,240,0.3)" strokeWidth="3" />
      <ellipse cx="60" cy="40" rx="5" ry="34" fill="none" stroke="rgba(160,220,240,0.2)" strokeWidth="2" />
      {/* Planet */}
      <circle cx="60" cy="40" r="26" fill="url(#uranusG)" />
      {/* Subtle bands */}
      <ellipse cx="60" cy="36" rx="24" ry="2" fill="rgba(140,210,230,0.2)" />
      {/* Highlight */}
      <circle cx="54" cy="34" r="6" fill="rgba(255,255,255,0.12)" />
    </svg>
  );
}

export function Moon(props) {
  return (
    <svg viewBox="0 0 60 60" {...props}>
      <defs>
        <radialGradient id="moonG2" cx="40%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#E8E4D8" />
          <stop offset="100%" stopColor="#A0A0A0" />
        </radialGradient>
      </defs>
      <circle cx="30" cy="30" r="22" fill="url(#moonG2)" />
      {/* Craters */}
      <circle cx="24" cy="26" r="4" fill="rgba(0,0,0,0.1)" />
      <circle cx="34" cy="32" r="3" fill="rgba(0,0,0,0.08)" />
      <circle cx="28" cy="38" r="2" fill="rgba(0,0,0,0.07)" />
      <circle cx="38" cy="24" r="2.5" fill="rgba(0,0,0,0.06)" />
      {/* Highlight */}
      <circle cx="24" cy="24" r="5" fill="rgba(255,255,255,0.12)" />
    </svg>
  );
}

/* ═══════════════ BLACK HOLE ═══════════════ */

export function BlackHole(props) {
  return (
    <svg viewBox="0 0 160 160" {...props}>
      <defs>
        <radialGradient id="bhG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" />
          <stop offset="40%" stopColor="#050510" />
          <stop offset="60%" stopColor="#0a0a20" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {/* Accretion disk */}
      <g data-mover="spin" style={{ transformOrigin: '80px 80px' }}>
        <ellipse cx="80" cy="80" rx="72" ry="18" fill="none" stroke="rgba(255,140,0,0.35)" strokeWidth="4" />
        <ellipse cx="80" cy="80" rx="65" ry="15" fill="none" stroke="rgba(255,180,50,0.25)" strokeWidth="3" />
        <ellipse cx="80" cy="80" rx="58" ry="12" fill="none" stroke="rgba(255,200,80,0.2)" strokeWidth="2" />
        <ellipse cx="80" cy="80" rx="50" ry="9" fill="none" stroke="rgba(255,220,100,0.15)" strokeWidth="2" />
        {/* Bright spots on disk */}
        <circle cx="148" cy="78" r="3" fill="rgba(255,200,100,0.5)" />
        <circle cx="12" cy="82" r="2.5" fill="rgba(255,180,80,0.4)" />
        <circle cx="80" cy="62" r="2" fill="rgba(255,220,120,0.35)" />
      </g>
      {/* Event horizon */}
      <circle cx="80" cy="80" r="22" fill="url(#bhG)" />
      <circle cx="80" cy="80" r="16" fill="#000000" />
      {/* Photon ring */}
      <circle cx="80" cy="80" r="24" fill="none" stroke="rgba(255,160,40,0.5)" strokeWidth="1.5" />
      {/* Gravitational lensing arcs */}
      <path d="M56,70 Q60,58 74,56" fill="none" stroke="rgba(200,180,255,0.15)" strokeWidth="1" />
      <path d="M104,90 Q100,102 86,104" fill="none" stroke="rgba(200,180,255,0.12)" strokeWidth="1" />
    </svg>
  );
}

/* ═══════════════ SPACESHIP & PERSON ═══════════════ */

export function Spaceship(props) {
  return (
    <svg viewBox="0 0 80 50" {...props}>
      {/* Thruster flame */}
      <path d="M8,25 Q2,20 0,25 Q2,30 8,25 Z" fill="#FF6D00" opacity="0.7" />
      <path d="M10,25 Q6,22 4,25 Q6,28 10,25 Z" fill="#FFD600" opacity="0.6" />
      {/* Main body */}
      <path d="M12,18 Q20,10 50,12 Q72,14 76,25 Q72,36 50,38 Q20,40 12,32 Z" fill="#C0C0C0" />
      <path d="M12,18 Q20,10 50,12 Q72,14 76,25 L50,25 Q20,25 12,25 Z" fill="#D8D8D8" />
      {/* Cockpit window */}
      <ellipse cx="62" cy="25" rx="8" ry="6" fill="#4A90D9" />
      <ellipse cx="60" cy="23" rx="4" ry="3" fill="rgba(255,255,255,0.25)" />
      {/* Wing */}
      <path d="M30,12 L26,4 L40,12 Z" fill="#808080" />
      <path d="M30,38 L26,46 L40,38 Z" fill="#808080" />
      {/* Detail lines */}
      <line x1="20" y1="16" x2="20" y2="34" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
      <line x1="45" y1="14" x2="45" y2="36" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
      {/* Antenna */}
      <line x1="68" y1="14" x2="74" y2="6" stroke="#808080" strokeWidth="1" />
      <circle cx="74" cy="5" r="1.5" fill="#FF4444" />
    </svg>
  );
}

export function TelescopePerson(props) {
  return (
    <svg viewBox="0 0 80 110" {...props}>
      {/* Ground (small Earth surface arc) */}
      <path d="M0,100 Q40,92 80,100 L80,110 L0,110 Z" fill="#2E8B57" opacity="0.6" />
      <path d="M0,102 Q40,96 80,102 L80,110 L0,110 Z" fill="#1A5276" opacity="0.4" />
      {/* Person — legs */}
      <rect x="32" y="76" width="5" height="22" rx="2" fill="#2C3E50" />
      <rect x="42" y="76" width="5" height="22" rx="2" fill="#1A252F" />
      {/* Shoes */}
      <ellipse cx="34" cy="98" rx="5" ry="3" fill="#1A1A1A" />
      <ellipse cx="45" cy="98" rx="5" ry="3" fill="#111111" />
      {/* Body */}
      <path d="M28,48 Q28,42 40,40 Q52,42 52,48 L54,78 Q40,82 26,78 Z" fill="#34495E" />
      <path d="M32,50 Q32,46 40,44 Q48,46 48,50 L50,74 Q40,78 30,74 Z" fill="#415B76" />
      {/* Arms */}
      <path d="M52,50 Q58,46 64,40 Q66,42 60,48 Q54,54 52,54 Z" fill="#34495E" />
      <path d="M28,50 Q22,54 18,60 Q20,62 24,58 Q28,54 28,52 Z" fill="#34495E" />
      {/* Hands */}
      <circle cx="64" cy="39" r="3" fill="#D4A574" />
      <circle cx="18" cy="62" r="3" fill="#C49464" />
      {/* Head */}
      <circle cx="40" cy="34" r="10" fill="#D4A574" />
      {/* Hair */}
      <path d="M30,32 Q30,24 40,22 Q50,24 50,32 Z" fill="#2C2C2C" />
      {/* Face */}
      <circle cx="37" cy="34" r="1.5" fill="#2C2C2C" />
      <circle cx="43" cy="34" r="1.5" fill="#2C2C2C" />
      <path d="M37,38 Q40,40 43,38" fill="none" stroke="#2C2C2C" strokeWidth="0.7" />
      {/* Telescope */}
      <rect x="60" y="24" width="18" height="5" rx="2" fill="#4A4A4A" transform="rotate(-30 60 26)" />
      <circle cx="75" cy="18" r="4" fill="#5A5A5A" />
      <circle cx="75" cy="18" r="2.5" fill="#3A3A6A" />
      <circle cx="74" cy="17" r="1" fill="rgba(255,255,255,0.2)" />
      {/* Tripod */}
      <line x1="62" y1="32" x2="56" y2="78" stroke="#4A4A4A" strokeWidth="1.5" />
      <line x1="62" y1="32" x2="68" y2="78" stroke="#4A4A4A" strokeWidth="1.5" />
      <line x1="62" y1="32" x2="62" y2="78" stroke="#4A4A4A" strokeWidth="1" />
    </svg>
  );
}

/* ═══════════════ STARS ═══════════════ */

export function Star(props) {
  return (
    <svg viewBox="0 0 20 20" {...props}>
      <circle cx="10" cy="10" r="2" fill="currentColor" />
      <circle cx="10" cy="10" r="4" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

export function ShootingStar(props) {
  return (
    <svg viewBox="0 0 100 20" {...props}>
      <defs>
        <linearGradient id="shootG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="70%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <line x1="0" y1="10" x2="90" y2="10" stroke="url(#shootG)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="92" cy="10" r="2.5" fill="#FFFFFF" />
      <circle cx="92" cy="10" r="4" fill="rgba(255,255,255,0.2)" />
    </svg>
  );
}

/* ═══════════════ ORBIT RING ═══════════════ */

export function OrbitRing(props) {
  return (
    <svg viewBox="0 0 200 200" {...props}>
      <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(140,130,200,0.08)" strokeWidth="0.5" strokeDasharray="4 8" />
    </svg>
  );
}
