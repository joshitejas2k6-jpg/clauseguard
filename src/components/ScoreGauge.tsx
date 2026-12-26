import { getGradeFromScore } from '../engine/analyzer';

interface ScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export function ScoreGauge({
  score,
  size = 64,
  strokeWidth = 6,
  showLabel = false,
}: ScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const grade = getGradeFromScore(clamped);

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 transform">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={grade.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 650ms cubic-bezier(0.16, 1, 0.3, 1), stroke 350ms ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <span className="font-mono text-[15px] font-bold text-slate-900">{clamped}</span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            /100
          </span>
        </div>
      </div>

      {showLabel && (
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Fairness Score
          </span>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded px-1.5 text-[11px] font-bold border ${grade.bgClass} ${grade.colorClass} ${grade.borderClass}`}
            >
              {grade.grade}
            </span>
            <span className="text-sm font-semibold text-slate-900">{grade.label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
