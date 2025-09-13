import React, { useId, useRef, useEffect, useState } from 'react';

interface ProgressChartProps {
  title: string;
  data: number[];
  color?: string;
}

const PADDING = { top: 10, right: 10, bottom: 20, left: 25 };
const CHART_WIDTH = 300;
const CHART_HEIGHT = 150;

export const ProgressChart: React.FC<ProgressChartProps> = ({
  title,
  data,
  color = '#22d3ee',
}) => {
  const filterId = useId();
  const pathRef = useRef<SVGPathElement | null>(null);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
    }
  }, [data]);

  const yMax = Math.max(...data) * 1.1; // Add 10% buffer
  const yMin = 0;

  const getX = (index: number) => PADDING.left + (index / (data.length - 1)) * (CHART_WIDTH - PADDING.left - PADDING.right);
  const getY = (value: number) => CHART_HEIGHT - PADDING.bottom - ((value - yMin) / (yMax - yMin)) * (CHART_HEIGHT - PADDING.top - PADDING.bottom);

  const pathData = data
    .map((point, i) => {
      const x = getX(i);
      const y = getY(point);
      return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
    })
    .join(' ');
    
  const yAxisLabels = [yMin, yMax / 2, yMax];

  return (
    <div>
      <h4 className="text-sm font-semibold text-white mb-2">{title}</h4>
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="w-full h-auto"
        aria-labelledby="chart-title"
        role="img"
      >
        <title id="chart-title">{title}</title>
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Y-Axis labels and grid lines */}
        {yAxisLabels.map((label, i) => (
            <g key={i} className="text-xs text-slate-500">
                <text x={PADDING.left - 4} y={getY(label)} dy="0.3em" textAnchor="end" fill="currentColor">
                    {Math.round(label)}
                </text>
                 <line
                    x1={PADDING.left}
                    x2={CHART_WIDTH - PADDING.right}
                    y1={getY(label)}
                    y2={getY(label)}
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="2,3"
                    opacity="0.3"
                />
            </g>
        ))}
        
        {/* X-Axis labels */}
         {data.map((_, i) => (
            <g key={i} className="text-xs text-slate-500">
                <text x={getX(i)} y={CHART_HEIGHT - PADDING.bottom + 12} textAnchor="middle" fill="currentColor">
                    M{i + 1}
                </text>
            </g>
         ))}

        {/* Gradient Line Path */}
        <path
          ref={pathRef}
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${filterId})`}
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
            animation: 'draw-line 2s ease-out forwards',
          }}
        />
        
        {/* Data points */}
        {data.map((point, i) => (
            <circle
                key={i}
                cx={getX(i)}
                cy={getY(point)}
                r="3"
                fill={color}
                stroke="#0f172a"
                strokeWidth="1.5"
                style={{
                    opacity: 0,
                    animation: 'fade-in 0.5s ease forwards',
                    animationDelay: `${(i / data.length) * 1.5}s`
                }}
            />
        ))}

        <style>{`
          @keyframes draw-line {
            to {
              stroke-dashoffset: 0;
            }
          }
          @keyframes fade-in {
            to {
              opacity: 1;
            }
          }
        `}</style>
      </svg>
    </div>
  );
};