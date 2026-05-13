import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Notification } from '../../types';
import { CheckCircle, AlertTriangle, Info, Award, Sparkles, X } from 'lucide-react';

const iconMap = {
  system: Info,
  achievement: Award,
  quest: CheckCircle,
  rank: Sparkles,
  ai: AlertTriangle,
};

const colorMap: Record<string, string> = {
  system: '#1e3a5f',
  achievement: '#f7941d',
  quest: '#22c55e',
  rank: '#8b5cf6',
  ai: '#3b82f6',
};

interface SystemNotificationProps {
  notification: Notification;
  onDismiss: (id: string) => void;
  autoHideDuration?: number;
}

export default function SystemNotification({ notification, onDismiss, autoHideDuration = 5000 }: SystemNotificationProps) {
  const [visible, setVisible] = useState(true);
  const Icon = iconMap[notification.type] || Info;
  const color = colorMap[notification.type] || '#1e3a5f';

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(notification.id), 300);
    }, autoHideDuration);
    return () => clearTimeout(timer);
  }, [notification.id, onDismiss, autoHideDuration]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="card flex items-start gap-3 p-4 shadow-lg max-w-sm"
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}12` }}>
            <Icon className="w-4 h-4" style={{ color }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-text-primary">{notification.title}</p>
            <p className="text-xs text-text-secondary mt-0.5">{notification.message}</p>
          </div>
          <button onClick={() => { setVisible(false); onDismiss(notification.id); }} className="text-text-muted hover:text-text-primary shrink-0">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
