import { useState } from 'react';
import { motion } from 'framer-motion';
import { bookingData } from '../data/mockData';

const BookingChart = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxVal = Math.max(...bookingData.map((d) => d.reservations));

  const width = 100;
  const height = 60;
  const padding = 4;

  const points = bookingData.map((d, i) => {
    const x = padding + (i / (bookingData.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.reservations / maxVal) * (height - padding * 2);
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-white sm:text-lg">Reservations mensuelles</h3>
          <p className="text-xs text-slate-400 sm:text-sm">Evolution sur 7 mois</p>
        </div>
        <div className="flex gap-4 text-xs sm:text-sm">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#007BFF]" />
            <span className="text-slate-400">Reservations</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5252]" />
            <span className="text-slate-400">Annulations</span>
          </span>
        </div>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#007BFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#007BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={areaPath}
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />
          <motion.path
            d={linePath}
            fill="none"
            stroke="#007BFF"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: 'easeInOut' }}
          />
          {points.map((p, i) => (
            <motion.circle
              key={p.month}
              cx={p.x}
              cy={p.y}
              r={hoveredIndex === i ? 1.8 : 1.2}
              fill={hoveredIndex === i ? '#40E0D0' : '#007BFF'}
              stroke="#0a0f1e"
              strokeWidth="0.4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + i * 0.08 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer"
            />
          ))}
        </svg>

        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-1/2 top-0 -translate-x-1/2 rounded-lg border border-white/10 bg-[#0d1528]/95 px-3 py-2 text-center shadow-xl backdrop-blur-md"
            style={{ left: `${(hoveredIndex / (bookingData.length - 1)) * 100}%` }}
          >
            <p className="text-xs font-semibold text-white">{bookingData[hoveredIndex].month}</p>
            <p className="text-xs text-[#007BFF]">{bookingData[hoveredIndex].reservations} res.</p>
            <p className="text-xs text-[#FF5252]">{bookingData[hoveredIndex].annulations} annul.</p>
          </motion.div>
        )}
      </div>

      <div className="mt-3 flex justify-between text-xs text-slate-500">
        {bookingData.map((d) => (
          <span key={d.month}>{d.month}</span>
        ))}
      </div>
    </motion.div>
  );
};

export default BookingChart;
