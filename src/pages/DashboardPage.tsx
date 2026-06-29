import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import BookingChart from '../components/BookingChart';
import RevenueChart from '../components/RevenueChart';
import RecentBookings from '../components/RecentBookings';
import EventsPanel from '../components/EventsPanel';
import LiveAvailability from '../components/LiveAvailability';
import { stats } from '../data/mockData';

const heroWords = ['Reservations', 'Evenements', 'Disponibilites', 'Analytics'];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const DashboardPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'bookings':
        return (
          <motion.div key="bookings" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <RecentBookings />
            <LiveAvailability />
          </motion.div>
        );
      case 'events':
        return (
          <motion.div key="events" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
            <EventsPanel />
          </motion.div>
        );
      case 'analytics':
        return (
          <motion.div key="analytics" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <BookingChart />
              <RevenueChart />
            </div>
          </motion.div>
        );
      default:
        return (
          <motion.div key="overview" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <BookingChart />
              <RevenueChart />
            </div>
            <div className="grid gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <RecentBookings />
              </div>
              <LiveAvailability />
            </div>
            <EventsPanel />
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          style={{ y: scrollY * 0.15 }}
          className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#007BFF]/15 blur-[120px]"
        />
        <motion.div
          style={{ y: scrollY * 0.1 }}
          className="absolute -right-40 top-60 h-[400px] w-[400px] rounded-full bg-[#7B1FA2]/15 blur-[100px]"
        />
        <motion.div
          style={{ y: scrollY * 0.08 }}
          className="absolute bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-[#40E0D0]/10 blur-[100px]"
        />
      </div>

      <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="relative lg:pl-64">
        <section className="relative overflow-hidden px-4 pb-8 pt-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur-xl sm:p-10"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: `translateY(${scrollY * 0.05}px)`,
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/95 via-[#0a0f1e]/80 to-[#0a0f1e]/60" />

              <div className="relative z-10">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-3 py-1 text-xs font-medium text-[#40E0D0]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CAF50]" />
                  </span>
                  Tableau de bord en temps reel
                </motion.span>

                <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Pilotez vos{' '}
                  <span className="relative inline-block min-w-[200px] sm:min-w-[280px]">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={wordIndex}
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
                        transition={{ duration: 0.5 }}
                        className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent"
                      >
                        {heroWords[wordIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Gerez produits, services, activites et evenements depuis une interface unique.
                  Suivez les reservations et optimisez vos operations en direct.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(0,123,255,0.4)' }}
                    whileTap={{ scale: 0.97 }}
                    className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#40E0D0] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Nouvelle reservation
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="rounded-xl border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    Creer un evenement
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              {renderSection()}
            </AnimatePresence>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default DashboardPage;
