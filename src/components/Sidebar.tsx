import { motion, AnimatePresence } from 'framer-motion';
import { navSections } from '../data/mockData';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ activeSection, onSectionChange, isOpen, onClose }: SidebarProps) => {
  const content = (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 p-4 lg:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Navigation</p>
      </div>
      <nav className="flex-1 space-y-1 p-3 lg:p-4">
        {navSections.map((section, i) => {
          const isActive = activeSection === section.id;
          return (
            <motion.button
              key={section.id}
              type="button"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => {
                onSectionChange(section.id);
                onClose();
              }}
              className={`relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/10 border border-[#007BFF]/30"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-xs">
                {section.label.charAt(0)}
              </span>
              <span className="relative z-10">{section.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-xl bg-gradient-to-br from-[#007BFF]/20 to-[#7B1FA2]/20 p-4 border border-white/10"
        >
          <p className="text-xs font-semibold text-white">Plan Premium</p>
          <p className="mt-1 text-[10px] text-slate-400">Acces illimite aux fonctionnalites avancees</p>
          <button
            type="button"
            className="mt-3 w-full rounded-lg bg-gradient-to-r from-[#007BFF] to-[#40E0D0] py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Mettre a niveau
          </button>
        </motion.div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed left-0 top-16 z-40 hidden h-[calc(100vh-4rem)] w-64 border-r border-white/10 bg-[#0a0f1e]/95 backdrop-blur-xl lg:block">
        {content}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-72 border-r border-white/10 bg-[#0a0f1e] lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
