import { motion } from 'framer-motion';

const socialLinks = [
  { label: 'LinkedIn', icon: 'in' },
  { label: 'Twitter', icon: 'X' },
  { label: 'Instagram', icon: 'ig' },
  { label: 'Facebook', icon: 'fb' },
];

const footerLinks = [
  { title: 'Plateforme', links: ['Fonctionnalites', 'Tarifs', 'Integrations', 'API'] },
  { title: 'Support', links: ['Centre aide', 'Documentation', 'Contact', 'Statut'] },
  { title: 'Legal', links: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'] },
];

const Footer = () => (
  <footer className="relative mt-12 overflow-hidden border-t border-white/10 bg-[#070b16]">
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#007BFF]/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[#40E0D0]/10 blur-3xl" />
    </div>

    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#007BFF] to-[#40E0D0]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-white">ReservFlow</p>
              <p className="text-xs text-slate-400">Reservation & Gestion Pro</p>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-6 max-w-sm text-sm leading-relaxed text-slate-400"
          >
            La plateforme tout-en-un pour gerer vos reservations, evenements et disponibilites en temps reel.
          </motion.p>
          <div className="flex gap-3">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.label}
                href="#"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                whileHover={{ y: -3, scale: 1.1 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-slate-400 transition-colors hover:border-[#40E0D0]/50 hover:text-[#40E0D0]"
                onClick={(e) => e.preventDefault()}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {footerLinks.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.1 }}
          >
            <h4 className="mb-4 text-sm font-semibold text-white">{group.title}</h4>
            <ul className="space-y-2.5">
              {group.links.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 4, color: '#40E0D0' }}
                    className="text-sm text-slate-400 transition-colors"
                    onClick={(e) => e.preventDefault()}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
      >
        <p className="text-xs text-slate-500">
          © 2026 ReservFlow. Tous droits reserves.
        </p>
        <div className="flex gap-6">
          {['Mentions legales', 'Politique de confidentialite', 'Accessibilite'].map((item) => (
            <motion.a
              key={item}
              href="#"
              whileHover={{ color: '#40E0D0' }}
              className="text-xs text-slate-500 transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
