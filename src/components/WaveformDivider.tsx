export default function WaveformDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden py-4 ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full animate-wave-breathe"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 72 }).map((_, i) => {
          const x = i * 20 + 10;
          const height =
            8 + Math.sin(i * 0.4) * 12 + Math.sin(i * 0.7) * 8 + Math.cos(i * 0.3) * 6;
          const y = 30 - height / 2;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="3"
              height={height}
              rx="1.5"
              fill="#E0DBD5"
              opacity={0.6 + Math.sin(i * 0.5) * 0.3}
            />
          );
        })}
      </svg>
    </div>
  );
}
