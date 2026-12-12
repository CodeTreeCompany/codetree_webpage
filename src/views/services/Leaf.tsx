// Glossy leaf (blade, midrib, veins, stem) used across the services page.
import { useId, type CSSProperties } from 'react';

const VEINS = [
  'M100 64 Q122 52 146 62',
  'M100 98 Q130 84 162 98',
  'M100 134 Q130 122 158 138',
  'M100 170 Q124 162 142 176',
  'M100 64 Q78 52 54 62',
  'M100 98 Q70 84 38 98',
  'M100 134 Q70 122 42 138',
  'M100 170 Q76 162 58 176',
];

const Leaf = ({ className, style, tone = 'green' }: { className?: string; style?: CSSProperties; tone?: 'green' | 'light' }) => {
  const id = useId().replace(/:/g, '');
  const stops =
    tone === 'light'
      ? ['#d1fae5', '#6ee7b7', '#10b981']
      : ['#6ee7b7', '#10b981', '#065f46'];
  return (
    <svg className={className} style={style} viewBox="0 0 200 260" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g${id}`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset="0.5" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
        <radialGradient id={`h${id}`} cx="0.36" cy="0.26" r="0.45">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M100 228 Q104 244 96 258" fill="none" stroke={stops[2]} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M100 8 C160 40 192 110 152 176 C132 206 114 220 100 232 C86 220 68 206 48 176 C8 110 40 40 100 8 Z"
        fill={`url(#g${id})`}
      />
      <path
        d="M100 8 C160 40 192 110 152 176 C132 206 114 220 100 232 C86 220 68 206 48 176 C8 110 40 40 100 8 Z"
        fill={`url(#h${id})`}
      />
      <g fill="none" stroke="#ffffff" strokeLinecap="round" opacity="0.5">
        <path d="M100 22 V228" strokeWidth="3.5" />
        {VEINS.map((d) => (
          <path key={d} d={d} strokeWidth="2" />
        ))}
      </g>
    </svg>
  );
};

export default Leaf;
