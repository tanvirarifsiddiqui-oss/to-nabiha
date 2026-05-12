import { ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FloatingBackground from './FloatingBackground.jsx';
import StarField from './StarField.jsx';
import CinematicDivider from './CinematicDivider.jsx';
import { heroCopy } from '../data/sections.js';
import { theme } from '../config/theme.js';
import heroPortrait from '../assets/images/portrait-hero.JPG';

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const portraitY = useTransform(scrollYProgress, [0, 0.28], [0, 58]);

  const scrollToNextSection = () => {
    document.getElementById('bau-celebration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="grain-overlay relative flex min-h-svh items-center overflow-hidden px-4 py-8">
      <FloatingBackground />
      <StarField subtle />
      <CinematicDivider flip />
      <div className="page-shell relative z-10 grid min-h-[calc(100svh-4rem)] items-center gap-9 pt-5 sm:grid-cols-[0.95fr_1.05fr] sm:gap-10">
        <motion.div
          className="order-1 pb-5 sm:pb-0"
          initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: theme.motion.cinematicDuration, ease: theme.motion.softEase }}
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.34em] text-blush/70">
            {heroCopy.eyebrow}
          </p>
          <h1 className="cinematic-title max-w-[11ch] text-[clamp(3.05rem,15vw,6.7rem)] font-semibold leading-[0.88] text-white">
            {heroCopy.title}
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-white/74 sm:text-lg">
            {heroCopy.subtitle}
          </p>
          <button
            type="button"
            className="reflection mt-10 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-4 py-3 text-sm text-white/78 shadow-glow backdrop-blur-xl transition hover:border-rose/35 hover:text-white"
            onClick={scrollToNextSection}
          >
            <span>{heroCopy.cta}</span>
            <ChevronDown className="h-4 w-4 text-rose" aria-hidden="true" />
          </button>
        </motion.div>

        <motion.div
          className="order-2 mx-auto w-full max-w-[19.5rem] sm:max-w-[27rem]"
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.25, delay: 0.15, ease: theme.motion.softEase }}
        >
          <div className="portrait-frame reflection relative aspect-[4/5.45] overflow-hidden rounded-[2rem] shadow-portrait">
            <img
              src={heroPortrait}
              alt="Soft portrait placeholder for Nabiha"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 via-transparent to-white/8" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/12 bg-midnight/36 p-4 backdrop-blur-lg">
              <p className="cinematic-title text-2xl leading-none text-blush">{heroCopy.badgeTitle}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-white/55">
                {heroCopy.badgeSubtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
