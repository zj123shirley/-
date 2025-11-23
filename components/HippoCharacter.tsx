import React from 'react';

interface HippoProps {
  size?: number;
  className?: string;
  mood?: string; // Added to satisfy usage in Passport.tsx
}

export const HippoCharacter: React.FC<HippoProps> = ({ size = 100, className = '', mood }) => {
  // Mood can be used to alter expression in future, currently defaults to happy
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-lg`}
    >
      {/* --- Body (Blue Fur) --- */}
      <g transform="translate(0, 10)">
        {/* Arm waving */}
        <path d="M150 90 Q 180 60 190 80 Q 200 100 170 120" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        
        {/* Main Body Blob */}
        <ellipse cx="100" cy="140" rx="70" ry="55" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        
        {/* Belly */}
        <ellipse cx="100" cy="145" rx="45" ry="35" fill="#7DD3FC" opacity="0.6" />
        
        {/* Left Arm */}
        <path d="M40 120 Q 20 140 35 160" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
        
        {/* Legs */}
        <path d="M60 180 L 60 195 A 10 10 0 0 0 80 195 L 80 180" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        <path d="M120 180 L 120 195 A 10 10 0 0 0 140 195 L 140 180" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
      </g>

      {/* --- Head --- */}
      <g transform="translate(0, 10)">
        {/* Ears */}
        <circle cx="60" cy="60" r="12" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        <circle cx="60" cy="60" r="6" fill="#FDA4AF" />
        
        <circle cx="140" cy="60" r="12" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        <circle cx="140" cy="60" r="6" fill="#FDA4AF" />

        {/* Head Shape */}
        <rect x="50" y="50" width="100" height="80" rx="40" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="3" />
        
        {/* Snout Area */}
        <rect x="55" y="85" width="90" height="45" rx="22" fill="#7DD3FC" stroke="#0EA5E9" strokeWidth="2" />
        
        {/* Nostrils */}
        <path d="M85 95 Q 85 90 90 95" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
        <path d="M115 95 Q 115 90 110 95" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />

        {/* Happy Eyes */}
        <path d="M70 70 Q 75 65 80 70" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M120 70 Q 125 65 130 70" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />
        
        {/* Blush */}
        <circle cx="65" cy="80" r="8" fill="#FDA4AF" opacity="0.6" />
        <circle cx="135" cy="80" r="8" fill="#FDA4AF" opacity="0.6" />

        {/* Mouth (Open happy) */}
        <path d="M80 110 Q 100 125 120 110" fill="#BE123C" stroke="#BE123C" strokeWidth="2" />
        <path d="M85 110 Q 100 118 115 110" fill="#FDA4AF" />
      </g>

      {/* --- Vintage Camera --- */}
      <g transform="translate(0, 10)">
        {/* Strap */}
        <path d="M60 130 L 75 150" stroke="#78350F" strokeWidth="4" />
        <path d="M140 130 L 125 150" stroke="#78350F" strokeWidth="4" />
        
        {/* Camera Body */}
        <rect x="75" y="145" width="50" height="35" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
        <rect x="75" y="155" width="50" height="15" fill="#FCA5A5" opacity="0.3" />
        
        {/* Lens */}
        <circle cx="100" cy="162" r="12" fill="#E0F2FE" stroke="#cbd5e1" strokeWidth="3" />
        <circle cx="100" cy="162" r="8" fill="#38BDF8" opacity="0.8" />
        <circle cx="103" cy="159" r="3" fill="white" />
        
        {/* Shutter Button */}
        <rect x="110" y="140" width="8" height="6" fill="#cbd5e1" />
      </g>

      {/* --- Straw Hat --- */}
      <g transform="translate(0, -10)">
        {/* Brim */}
        <ellipse cx="100" cy="65" rx="70" ry="15" fill="#FCD34D" stroke="#D97706" strokeWidth="3" />
        {/* Dome */}
        <path d="M65 60 Q 65 20 100 20 Q 135 20 135 60" fill="#FCD34D" stroke="#D97706" strokeWidth="3" />
        {/* Red Band */}
        <path d="M66 55 Q 100 65 134 55 L 135 60 Q 100 70 65 60 Z" fill="#EF4444" />
      </g>
    </svg>
  );
};