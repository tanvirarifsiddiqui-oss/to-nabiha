import { motion } from 'framer-motion';
import CinematicDivider from './CinematicDivider.jsx';
import FloatingBackground from './FloatingBackground.jsx';
import { letterLines } from '../data/messages.js';
import { letterCopy } from '../data/sections.js';
import { theme } from '../config/theme.js';

export default function LetterSection() {
  return (
    <section className="grain-overlay relative overflow-hidden bg-velvet px-4 py-24 sm:py-32">
      <FloatingBackground quiet />
      <CinematicDivider />
      <CinematicDivider flip />
      <motion.article
        className="glass-panel reflection relative z-10 mx-auto max-w-3xl rounded-[1.75rem] px-6 py-8 sm:px-10 sm:py-11"
        initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 1.05, ease: theme.motion.softEase }}
      >
        <p className="mb-7 text-xs font-medium uppercase tracking-[0.3em] text-blush/70">
          {letterCopy.eyebrow}
        </p>
        <h2 className="cinematic-title text-[clamp(2.4rem,10vw,5rem)] font-semibold leading-[0.94] text-white">
          {letterCopy.title}
        </h2>
        <div className="mt-8 space-y-5 text-[1.02rem] leading-8 text-white/74 sm:text-lg sm:leading-9">
          {letterLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </motion.article>
    </section>
  );
}
