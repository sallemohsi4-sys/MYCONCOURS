import { motion, AnimatePresence } from 'framer-motion';

interface Props { onComplete: () => void; }

export default function BootScreen({ onComplete }: Props) {
  return (
    <motion.div className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
      exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <div className="text-center px-6">
        <motion.img src="/images/logo.png" alt="MyConcours" className="h-14 mx-auto mb-6"
          initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }} />
        <motion.div className="w-48 h-1.5 bg-gray-100 rounded-full mx-auto overflow-hidden"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <motion.div className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--blue), var(--orange))' }}
            initial={{ width: '0%' }} animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            onAnimationComplete={onComplete} />
        </motion.div>
        <motion.p className="text-xs text-gray-400 mt-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          Chargement...
        </motion.p>
        <motion.button className="text-xs text-gray-400 hover:text-gray-600 mt-3 underline"
          onClick={onComplete} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          Passer
        </motion.button>
      </div>
    </motion.div>
  );
}
