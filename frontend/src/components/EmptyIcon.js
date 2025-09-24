import React from 'react';

// This component generates a simple SVG icon that can be used as a placeholder
const EmptyIcon = ({ size = 192, color = '#1976d2' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} fill="#ffffff" />
      <circle cx={size/2} cy={size/2} r={size/3} fill={color} />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="#ffffff"
        fontSize={size/4}
        fontFamily="Arial, sans-serif"
        fontWeight="bold"
      >
        HC
      </text>
    </svg>
  );
};

export default EmptyIcon;
