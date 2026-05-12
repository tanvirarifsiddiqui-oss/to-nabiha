import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import CinematicDivider from './CinematicDivider.jsx';
import { bauCopy } from '../data/sections.js';
import { theme } from '../config/theme.js';

export default function BAUSection() {
  return (
    <section id="bau-celebration" className="relative overflow-hidden bg-plum py-24 sm:py-32">
      <CinematicDivider />
      <CinematicDivider flip />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,143,177,0.12),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(192,132,252,0.13),transparent_30rem)]" />
      <div className="page-shell relative z-10 grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: theme.motion.sectionDuration, ease: theme.motion.softEase }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-2 text-xs uppercase tracking-[0.24em] text-white/62">
            <GraduationCap className="h-4 w-4 text-rose" aria-hidden="true" />
            {bauCopy.eyebrow}
          </div>
          <h2 className="cinematic-title text-[clamp(2.45rem,10vw,5.4rem)] font-semibold leading-[0.94]">
            {bauCopy.title}
          </h2>
        </motion.div>

        <motion.div
          className="glass-panel reflection relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.08, ease: theme.motion.softEase }}
        >
          <div className="absolute right-[-5rem] top-[-4rem] h-48 w-48 rounded-full bg-rose/20 blur-3xl" />
          <div className="relative">
            <div className="mb-8 flex items-center gap-3 text-sm text-white/64">
              <MapPin className="h-4 w-4 text-blush" aria-hidden="true" />
              <span>{bauCopy.location}</span>
            </div>
            <p className="cinematic-title text-3xl font-semibold leading-tight text-blush sm:text-4xl">
              {bauCopy.banglaLine}
            </p>
            <div className="mt-7 space-y-5 text-[0.98rem] leading-8 text-white/72">
              {bauCopy.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
