import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { availabilitySlots } from '../data/mockData';

const LiveAvailability = () => {
  const [pulse, setPulse] = useState(false);
  const [slots, setSlots] = useState(availabilitySlots);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setSlots((prev) =>
        prev.map((s) => {
          if (Math.random() > 0.7 && s.disponibles > 0) {
            return { ...s, disponibles: s.disponibles - 1 };
          }
          return s;
        })
      );
      setTimeout(() => setPulse(false), 600);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
      className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-6">
        <div>
          <h3 className="text-base font-semibold text-white sm:text-lg">Disponibilites en direct</h3>
          <p className="text-xs text-slate-400 sm:text-sm">Mise a jour automatique</p>
        </div>
        <div className="flex items-center gap-2">
          <AnimatePresence>
            {pulse && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="relative flex h-2.5 w-2.5"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4CAF50]" />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="text-xs font-medium text-[#4CAF50]">Live</span>
        </div>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6">
        {slots.map((slot, i) => {
          const pct = Math.round((slot.disponibles / slot.total) * 100);
          const isLow = pct < 25;

          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4"
            >
              <img
                src={slot.image}
                alt={slot.nom}
                className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-14 sm:w-14"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-white">{slot.nom}</p>
                  <span className="shrink-0 text-[10px] text-slate-500">{slot.type}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: isLow ? '#FF5252' : '#40E0D0',
                      }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <motion.span
                    key={slot.disponibles}
                    initial={{ scale: 1.3, color: '#40E0D0' }}
                    animate={{ scale: 1, color: isLow ? '#FF5252' : '#40E0D0' }}
                    className="text-xs font-bold tabular-nums"
                  >
                    {slot.disponibles}/{slot.total}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default LiveAvailability;
