import { motion } from 'framer-motion';
import { recentBookings, statutLabels, statutColors } from '../data/mockData';

const RecentBookings = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
  >
    <div className="border-b border-white/10 p-4 sm:p-6">
      <h3 className="text-base font-semibold text-white sm:text-lg">Dernieres reservations</h3>
      <p className="text-xs text-slate-400 sm:text-sm">Activite en temps reel</p>
    </div>

    <div className="hidden overflow-x-auto md:block">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/5 text-left text-xs uppercase tracking-wider text-slate-500">
            <th className="px-6 py-3">Client</th>
            <th className="px-6 py-3">Service</th>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Statut</th>
            <th className="px-6 py-3 text-right">Montant</th>
          </tr>
        </thead>
        <tbody>
          {recentBookings.map((booking, i) => (
            <motion.tr
              key={booking.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              className="border-b border-white/5 transition-colors"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src={booking.image}
                    alt={booking.service}
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">{booking.client}</p>
                    <p className="text-xs text-slate-500">{booking.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-slate-300">{booking.service}</td>
              <td className="px-6 py-4 text-sm text-slate-400">
                {booking.date} · {booking.heure}
              </td>
              <td className="px-6 py-4">
                <span
                  className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: `${statutColors[booking.statut]}20`,
                    color: statutColors[booking.statut],
                  }}
                >
                  {statutLabels[booking.statut]}
                </span>
              </td>
              <td className="px-6 py-4 text-right text-sm font-semibold text-[#40E0D0]">
                {booking.montant} €
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="flex flex-col gap-3 p-4 md:hidden">
      {recentBookings.map((booking, i) => (
        <motion.div
          key={booking.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + i * 0.08 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <div className="flex items-start gap-3">
            <img
              src={booking.image}
              alt={booking.service}
              className="h-12 w-12 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="truncate text-sm font-medium text-white">{booking.client}</p>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${statutColors[booking.statut]}20`,
                    color: statutColors[booking.statut],
                  }}
                >
                  {statutLabels[booking.statut]}
                </span>
              </div>
              <p className="mt-1 truncate text-xs text-slate-400">{booking.service}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {booking.date} · {booking.heure}
                </span>
                <span className="text-sm font-semibold text-[#40E0D0]">{booking.montant} €</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default RecentBookings;
