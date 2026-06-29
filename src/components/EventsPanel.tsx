import { motion } from 'framer-motion';
import { events, eventStatutLabels } from '../data/mockData';

const eventStatutColors: Record<string, string> = {
  actif: '#4CAF50',
  complet: '#FF5252',
  brouillon: '#FFA500',
};

const EventsPanel = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6 }}
    className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
  >
    <div className="border-b border-white/10 p-4 sm:p-6">
      <h3 className="text-base font-semibold text-white sm:text-lg">Evenements a venir</h3>
      <p className="text-xs text-slate-400 sm:text-sm">Gestion et suivi des participants</p>
    </div>

    <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
      {events.map((event, i) => {
        const fillPct = Math.round((event.participants / event.capacite) * 100);

        return (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-xl border border-white/10 bg-white/5"
          >
            <div className="relative h-36 overflow-hidden sm:h-40">
              <motion.img
                src={event.image}
                alt={event.titre}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />
              <span
                className="absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold sm:text-xs"
                style={{
                  backgroundColor: `${eventStatutColors[event.statut]}25`,
                  color: eventStatutColors[event.statut],
                }}
              >
                {eventStatutLabels[event.statut]}
              </span>
            </div>
            <div className="p-4">
              <h4 className="mb-1 text-sm font-semibold text-white sm:text-base">{event.titre}</h4>
              <p className="mb-3 text-xs text-slate-400">{event.date}</p>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-400">Participants</span>
                <span className="font-medium text-white">
                  {event.participants}/{event.capacite}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, #007BFF, #40E0D0)`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${fillPct}%` }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.8 }}
                />
              </div>
              <p className="mt-1 text-right text-[10px] text-slate-500">{fillPct}% rempli</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  </motion.div>
);

export default EventsPanel;
