import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function GlowCard({ children, className = '', onClick }: GlowCardProps) {
  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden card ${onClick ? 'cursor-pointer' : ''} ${className}`}
      whileHover={{ scale: 1.02, y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
