import React from 'react';
import { motion } from 'framer-motion';

const cellShapes = {
  enterocyte: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Columnar epithelial cell with microvilli */}
      <rect x="20" y="30" width="60" height="80" rx="5" fill={color} stroke="#1e3a5f" strokeWidth="2"/>
      {/* Microvilli (brush border) */}
      {[25, 35, 45, 55, 65, 75].map((x, i) => (
        <rect key={i} x={x} y="15" width="4" height="18" rx="2" fill={color} stroke="#1e3a5f" strokeWidth="1"/>
      ))}
      {/* Nucleus */}
      <ellipse cx="50" cy="85" rx="15" ry="12" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  ),
  
  goblet: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Goblet/wine glass shape */}
      <path 
        d="M30 110 L35 70 Q35 40 50 30 Q65 40 65 70 L70 110 Z" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
      />
      {/* Mucin granules */}
      <circle cx="45" cy="50" r="6" fill="#a8d5e5" opacity="0.7"/>
      <circle cx="55" cy="55" r="5" fill="#a8d5e5" opacity="0.7"/>
      <circle cx="50" cy="42" r="4" fill="#a8d5e5" opacity="0.7"/>
      <circle cx="48" cy="62" r="5" fill="#a8d5e5" opacity="0.7"/>
      {/* Nucleus at base */}
      <ellipse cx="50" cy="95" rx="10" ry="8" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  ),
  
  paneth: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Pyramidal shape at crypt base */}
      <path 
        d="M50 20 L80 110 L20 110 Z" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
        rx="5"
      />
      {/* Large secretory granules */}
      <circle cx="45" cy="70" r="8" fill="#ff6b6b" opacity="0.7"/>
      <circle cx="58" cy="75" r="7" fill="#ff6b6b" opacity="0.7"/>
      <circle cx="50" cy="55" r="6" fill="#ff6b6b" opacity="0.7"/>
      <circle cx="52" cy="85" r="6" fill="#ff6b6b" opacity="0.6"/>
      {/* Nucleus */}
      <ellipse cx="50" cy="98" rx="12" ry="8" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  ),
  
  mCell: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Flat/dome shaped with pocket */}
      <path 
        d="M15 40 Q15 25 50 20 Q85 25 85 40 L85 90 Q85 110 50 115 Q15 110 15 90 Z" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
      />
      {/* Microfolds (reduced microvilli) */}
      <path d="M25 25 Q30 18 35 25" stroke="#1e3a5f" strokeWidth="2" fill="none"/>
      <path d="M45 20 Q50 13 55 20" stroke="#1e3a5f" strokeWidth="2" fill="none"/>
      <path d="M65 25 Q70 18 75 25" stroke="#1e3a5f" strokeWidth="2" fill="none"/>
      {/* Basolateral pocket with immune cells */}
      <ellipse cx="50" cy="85" rx="25" ry="15" fill="#e8f4f8" stroke="#1e3a5f" strokeWidth="1"/>
      <circle cx="42" cy="85" r="6" fill="#9b59b6" opacity="0.6"/>
      <circle cx="58" cy="85" r="6" fill="#9b59b6" opacity="0.6"/>
      {/* Nucleus */}
      <ellipse cx="50" cy="55" rx="12" ry="10" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  ),
  
  enteroendocrine: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Triangular/flask shaped */}
      <path 
        d="M35 20 L30 110 L70 110 L65 20 Q50 15 35 20" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
      />
      {/* Small dense granules at base */}
      {[35, 45, 55, 65].map((x, i) => (
        <circle key={i} cx={x} cy={95} r="4" fill="#f39c12" opacity="0.8"/>
      ))}
      {[40, 50, 60].map((x, i) => (
        <circle key={i} cx={x} cy={85} r="3" fill="#f39c12" opacity="0.7"/>
      ))}
      {/* Nucleus */}
      <ellipse cx="50" cy="50" rx="12" ry="10" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  ),
  
  stem: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Small, undifferentiated, wedge-shaped */}
      <path 
        d="M35 30 L25 110 L75 110 L65 30 Q50 25 35 30" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
      />
      {/* Large nucleus (high nuclear-cytoplasmic ratio) */}
      <ellipse cx="50" cy="70" rx="18" ry="22" fill="#2d4a6f" opacity="0.7"/>
      {/* Nucleolus */}
      <circle cx="50" cy="70" r="6" fill="#1a2f4a"/>
    </svg>
  ),
  
  tuft: (color) => (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      {/* Flask shape with prominent tuft */}
      <path 
        d="M30 45 L25 110 L75 110 L70 45 Q50 35 30 45" 
        fill={color} 
        stroke="#1e3a5f" 
        strokeWidth="2"
      />
      {/* Distinctive apical tuft */}
      {[35, 42, 50, 58, 65].map((x, i) => (
        <path 
          key={i} 
          d={`M${x} 45 Q${x + (i % 2 ? 3 : -3)} 20 ${x} 10`} 
          stroke="#1e3a5f" 
          strokeWidth="3" 
          fill="none"
          strokeLinecap="round"
        />
      ))}
      {/* Nucleus */}
      <ellipse cx="50" cy="80" rx="14" ry="12" fill="#2d4a6f" opacity="0.6"/>
    </svg>
  )
};

export default function CellShape({ type, color = "#7eb8c9", className = "", animate = true }) {
  const ShapeComponent = cellShapes[type];
  
  if (!ShapeComponent) return null;
  
  return (
    <motion.div 
      className={`${className}`}
      initial={animate ? { scale: 0.8, opacity: 0 } : false}
      animate={animate ? { scale: 1, opacity: 1 } : false}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {ShapeComponent(color)}
    </motion.div>
  );
}