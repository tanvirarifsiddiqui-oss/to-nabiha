import { motion } from 'framer-motion';

// TODO: Change glow size/color classes here to tune the cinematic background intensity.
const glowItems = [
  'left-[6%] top-[10%] h-52 w-52 bg-rose/22',
  'right-[-4rem] top-[18%] h-64 w-64 bg-orchid/18',
  'left-[22%] bottom-[8%] h-44 w-44 bg-[#ffd6e0]/14',
];

export default function FloatingBackground({ quiet = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {glowItems.map((item, index) => (
        <motion.div
          key={item}
          className={`absolute rounded-full blur-3xl ${item}`}
          animate={{
            x: quiet ? [0, 10, 0] : [0, 24 - index * 8, 0],
            y: quiet ? [0, -12, 0] : [0, -30 + index * 10, 0],
            opacity: quiet ? [0.42, 0.58, 0.42] : [0.55, 0.82, 0.55],
          }}
          transition={{
            duration: 12 + index * 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.08),transparent_32%),linear-gradient(180deg,rgba(15,11,20,0.15),rgba(15,11,20,0.92))]" />
    </div>
  );
}
