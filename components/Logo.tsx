
import React from 'react';

const Logo: React.FC = () => {
  return (
    <svg width="120" height="28" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-current">
        <text fontFamily="Inter, sans-serif" fontWeight="900" fontSize="24" fill="currentColor">
            <tspan x="0" y="22">SEK</tspan>
            <tspan x="50" y="22" fill="url(#gradient)">I</tspan>
            <tspan x="58" y="22">RO</tspan>
        </text>
        <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--tw-color-brand-accent)" />
                <stop offset="100%" stopColor="var(--tw-color-brand-light)" />
            </linearGradient>
        </defs>
    </svg>
  );
};

export default Logo;
