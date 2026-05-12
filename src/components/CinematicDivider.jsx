export default function CinematicDivider({ flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 z-20 h-24 ${
        flip ? '-bottom-1 rotate-180' : '-top-1'
      }`}
    >
      <div className="h-full bg-[linear-gradient(180deg,#0f0b14_0%,rgba(15,11,20,0.72)_36%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-blush/22 to-transparent" />
    </div>
  );
}
