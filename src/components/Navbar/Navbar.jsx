import React, { useEffect, useState } from 'react';
import data from '../../data.json';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

/* Rocky — the Eridian from Project Hail Mary, doing his iconic wave */
function Rocky({ className }) {
  return (
    <svg viewBox="0 0 36 40" className={className} width="28" height="32">
      {/* Body — rocky/metallic carapace */}
      <ellipse cx="18" cy="28" rx="10" ry="10" fill="#8B7355" />
      <ellipse cx="18" cy="27" rx="8" ry="8" fill="#A0896A" />
      <ellipse cx="18" cy="26" rx="5" ry="5" fill="#B89E7A" opacity="0.6" />
      {/* Legs (5 of them, splayed) */}
      <line x1="10" y1="32" x2="4" y2="38" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
      <line x1="13" y1="34" x2="9" y2="40" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="35" x2="18" y2="40" stroke="#8B7355" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="23" y1="34" x2="27" y2="40" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
      <line x1="26" y1="32" x2="32" y2="38" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
      {/* Waving arm */}
      <g className="rocky-wave" style={{ transformOrigin: '26px 22px' }}>
        <line x1="26" y1="22" x2="32" y2="10" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round" />
        {/* "Hand" claw */}
        <circle cx="32" cy="9" r="2" fill="#A0896A" />
      </g>
      {/* Left arm (resting) */}
      <line x1="10" y1="22" x2="4" y2="16" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
      <circle cx="4" cy="15" r="1.5" fill="#A0896A" />
      {/* Eye cluster */}
      <circle cx="15" cy="22" r="2" fill="#FFD700" opacity="0.9" />
      <circle cx="20" cy="21" r="1.8" fill="#FFD700" opacity="0.8" />
      <circle cx="17" cy="19" r="1.5" fill="#FFD700" opacity="0.7" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [isOpen]);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a href="#home" className="nav__brand" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <span>🚀</span>
          <span>{data.about.name}</span>
        </a>

        <nav className="nav__links">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <Rocky className="nav__rocky" />
          <button className="nav__toggle" onClick={() => setIsOpen((o) => !o)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`nav__mobile ${isOpen ? 'is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
