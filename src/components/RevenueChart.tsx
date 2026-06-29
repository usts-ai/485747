import { useState } from 'react';
import { motion } from 'framer-motion';
import { revenueData } from '../data/mockData';

const RevenueChart = () => {
  const [activeBar, setActiveBar] = useState<number | null>(null);
  const maxVal = Math.max(...revenueData.map((d) => d.montant));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white sm:text-lg">Revenus</h3>
        <p className="text-xs text-slate-400 sm:text-sm">Performance financiere mensuelle</p>
      </div>

      <div className="flex h-44 items-end justify-between gap-2 sm:h-52 sm:gap-3">
        {revenueData.map((d, i) => {
          const heightPct = (d.montant / maxVal) * 100;
          const isActive = activeBar === i;

          return (
            <div
              key={d.month}
              className="group flex flex-1 flex-col items-center gap-2"
              onMouseEnter={() => setActiveBar(i)}
              onMouseLeave={() => setActiveBar(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : -8 }}
                className="rounded-md bg-[#0d1528] px-2 py-1 text-[10px] font-semibold text-[#40E0D0] sm:text-xs"
              >
                {d.montant.toLocaleString('fr-FR')} €
              </motion.div>
              <div className="relative flex w-full flex-1 items-end">
                <motion.div
                  className="w-full rounded-t-lg"
                  style={{
                    background: isActive
                      ? 'linear-gradient(180deg, #40E0D0, #007BFF)'
                      : 'linear-gradient(180deg, rgba(64,224,208,0.6), rgba(0,123,255,0.4))',
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scaleX: 1.05 }}
                />
              </div>
              <span className={`text-[10px] sm:text-xs ${isActive ? 'font-semibold text-white' : 'text-slate-500'}`}>
                {d.month}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RevenueChart;
