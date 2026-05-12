import { motion } from 'framer-motion';
import StarField from './StarField.jsx';
import CinematicDivider from './CinematicDivider.jsx';
import { endingCopy } from '../data/sections.js';
import { theme } from '../config/theme.js';
import finalPortrait from '../assets/images/portrait-ending.JPG';

export default function Ending() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-midnight px-4 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,143,177,0.18),transparent_28rem),radial-gradient(circle_at_18%_80%,rgba(192,132,252,0.16),transparent_22rem)]" />
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:38px_38px]" />
      <StarField />
      <CinematicDivider />
      <div className="page-shell relative z-10 grid items-center gap-10 sm:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          className="mx-auto w-full max-w-[18rem] sm:max-w-[23rem]"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: theme.motion.softEase }}
        >
          <div className="portrait-frame reflection overflow-hidden rounded-[1.8rem] shadow-portrait">
            <img
              src={finalPortrait}
              alt="Final soft portrait placeholder"
              loading="lazy"
              className="aspect-[4/5.25] h-full w-full object-cover"
            />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, delay: 0.08, ease: theme.motion.softEase }}
        >
          <h2 className="cinematic-title max-w-[11ch] text-[clamp(2.8rem,12vw,6.2rem)] font-semibold leading-[0.9]">
            {endingCopy.title}
          </h2>
          <p className="mt-9 text-sm uppercase tracking-[0.26em] text-white/54">
            {endingCopy.footer}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
