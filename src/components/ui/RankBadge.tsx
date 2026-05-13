import { motion } from 'framer-motion';
import { Rank } from '../../types';
import { rankColors } from '../../utils/gamification';

interface RankBadgeProps {
  rank: Rank;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

export default function RankBadge({ rank, size = 'md', showLabel = true, animated = true }: RankBadgeProps) {
  const color = rankColors[rank];
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-12 h-12 text-sm', lg: 'w-16 h-16 text-lg' };
  const Wrapper = animated ? motion.div : 'div' as any;

  return (
    <Wrapper
      className="flex flex-col items-center gap-1"
      {...(animated ? { whileHover: { scale: 1.1 }, transition: { type: 'spring', stiffness: 300 } } : {})}
    >
      <div
        className={`${sizes[size]} rounded-2xl flex items-center justify-center font-black border-2 relative overflow-hidden`}
        style={{ borderColor: color, color: color, background: `${color}10` }}
      >
        <span className="relative z-10">{rank}</span>
      </div>
      {showLabel && (
        <span className="text-[10px] font-bold" style={{ color }}>Rang {rank}</span>
      )}
    </Wrapper>
  );
}
