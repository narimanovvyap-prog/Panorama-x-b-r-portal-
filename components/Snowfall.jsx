const FLAKES = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 37 + 7) % 100}%`,
  size: 5 + ((index * 7) % 10),
  duration: 13 + ((index * 5) % 12),
  delay: (index * 3) % 24,
  drift: 12 + ((index * 11) % 42),
  symbol: index % 7 === 0 ? '❅' : index % 5 === 0 ? '•' : '❄',
  opacity: 0.28 + ((index * 3) % 5) * 0.08,
  blur: index % 9 === 0 ? 1 : 0,
}));

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      <div className="snowfall__glow snowfall__glow--left" />
      <div className="snowfall__glow snowfall__glow--right" />
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowfall__flake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `-${flake.delay}s`,
            '--flake-drift': `${flake.drift}px`,
            '--flake-opacity': flake.opacity,
            filter: flake.blur ? 'blur(1px)' : 'none',
          }}
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
}
