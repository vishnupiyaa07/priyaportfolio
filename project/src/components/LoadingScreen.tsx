import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6"
          style={{ background: '#080D1B' }}
          aria-hidden
        >
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-grad text-lg font-bold text-white"
          >
            VK
          </motion.span>
          <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="h-full w-full bg-grad"
            />
          </div>
          <p className="text-xs tracking-[0.25em] text-slate-400">LOADING PORTFOLIO</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
