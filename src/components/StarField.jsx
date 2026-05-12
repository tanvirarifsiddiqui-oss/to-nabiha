const stars = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 100}%`,
  delay: `${(index % 9) * 0.55}s`,
  size: index % 5 === 0 ? 'h-1 w-1' : 'h-0.5 w-0.5',
}));

export default function StarField({ subtle = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className={`absolute rounded-full bg-white ${star.size} animate-star-glow ${
            subtle ? 'opacity-30' : 'opacity-55'
          }`}
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
        />
      ))}
    </div>
  );
}
