import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showValue?: boolean;
  color?: string;
  height?: string;
  animated?: boolean;
}

export default function ProgressBar({
  value, max, label, showValue = true, color = '#1e3a5f', height = 'h-2.5', animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs font-semibold text-text-secondary">{label}</span>}
          {showValue && (
            <span className="text-xs font-bold" style={{ color }}>
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-gray-100 overflow-hidden`}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
