/**
 * PURPOSE: Institutional branding component representing Eumelos.AI.
 * ALGORITHMS: Vector-based Lucide icon integration; Themed color mapping.
 * PROS: Consistent branding across all modules; Lightweight and scalable.
 */
import React from 'react';
import './Logo.css';

const Logo = ({ size = 40, animated = true }) => {
  return (
    <div className={`logo-container ${animated ? 'animated' : ''}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer Ring */}
        <circle 
          cx="50" cy="50" r="45" 
          stroke="url(#logo-gradient)" 
          strokeWidth="2" 
          strokeDasharray="200 100"
          className="outer-ring"
        />
        
        {/* Inner Branding Sphere */}
        <circle 
          cx="50" cy="50" r="25" 
          fill="url(#logo-gradient)" 
          filter="url(#glow)"
          className="inner-sphere"
        />
        
        {/* Harmonic Waves (Eumelos theme) */}
        <path 
          d="M35 50 Q42.5 40 50 50 T65 50" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round"
          className="wave-path"
        />
      </svg>
    </div>
  );
};

export default Logo;
