const FLAKES = [
  { left: '4%', size: 10, duration: 17, delay: 2 },
  { left: '10%', size: 8, duration: 19, delay: 8 },
  { left: '17%', size: 12, duration: 21, delay: 13 },
  { left: '23%', size: 9, duration: 16, delay: 5 },
  { left: '29%', size: 11, duration: 22, delay: 11 },
  { left: '35%', size: 8, duration: 18, delay: 3 },
  { left: '42%', size: 10, duration: 20, delay: 15 },
  { left: '48%', size: 12, duration: 17, delay: 7 },
  { left: '55%', size: 9, duration: 21, delay: 12 },
  { left: '61%', size: 8, duration: 15, delay: 4 },
  { left: '68%', size: 11, duration: 19, delay: 16 },
  { left: '74%', size: 9, duration: 22, delay: 6 },
  { left: '81%', size: 12, duration: 18, delay: 10 },
  { left: '87%', size: 8, duration: 20, delay: 1 },
  { left: '94%', size: 10, duration: 16, delay: 14 },
  { left: '98%', size: 9, duration: 21, delay: 8 },
];

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowfall__flake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `-${flake.delay}s`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
