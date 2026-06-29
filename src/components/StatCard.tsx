import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import type { StatItem } from '../data/mockData';

interface StatCardProps {
  stat: StatItem;
  index: number;
}

const StatCard = ({ stat, index }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
  >
    <div
      className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
      style={{ backgroundColor: stat.color }}
    />
    <div className="relative z-10">
      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">
        {stat.label}
      </p>
      <p className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
        <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
      </p>
      <div className="mt-3 flex items-center gap-2">
        <span
          className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold"
          style={{
            backgroundColor: stat.trend === 'up' ? 'rgba(76,175,80,0.15)' : 'rgba(255,82,82,0.15)',
            color: stat.trend === 'up' ? '#4CAF50' : '#FF5252',
          }}
        >
          {stat.trend === 'up' ? '↑' : '↓'} {stat.change}%
        </span>
        <span className="text-xs text-slate-500">vs mois dernier</span>
      </div>
    </div>
    <motion.div
      className="absolute bottom-0 left-0 h-1 rounded-full"
      style={{ backgroundColor: stat.color }}
      initial={{ width: 0 }}
      animate={{ width: '100%' }}
      transition={{ delay: index * 0.15 + 0.5, duration: 0.8 }}
    />
  </motion.div>
);

export default StatCard;
