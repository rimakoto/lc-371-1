import { useMemo } from 'react';
import type { Point } from '@/types/game';

interface PathLineProps {
  path: Point[];
  cellSize: number;
  gap: number;
  padding: number;
  visible: boolean;
}

export function PathLine({ path, cellSize, gap, padding, visible }: PathLineProps) {
  const points = useMemo(() => {
    if (path.length < 2) return '';
    return path
      .map((p) => {
        const x = padding + (p.col - 0.5) * (cellSize + gap) + gap / 2;
        const y = padding + (p.row - 0.5) * (cellSize + gap) + gap / 2;
        return `${x},${y}`;
      })
      .join(' ');
  }, [path, cellSize, gap, padding]);

  if (!visible || path.length < 2) return null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
      style={{
        padding: 0,
      }}
    >
      <defs>
        <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8C69">
            <animate
              attributeName="stopColor"
              values="#FF8C69;#98D8C8;#FFD3B6;#FF8C69"
              dur="2s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="50%" stopColor="#FFB8A0" />
          <stop offset="100%" stopColor="#98D8C8">
            <animate
              attributeName="stopColor"
              values="#98D8C8;#FFD3B6;#FF8C69;#98D8C8"
              dur="2s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>
        <filter id="pathGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <polyline
        points={points}
        fill="none"
        stroke="url(#pathGradient)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#pathGlow)"
        className="animate-pop-in"
        style={{
          strokeDasharray: '1000',
          strokeDashoffset: '1000',
          animation: 'drawPath 0.5s ease-out forwards',
        }}
      />

      {path.map((p, i) => {
        const cx = padding + (p.col - 0.5) * (cellSize + gap) + gap / 2;
        const cy = padding + (p.row - 0.5) * (cellSize + gap) + gap / 2;
        return (
          <circle
            key={`dot-${i}`}
            cx={cx}
            cy={cy}
            r="6"
            fill="#FF8C69"
            style={{
              animation: `popDot 0.3s ease-out ${i * 0.1}s both`,
            }}
          />
        );
      })}

      <style>{`
        @keyframes drawPath {
          to { stroke-dashoffset: 0; }
        }
        @keyframes popDot {
          0% { transform: scale(0); opacity: 0; r: 0; }
          60% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(1); opacity: 1; r: 6; }
        }
      `}</style>
    </svg>
  );
}
